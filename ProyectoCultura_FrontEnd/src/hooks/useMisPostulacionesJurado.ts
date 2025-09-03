import React, { useState } from "react";
// redux
import { useSelector } from "react-redux";
import { RootState } from "../redux/reducers";
// models
import { PostulacionModel, initialValuesPostulacionModel } from "../models/PostulacionesModel/postulacion.model";
// api services
import apiParticipantes from "../api/Participantes/api-participantes";
// another imports
import fileDownload from "js-file-download";
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";
import { openNotification } from '../utils/Notifactions';
import DocumentosService from "../api/Documentos/api-documentos";
import apiRolesPermisos from "../api/Roles/api-roles-permisos";
import getStorageUser from "../middlewares/GetStorageUser";
import { JuradosService } from "../api/Jurados/api-jurados";

export const useMisPostulacionesJurado = () => {
  // redux
  const participante = useSelector((state: RootState) => state.participantes);
  // const user = useSelector((state: RootState) => state.user);
  // state
  // mis postulaciones
  const [postulaciones, setPostulaciones] = useState<any>([]);
  const [postulacionState, setPostulacionState] = useState<any>({});
  const [totalregistros, setTotalregistros] = useState<number>(0);
  const [cantidadpáginas, setCantidadPáginas] = useState<number>(10);
  const [modal, setModal] = useState<boolean>(false);
  const [lineasconvocatoria, setLineasConvocatorias] = useState<any>([]);
  const [postulacion, setPostulacion] = useState<PostulacionModel>(initialValuesPostulacionModel);
  // subsanar documentos
  const [documentossubsanar, setDocumentosSubsanar] = useState<any>([]);
  const [totaldocumentossubsanar, setTotalDocumentosSubsanar] = useState<number>(0);
  const [cantidadpáginassubsanar, setCantidadPáginasSubsanar] = useState<number>(10);
  const [openModalWarning, setOpenModalWarning] = useState(false);
  const [datosFiltrados, setDatosFiltrados] = useState([])

  const onAceptar = () => {
    return setOpenModalWarning(false);
  };
  const juriesServices = new JuradosService();

  const cargarPostulaciones = async (artistCall = false) => {
    try {
      const user = getStorageUser();
      //let data = await juriesServices.getJuryByDocNumber(user.documento);
      let { data } = await apiParticipantes.consultarPostulacionesJurado(user.documento);
      console.log('data -----', data)
      const subsanar = [];
      setTotalregistros(data.length);

      for (const postulacion of data) {
        if (postulacion.estado === "Subsanar") {
          try {
            //const convocatoria = await apiConvocatorias.getConvocatoriaById(postulacion.convocatoria_id);

            //const fecha_informeRaw = convocatoria.data.fechas
            //  ?.filter((item) => item.clave === "Primer informe de verificación de documentos")[0]
            //  ?.valormax ?? null;

            //if (fecha_informeRaw !== null && !isNaN(Date.parse(fecha_informeRaw))) {
            //  const fechaInforme = new Date(fecha_informeRaw);
            //  fechaInforme.setHours(fechaInforme.getHours() + 12);

              //const fechaActual = new Date();
              //if (fechaActual > fechaInforme) {
                subsanar.push(postulacion);
                //continue;
              //}
            //} else {
            //  console.error('La fecha no es válida o está indefinida:', fecha_informeRaw);
            //}
          } catch (error) {
            console.error('Error al obtener la convocatoria:', error);
          }
        }
      }

      setDatosFiltrados(data);
      setDocumentosSubsanar(subsanar);
      setTotalDocumentosSubsanar(subsanar.length);
      if (subsanar && subsanar.length > 0) setOpenModalWarning(true);
      return setPostulaciones(data);
    } catch (error) {
      console.error('Error al cargar las postulaciones:', error);
    }
  };

  const guardarArchivosAdministrativos = async (datos: any, e: any, index: number, post: Array<PostulacionModel>) => {
    try {
      if (e.target.files[0].size > 5000000) {
        return openNotification({
          titulo: "Error",
          descripcion: "Solo se permiten archivos menores a 5MB",
          placement: "bottomRight",
        });
      }
      const formData = new FormData();
      formData.append("archivo", e.target.files[0]);
      const data = await DocumentosService.guardarArchivo(formData);
      //console.log(datos.tipo_documento);
      let nuevosdocumentos: any = postulacionState.documentos_administrativos.map((doc: any, indexdoc: number) => {
        if (!doc.tipo_documento) doc.tipo_documento = doc.descripcion;
        if (datos.tipo_documento === doc.tipo_documento) {
          //console.log("es igual");
          return {
            ...doc,
            url_participante: data.data,
            checksubsanable: false,
            checksubsanado: true,
          };
        }
        return {
          ...doc,
        };
      });
      //console.log(nuevosdocumentos, "termine de cambiar");
      // cambiarEstadoPostulaciónDocumentos(nuevosdocumentos, nuevaspostulaciones);
      let infoupdate = [...documentossubsanar];
      for (var i in infoupdate) {
        infoupdate[i].documentos_administrativos = nuevosdocumentos;
      }
      setDocumentosSubsanar(infoupdate);
      return setPostulacionState({ ...postulacionState, documentos_administrativos: nuevosdocumentos });
    } catch (error) {
      return console.error(error);
    }
  };
  const cambiarEstadoPostulaciónDocumentos = async () => {
    let nuevaspostulaciones = postulaciones.map((data: any) => {
      if (data.id_postulacion === postulacionState.id_postulacion) {
        return postulacionState;
      }
      return data;
    });
    //console.log(postulacionState.documentos_administrativos, "documentos antes de pasar");
    await apiParticipantes.guardarDocumentosAdministrativosPostulacion(
      postulacionState.id_postulacion,
      postulacionState.documentos_administrativos
    );
    let estado = "Subsanado";
    let subsanar = postulacionState.documentos_administrativos.filter((data: any) => data.checksubsanable);
    //console.log(subsanar);
    //console.log(postulacionState.documentos_administrativos);
    if (subsanar.length > 0) estado = "Subsanar";
    await apiParticipantes.cambiarEstadoPostulacion({
      id_postulacion: postulacionState.id_postulacion,
      estado: estado,
    });
    return setPostulaciones(nuevaspostulaciones);
  };
  const cambiarCantidadPaginas = (e: any, value: any) => {
    return setCantidadPáginas(value);
  };
  const cambiarCantidadPaginasDocumentos = (e: any, value: any) => {
    return setCantidadPáginasSubsanar(value);
  };
  const descargarArchivo = async (url: string) => {
    let data: any = await DocumentosService.consultarArchivo(url);
    await fileDownload(data, url);
  };
  const obtenerLineasConvocatorias = async () => {
    let data = await apiConvocatorias.getLineaConvocatorias();
    //console.log(data);
    return setLineasConvocatorias(data.data);
  }
  const verPropuesta = (datos: PostulacionModel) => {
    setPostulacion(datos);
    return setModal(true);
  }

  return {
    postulaciones,
    setPostulaciones,
    cargarPostulaciones,
    guardarArchivosAdministrativos,
    setPostulacionState,
    totalregistros,
    setTotalregistros,
    cantidadpáginas,
    cambiarCantidadPaginas,
    documentossubsanar,
    totaldocumentossubsanar,
    cantidadpáginassubsanar,
    cambiarCantidadPaginasDocumentos,
    cambiarEstadoPostulaciónDocumentos,
    modal,
    setModal,
    descargarArchivo,
    obtenerLineasConvocatorias,
    lineasconvocatoria,
    postulacion,
    setPostulacion,
    verPropuesta,
    setDocumentosSubsanar,
    datosFiltrados,
    setDatosFiltrados,
    openModalWarning,
    setOpenModalWarning,
    onAceptar
  };
};
