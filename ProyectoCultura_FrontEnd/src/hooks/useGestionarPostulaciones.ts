import { useState } from "react";
// style components
import { notification } from "antd";
// models
import {
  PostulacionModel,
  initialValuesPostulacionModel,
  filtrosPostulacionModel,
  initialFiltrosPostulacionModel,
} from "../models/PostulacionesModel/postulacion.model";
//  api services
import apiParticipantes from "../api/Participantes/api-participantes";
// download files
import fileDownload from "js-file-download";
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";
import DocumentosService from "../api/Documentos/api-documentos";
import apiMaestras from "../api/Maestras/api-maestras";
import apiNotificaciones from "../api/Notificaciones/api-notificaciones";
import { ObjNotificaciones } from "../config/notificaciones";
import moment from "moment";

export const useGestionarPostulaciones = () => {
  const [allpostulacionessinfiltro, SetAllPostulacionesSinFiltro] = useState<any>([]);
  const [allpostulaciones, setAllPostulaciones] = useState<any>([]);
  const [modal, setModal] = useState<boolean>(false);
  const [postulacion, setPostulacion] = useState<PostulacionModel>(initialValuesPostulacionModel);
  const [totalregistros, setTotalRegistros] = useState<number>(0);
  const [cantidadpáginas, setCantidadPáginas] = useState<number>(10);
  const [categorias, setCategorias] = useState<any>([]);
  const [lineasconvocatoria, setLineasConvocatorias] = useState<any>([]);
  const [filtros, setFiltros] = useState<filtrosPostulacionModel>(initialFiltrosPostulacionModel);

  const cargarTodasPostulaciones = async (isBeps?: boolean, tipoPostulacion?: string) => {
    let { data: postulaciones } = await apiParticipantes.consultarPostulacionesEnPorcesoArtistas();

    let postulacionesMap = postulaciones.map((x: any, idx: any) => {
      return {
        ...x,
        index: idx + 1
      }
    })

    let postulacionesfiltro = postulacionesMap.filter((x: any) => x.tipo === 1);

    if (isBeps) {
      postulacionesfiltro = postulacionesMap.filter((x: any) => x.tipo === 3);
    }

    if (tipoPostulacion === 'general') {
      postulacionesfiltro = postulacionesMap.filter((x: any) => x.links !== null && (x.estado === "Rechazado" || x.estado === "Aceptado" || x.estado === "Subsanar" || x.estado === "Subsanado" || x.estado === "Sin revisar" || x.estado === "Por evaluar" || x.estado === "Anulado"));
    }

    setTotalRegistros(postulacionesfiltro.length);
    SetAllPostulacionesSinFiltro(postulacionesfiltro);
    return setAllPostulaciones(postulacionesfiltro);
  };

  const VerPropuesta = (datos: any) => {
    console.log(datos);
    setPostulacion(datos);
    return setModal(true);
  };

  const AceptarModalPropuesta = async (observaciones?: any, countSubsanable?: any, setObservaciones?: any) => {
    if (observaciones !== null && observaciones.length > 0) {
      await apiParticipantes.actualizarObservacion(postulacion.id_postulacion, observaciones);
      setObservaciones(null);
    } else {
      return ObjNotificaciones.MSG_ERROR('warning', '¡Ingresa las observaciones!', 'Debes indicar las observaciones cuando solicitas la subsanación de algún documento')
    }

    await apiParticipantes.guardarDocumentosAdministrativosPostulacion(
      postulacion.id_postulacion,
      postulacion.documentos_administrativos
    );

    await apiParticipantes.guardarDocumentosTecnicosPostulacion(
      postulacion.id_postulacion,
      postulacion.documentos_tecnicos
    );
    
    let estado = "Aceptado";
    let documentosadminaceptar = [];
    let documentosadminrechazar = [];
    let documentosadminsubsanar = [];
    let documentostecnaceptar = [];
    let documentostecnicosrechazados = [];

    if (postulacion.documentos_administrativos) {
      documentosadminaceptar = postulacion.documentos_administrativos.map((x: any) => x.checkaceptar);
      documentosadminrechazar = postulacion.documentos_administrativos.map((x: any) => x.checkcancelar);
      documentosadminsubsanar = postulacion.documentos_administrativos.map((x: any) => x.checksubsanable);
      documentostecnicosrechazados = postulacion.documentos_tecnicos.map((x: any) => x.checkaceptartecnico);
    }
    if (
      postulacion.documentos_tecnicos &&
      postulacion.documentos_tecnicos !== null &&
      Object.keys(postulacion.documentos_tecnicos).length !== 0
    ) {
      documentostecnaceptar = postulacion.documentos_tecnicos.map((x: any) => x.checkaceptartecnico);
    }

    let rechazada = documentosadminrechazar.filter((data: any) => data === true);
    let subsanar = documentosadminsubsanar.filter((data: any) => data === true);
    let doctecnicos = documentostecnicosrechazados.filter((data: any) => data === false);

    if (subsanar.length > 0) estado = "Subsanar";
    if (rechazada.length > 0) estado = "Rechazado";
    if (doctecnicos.length > 0) estado = "Rechazado";

    await apiParticipantes.cambiarEstadoPostulacion({ id_postulacion: postulacion.id_postulacion, estado: estado });

    let nuevoarray = allpostulaciones.map((data: any) => {
      if (data.id_postulacion === postulacion.id_postulacion) {
        return {
          ...data,
          estado: estado,
        };
      }
      return data;
    });

    // let notificacionCorreoElectronico = {
    //   tipo_participante: 1,
    //   tipo_notificacion: "Subsanación Documentos",
    //   remitente: postulacion.numero_documento_participante,
    //   convocatoria_id: postulacion.convocatoria_id,
    //   id_postulacion: postulacion.id_postulacion
    // }

    // await apiNotificaciones.enviarNotificacion(notificacionCorreoElectronico);

    openNotification({
      titulo: "Finalizado correctamente",
      descripcion: "Se han actualizado el estado de los documentos",
      placement: "bottomRight",
    });

    setAllPostulaciones(nuevoarray);
    return setModal(false);
  };
  // notification
  const openNotification = ({ titulo, descripcion, placement }: any) => {
    notification.info({
      message: titulo,
      description: descripcion,
      placement,
    });
  };
  const CancelarModal = () => {
    return setModal(false);
  };
  const descargarArchivo = async (url: string) => {
    try {
      let data: any = await DocumentosService.consultarArchivo(url);
      await fileDownload(data, url);
    } catch (error) {
      console.log(error)
    }
  };
  const cambiarCantidadPaginas = (e: any, value: any) => {
    setCantidadPáginas(value);
  };

  const obtenerLineasConvocatorias = async () => {
    // let data = await apiConvocatorias.getLineaConvocatorias();
    let data = await apiMaestras.obtenerLineaConvocatoria();
    return setLineasConvocatorias(data);
  }

  const obtenerCategoriasLineas = async () => {
    // let data = await apiConvocatorias.getAllCategoriasLineaConvocatoria();
    let data = await apiMaestras.obtenerCategorias();

    return setCategorias(data);
  };
  const limpiarFiltros = () => {
    setFiltros(initialFiltrosPostulacionModel)
    return setAllPostulaciones(allpostulacionessinfiltro);
  };

  const buscarpostulaciones = () => {

    let filtro: any = allpostulacionessinfiltro;
    if (filtros.buscarpalabra && filtros.buscarpalabra !== "") {
      filtro = filtro.filter((x: any) => {
        if (x.nombre_propuesta !== null) {
          if (x.nombre_propuesta.toUpperCase().indexOf(filtros.buscarpalabra.trim().toUpperCase()) > -1) {
            return x;
          }
          //Filtro por código (radicado)
          if (x.radicado.toUpperCase().includes(filtros.buscarpalabra.trim().toUpperCase())) {
            return x;
          }
          //Filtro por numero_documento
          if( x.numero_documento_participante.includes( filtros.buscarpalabra.trim() )){
            return x;
          }
        }
      });
    }
    if (filtros.estado && filtros.estado !== "") {
      filtro = filtro.filter((x: any) => {
        if (x.estado === filtros.estado) {
          return x;
        }
      });
    }
    if (filtros.categoria && filtros.categoria !== "") {
      filtro = filtro.filter((x: any) => {
        if (x.categoria_linea_convocatoria !== null && x.categoria_linea_convocatoria.length > 0) {
          if (x.categoria_linea_convocatoria[0].value === filtros.categoria) {
            return x;
          }
        }
      });
    }

    if (filtros.linea_estrategica && filtros.linea_estrategica !== "") {
      filtro = filtro.filter((x: any) => {
        if (x.linea_convocatoria_id === filtros.linea_estrategica) {
          return x;
        }
      })
    }

    if (filtros.anio && filtros.anio !== null) {
      filtro = filtro.filter((x: any) => {
        if (x.fecha_creacion !== null) {
          if (moment(x.fecha_creacion).format('YYYY') === String(filtros.anio)) {
            return x;
          }
        }
      });
    }
    setTotalRegistros(filtro.length)
    return setAllPostulaciones(filtro);
  };
  return {
    allpostulaciones,
    setAllPostulaciones,
    cargarTodasPostulaciones,
    modal,
    VerPropuesta,
    AceptarModalPropuesta,
    CancelarModal,
    descargarArchivo,
    postulacion,
    totalregistros,
    cantidadpáginas,
    cambiarCantidadPaginas,
    categorias,
    lineasconvocatoria,
    obtenerCategoriasLineas,
    obtenerLineasConvocatorias,
    filtros,
    setFiltros,
    limpiarFiltros,
    buscarpostulaciones,
  };
};
