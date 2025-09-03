import { useState } from "react";
// style components
import { notification } from "antd";
// models
import { PostulacionModel, initialValuesPostulacionModel } from "../models/PostulacionesModel/postulacion.model";
//  api services
import apiJurados from "../api/Jurados/api-jurados";
// download files
// import fileDownload from "js-file-download";
// import apiConvocatorias from "../api/Convocatorias/api-convocatorias";

export const useGestionarPostulacionesJurados = () => {
  const [allpostulacionesJurados, setAllPostulacionesJurados] = useState<any>([]);
  const [modal, setModal] = useState<boolean>(false);
  const [postulacionJurado, setPostulacionJurado] = useState<PostulacionModel>(initialValuesPostulacionModel);
  const [totalregistros, setTotalRegistros] = useState<number>(0);
  const [cantidadpáginas, setCantidadPáginas] = useState<number>(10);
  // const [categorias, setCategorias] = useState<any>([]);
  const cargarTodasPostulaciones = async () => {
    let { postulacionesJurados } = await apiJurados.getJurados();
    //console.log(postulacionesJurados, 'acá !!');
    setTotalRegistros(postulacionesJurados.length);
    return setAllPostulacionesJurados(postulacionJurado);
  };
  const VerPropuesta = (datos: any) => {
    setPostulacionJurado(datos);
    return setModal(true);
  };
  // const AceptarModalPropuesta = async () => {
  //   await apiJurados.guardarDocumentosAdministrativosPostulacion(
  //     postulacionJurado.id_postulacion,
  //     postulacionJurado.documentos_administrativos
  //   );
  //   await apiJurados.guardarDocumentosTecnicosPostulacion(
  //     postulacionJurado.id_postulacion,
  //     postulacionJurado.documentos_tecnicos
  //   );
  //   let estado = "Aceptado";
  //   let documentosadminaceptar = [];
  //   let documentosadminrechazar = [];
  //   let documentosadminsubsanar = [];
  //   let documentostecnaceptar = [];
  //   if (postulacionJurado.documentos_administrativos) {
  //     documentosadminaceptar = postulacionJurado.documentos_administrativos.map((x: any) => x.checkaceptar);
  //     documentosadminrechazar = postulacionJurado.documentos_administrativos.map((x: any) => x.checkcancelar);
  //     documentosadminsubsanar = postulacionJurado.documentos_administrativos.map((x: any) => x.checksubsanable);
  //   }
  //   if (postulacionJurado.documentos_tecnicos && postulacionJurado.documentos_tecnicos !== null && Object.keys(postulacionJurado.documentos_tecnicos).length !== 0) {
  //     documentostecnaceptar = postulacionJurado.documentos_tecnicos.map((x: any) => x.checkaceptartecnico);
  //   }
  //   console.log(documentosadminaceptar, documentosadminrechazar, documentosadminsubsanar, documentostecnaceptar);
  //   let rechazada = documentosadminrechazar.filter((data: any) => data === true);
  //   let subsanar = documentosadminsubsanar.filter((data: any) => data === true);
  //   if (subsanar.length > 0) estado = "Subsanar";
  //   if (rechazada.length > 0) estado = "Rechazado";
  //   await apiJurados.({ id_postulacion: postulacionJurado.id_postulacion, estado: estado });
  //   let nuevoarray = allpostulacionesJurados.map((data: any) => {
  //     if (data.id_postulacion === postulacionJurado.id_postulacion) {
  //       return {
  //         ...data,
  //         estado: estado,
  //       };
  //     }
  //     return data;
  //   });
  //   openNotification({
  //     titulo: "Finalizado correctamente",
  //     descripcion: "Se han actualizado el estado de los documentos",
  //     placement: "bottomRight",
  //   });
  //   setAllPostulacionesJurados(nuevoarray);
  //   return setModal(false);
  // };
  // notification
  // const openNotification = ({ titulo, descripcion, placement }: any) => {
  //   notification.info({
  //     message: titulo,
  //     description: descripcion,
  //     placement,
  //   });
  // };
  const CancelarModal = () => {
    return setModal(false);
  };
  // const descargarArchivo = (url: string) => {
  //   let data: any = apiJurados.descargarArchivo(url);
  //   fileDownload(data, url);
  // };
  const cambiarCantidadPaginas = (e: any, value: any) => {
    setCantidadPáginas(value);
  };

  // const obtenerCategoriasLineas = async () => {
  //   let data = await apiJurados.obtenerAreasCategoriasJurado();
  //   return setCategorias(data.data);
  // };
  return {
    allpostulacionesJurados,
    setAllPostulacionesJurados,
    cargarTodasPostulaciones,
    modal,
    VerPropuesta,
    // AceptarModalPropuesta,
    CancelarModal,
    // descargarArchivo,
    postulacionJurado,
    totalregistros,
    cantidadpáginas,
    cambiarCantidadPaginas,
    // categorias,
    // obtenerCategoriasLineas,
  };
};

// // import { LandingModelState } from "../models/LandingModel/landing.model";
// import apiJurados from "../api/Jurados/api-jurados";
// import { useState } from "react";

