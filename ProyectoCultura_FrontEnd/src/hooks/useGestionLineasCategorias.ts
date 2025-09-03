import { useState } from "react";
import apiMaestras from "../api/Maestras/api-maestras";

export const useGestionLineasCategorias = () => {

    const [cantidadpaginas, setCantidadPaginas] = useState(10);
    const cambiarCantidadPaginas = (e: any, value: any) => {
        setCantidadPaginas(value);
    };


    const [lineasConvocatorias, setLineasConvocatorias] = useState([]);
    const getLineasConvocatorias = async() => {
        try {
            const lineasConvocatorias = await apiMaestras.obtenerLineaConvocatoria();
            setLineasConvocatorias(lineasConvocatorias)
        } catch (error) {
            console.log(error)
        }
    }

    return {
        cantidadpaginas,
        cambiarCantidadPaginas,
        getLineasConvocatorias,
        lineasConvocatorias
    } 
}
