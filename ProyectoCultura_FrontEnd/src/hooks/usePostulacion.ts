import { useState } from "react";
// redux
import { useSelector } from "react-redux";
import { RootState } from "../redux/reducers";
// api services
import apiParticipantes from "../api/Participantes/api-participantes";
// models
import { PostulacionModel, initialValuesPostulacionModel } from "../models/PostulacionesModel/postulacion.model";
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";
import { useEncrypt } from "./useEncrypt";

export const usePostulacion = () => {
  const { decrypt } = useEncrypt();
  // state
  const [postulacion, setPostulacion] = useState<PostulacionModel>(initialValuesPostulacionModel);
  // redux
  const { id_postulacion, tipo_participante, datos_postulacion } = useSelector((state: RootState) => state.participantes);
  
  const { idConvocatoria } = useSelector((state: RootState) => state.convocatoria);
  // function
  const cargarPostulacion = async () => {
    let { data } = await apiConvocatorias.getConvocatoriaById(decrypt(localStorage.getItem("idConvocatoriaPostulacion")))
    //console.log(data, 'áquii')
    if (data.documentos_administrativos === null) data.documentos_administrativos = [];
    if (data.documentos_generales === null) data.documentos_generales = [];
    if (data.documentos_tecnicos === null) data.documentos_tecnicos = [];
    return setPostulacion(data);
  };

  const cargarPostulacionTipoParticipante = async () => {
    // let { data } = await apiParticipantes.consultarPostulacion(id_postulacion);
    let { data } = await apiConvocatorias.getConvocatoriaById(decrypt(localStorage.getItem("idConvocatoriaPostulacion")))
  
    if (data.documentos_administrativos === null) data.documentos_administrativos = [];
    if (data.documentos_generales === null) data.documentos_generales = [];
    if (data.documentos_tecnicos === null) data.documentos_tecnicos = [];
    let newData = data.documentos_administrativos = data.documentos_administrativos?.filter((data: any) => data && data.tipo_persona === tipo_participante - 1)
    
    return setPostulacion(data);
  }
  return { postulacion, setPostulacion, cargarPostulacion, cargarPostulacionTipoParticipante };
};
