import React, { useState } from "react";
import apiParticipantes from "../api/Participantes/api-participantes";
// models
import {
  SubparticipanteModel,
  initialValuesSubparticipanteModel,
} from "../models/AgregarParticipanteModel/agregarparticipante.model";
// redux
import { useSelector } from "react-redux";
import { RootState } from "../redux/reducers";
import { useNavigate } from "react-router";
import { useEncrypt } from "./useEncrypt";

export const useAgregarParticipante = () => {
  // route
  const navigate = useNavigate();
  const { decrypt, encrypt } = useEncrypt();
  //console.log(participante);
  // state
  const [subparticipantes, setSubparticipantes] = useState<Array<SubparticipanteModel>>([]);
  const [subparticipante, setSubParticipante] = useState<SubparticipanteModel>(initialValuesSubparticipanteModel);
  const [añadirparticipante, setAñadirparticipante] = useState<boolean>(false);
  // functions
  const cambiarestadoAñadirparticipante = (e: any) => {
    return setAñadirparticipante(e.target.value);
  };
  const agregarFila = async () => {
    try {
      subparticipante.postulacion_id = decrypt(localStorage.getItem('id_postulacion'));
      setSubparticipantes([...subparticipantes, subparticipante]);
      let infoupdate = { ...subparticipante, participante_id: decrypt(localStorage.getItem('id_participante_grupo_conformado')) };
      //console.log(infoupdate);
      let data = await apiParticipantes.crearSubparticipante(infoupdate);
      //console.log(data);
      return setSubParticipante(initialValuesSubparticipanteModel);
    } catch (error) {
      return console.error(error);
    }
  };
  const eliminarFila = async (index: number, numero_documento: any) => {
    let infoupdate = subparticipantes.filter((data: any, i: number) => i !== index);
    //console.log(infoupdate);
    let data = await apiParticipantes.eliminarSubparticipante(numero_documento);
    //console.log(data);
    setSubparticipantes(infoupdate);
  };
  const continuar = () => {
    navigate("/usuario/seleccionarCategoria");
  };
  return {
    subparticipante,
    setSubParticipante,
    subparticipantes,
    añadirparticipante,
    cambiarestadoAñadirparticipante,
    agregarFila,
    eliminarFila,
    continuar,
  };
};