// const initialState={
//   "id_jurado": "",
//   "tipo_identificacion": "",
//   "numero_documento": "",
//   "path_documento": "",
//   "path_foto": "",
//   "primer_nombre": "",
//   "segundo_nombre": "",
//   "primer_apellido": "",
//   "segundo_apellido": "",
//   "perfil": "",
//   "fecha_nacimiento": "",
//   "sexo": "",
//   "orientacion_sexual": "",
//   "identidad_genero": "",
//   "pais_nacimiento": "",
//   "departamento_residencia": "",
//   "municipio_residencia": "",
//   "comuna_residencia": "",
//   "barrio": "",
//   "direccion": "",
//   "estrato": "",
//   "correo_electronico": "",
//   "telefono_fijo": "",
//   "telefono_celular": "",
//   "fecha_creacion": "",
//   "fecha_modificacion": "",
//   "usuario_creacion": "",
//   "usuario_modificacion": "",
//   "areas_conocimientos": [],
//   "reconocimientos": [],
//   "publicaciones": [],
//   "experiencias": [],
//   "educacion_formal": [],
//   "educacion_no_formal": [],
//   "experiencias_profesionales": [],
//   "status": ""
// }
// export const useBancoDeJurados = () => {
//   const [principalStateJurados, setPrincipalStateJurados] = useState<any>(initialState);
//   const getListadeJurados = async () => {
//     let response= await apiJurados.getJurados();
//     console.log(response)
//     setPrincipalStateJurados(response);
//   };
//   // const getSiguientesConvocatorias = () => {
//   //   let sumarcantidad = principalStateJurados.cantidad + 6;
//   //   let convocatoriasslice = [];
//   //   convocatoriasslice = principalStateJurados.todaslasconvocatorias.slice(
//   //       principalStateJurados.todaslasconvocatorias.length - principalStateJurados.cantidad,
//   //       principalStateJurados.todaslasconvocatorias.length
//   //   );
//   //   if (sumarcantidad > principalStateJurados.todaslasconvocatorias.length) {
//   //     convocatoriasslice = principalStateJurados.todaslasconvocatorias.slice(0, principalStateJurados.todaslasconvocatorias.length);
//   //   }
//   //   setPrincipalStateJurados({ ...principalStateJurados, convocatoriasslice, cantidad: sumarcantidad });
//   // };
//   // const buscarconvocatorias = () => {
//   //   let filtro: any = principalStateJurados.todaslasconvocatorias;
//   //   if (principalStateJurados.buscarconvocatorias.perfil_participante && principalStateJurados.buscarconvocatorias.perfil_participante !== "") {
//   //     filtro = filtro.filter((x: any) => {
//   //       for (var i in x.tipo_participante) {
//   //         if (x.tipo_participante[i].value === principalStateJurados.buscarconvocatorias.perfil_participante) {
//   //           return x;
//   //         }
//   //       }
//   //     });
//   //   }
//   //   if (principalStateJurados.buscarconvocatorias.area && principalStateJurados.buscarconvocatorias.area !== "") {
//   //     filtro = filtro.filter((x: any) => {
//   //       for (var i in x.area) {
//   //         if (x.area[i].value === principalStateJurados.buscarconvocatorias.area) {
//   //           return x;
//   //         }
//   //       }
//   //     });
//   //   }
//   //   if (principalStateJurados.buscarconvocatorias.linea_convocatoria && principalStateJurados.buscarconvocatorias.linea_convocatoria !== "") {
//   //     filtro = filtro.filter(
//   //       (x: any) => x.linea_convocatoria === principalStateJurados.buscarconvocatorias.linea_convocatoria
//   //     );
//   //   }
//   //   if (principalStateJurados.buscarconvocatorias.categoria_linea_convocatoria && principalStateJurados.buscarconvocatorias.categoria_linea_convocatoria !== "") {
//   //     filtro = filtro.filter((x: any) => {
//   //       for (var i in x.categoria_linea_convocatoria) {
//   //         if (
//   //           x.categoria_linea_convocatoria[i].value === principalStateJurados.buscarconvocatorias.categoria_linea_convocatoria
//   //         ) {
//   //           return x;
//   //         }
//   //       }
//   //     });
//   //   }
//   //   if (principalStateJurados.buscarconvocatorias.buscar_palabra_clave && principalStateJurados.buscarconvocatorias.buscar_palabra_clave.trim() !== "") {
//   //     filtro = filtro.filter((x: any) => {
//   //       if (
//   //         x.nombre_convocatoria
//   //           .toUpperCase()
//   //           .indexOf(principalStateJurados.buscarconvocatorias.buscar_palabra_clave.trim().toUpperCase()) > -1
//   //       ) {
//   //         return x;
//   //       }
//   //     });
//   //   }
//   //   console.log(filtro, principalStateJurados.buscarconvocatorias.tipo_convocatoria);
//   //   if (principalStateJurados.buscarconvocatorias.tipo_convocatoria && principalStateJurados.buscarconvocatorias.tipo_convocatoria !== "") {
//   //     filtro = filtro.filter((x: any) => x.tipo === principalStateJurados.buscarconvocatorias.tipo_convocatoria);
//   //   }
//   //   console.log(filtro);
//   //   return setPrincipalStateJurados({ ...principalStateJurados, convocatoriasslice: filtro });
//   // };

//   // const limipiarfiltros = () => {
//     // setPrincipalStateJurados({ ...principalStateJurados, convocatoriasslice: principalStateJurados.todaslasconvocatorias });
//     // 
//   // };
//   return {
//     principalStateJurados,
//     setPrincipalStateJurados,
//     getListadeJurados,
// };
// };
