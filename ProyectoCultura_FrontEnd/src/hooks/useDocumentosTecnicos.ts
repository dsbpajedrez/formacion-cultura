import { useEffect, useState } from "react";
// api services
import apiParticipantes from "../api/Participantes/api-participantes";
// hooks
import { usePostulacion } from "./usePostulacion";
import { useNavigate } from "react-router";
import { openNotification } from "../utils/Notifactions";
import DocumentosService from "../api/Documentos/api-documentos";
import { guardarDatosPostulacion } from "../redux/actions/participantesAction";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/reducers";
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";
import { useEncrypt } from "./useEncrypt";
import { ObjNotificaciones } from "../config/notificaciones";

export const useDocumentosTecnicos = () => {
  // hooks
  // const { postulacion, setDocumentos, cargarPostulacion } = usePostulacion();
  const dispatch = useDispatch();
  const { decrypt } = useEncrypt();
  const { datos_postulacion } = useSelector(
    (state: RootState) => state.participantes
  );
  // state
  const [principalState, setPrincipalState] = useState([]);
  const [documentos, setDocumentos] = useState([]);
  const [loading, setLoading] = useState(false);
  //   route
  const navigate = useNavigate();
  //   redux variables
  useEffect(() => {
    getDocumentos();
  }, []);

  const getDocumentos = async () => {
    const { data } = await apiConvocatorias.obtenerDocumentosTecnicos( decrypt(localStorage.getItem('idConvocatoriaPostulacion')) )
   /*  const { dataP } = await apiParticipantes.consultarDocumentosTecnicos(
      decrypt(localStorage.getItem("id_postulacion"))
    ); */
    
    let resp = data.documentos_tecnicos.map((doc: any, index: number) => {
      return {
        id: doc.id,
        idconvocatoria: doc.idconvocatoria,
        descripcion: doc.descripcion,
        obligatorio: doc.obligatorio,
        subsanable: doc.subsanable,
        tipo_documento_id: doc.tipo_documento_id,
        tipo_documento: doc.tipo_documento,
        tipo_persona: doc.tipo_persona,
        url_documento: doc.url_documento,
        url_participante: doc.url_participante,
      };
    });
    return setDocumentos(resp);
  };

  const guardarArchivosTecnicos = async (datos: any, e: any, index: any, tipoDoc: any) => {
    if (e.target.files.length > 0) {
      let documento = e.target.files[0];
      if (documento.size > 5000000) {
        return openNotification({
          titulo: "Error",
          descripcion: "Solo se permiten archivos menores a 5MB",
          placement: "bottomRight",
        });
      }
      if (documento.type !== "application/pdf") {
        return openNotification({
          titulo: "Error",
          descripcion: "Solo se permiten archivos PDF",
          placement: "bottomRight",
        });
      }
      const formData = new FormData();
      formData.append("archivo", documento);
      let data = await DocumentosService.guardarArchivo(formData);
      
      let nuevosdocumentos: any = documentos.map(
        (doc: any, indexdoc: number) => {
          if (index === indexdoc) {
            return {
              ...doc,
              url_participante: data.data,
            };
          }
          return {
            ...doc,
          };
        }
      );
      document
        .getElementsByClassName("cards-documentos")
      [index].classList.remove("border-error-cards-documentos");
      return setDocumentos(nuevosdocumentos);
    }
  };

  const eliminarArchivo = async (e: any, index: number, tipoDocumento: string) => {
    await DocumentosService.eliminarArchivo(documentos[index].url_participante);
    let nuevosdocumentos: any = documentos.map((doc: any, indexdoc: number) => {
      if (tipoDocumento === doc.tipo_documento) {
        return {
          ...doc,
          url_participante: "",
        };
      }
      return {
        ...doc,
      };
    });
    return setDocumentos(nuevosdocumentos);
  };

  const consultarArchivos = async (guardar?: boolean) => {
    const id_postulacion = decrypt(localStorage.getItem('id_postulacion'));

    var error = false;
    documentos.map((doc: any, indexdoc: number) => {
      if (doc.url_participante) {
        if (doc.url_participante === "") {
          document.getElementsByClassName("cards-documentos")[
            indexdoc
          ].className += " border-error-cards-documentos";
          error = true;
        }
        return {
          ...doc,
        };
      }
      error = true;
      document.getElementsByClassName("cards-documentos")[indexdoc].className +=
        " border-error-cards-documentos";
      return {
        ...doc,
      };
    });

    if (error) {
      return;
    }

    try {
      setLoading(true);
      await apiParticipantes.guardarDocumentosTecnicosPostulacion(
        decrypt(localStorage.getItem("id_postulacion")),
        documentos
      );
      dispatch(
        guardarDatosPostulacion({
          ...datos_postulacion,
          documentosTecnicos: documentos,
        })
      );
      setLoading(false);
      if (guardar) {
        await apiParticipantes.actualizarEstadoPostulacionArtista(id_postulacion, "Por completar");
        ObjNotificaciones.MSG_SUCCESS("¡Guardado!", "Se ha guardado la información correctamente");
        return navigate("/Usuario");
      } else {
        return navigate("/usuario/Agregarurl");
      }
    } catch (error) {
      setLoading(false);
      return console.error(error);
    }
  };

  return {
    principalState,
    setPrincipalState,
    guardarArchivosTecnicos,
    eliminarArchivo,
    consultarArchivos,
    getDocumentos,
    documentos,
    setDocumentos,
    loading,
  };
};
