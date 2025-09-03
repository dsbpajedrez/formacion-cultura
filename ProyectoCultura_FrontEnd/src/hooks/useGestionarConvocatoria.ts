import React from 'react'
// api sevrices
import apiConvocatorias from '../api/Convocatorias/api-convocatorias'



export const useGestionarConvocatoria = () => {
    const cargarDatos = () => {
        let data = apiConvocatorias.getConvocatorias();
        //console.log(data);
    }
}
