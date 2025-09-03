import { prettyFormat } from "@testing-library/react";
import { useState } from "react"
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";
import apiJurados from "../api/Jurados/api-jurados";
export const useListadoJurados = () => {

    const coloresEstado: any = {
        Pagado: "#00904C",
        Pendiente: "#4B4B4B"
    }


    const [filtros, setFiltros] = useState<any>({
        palabra_clave: "",
        codigo: "",
        estado: null
    })

    const [cantidadPaginas, setCantidadPaginas] = useState(100);;
    const cambiarCantidadPaginas = (e: any, value: any) => {
        setCantidadPaginas(value);
    }
    const [categoriasLinea, setCategoriasLinea] = useState([]);
    const obtenerCategoriasConvoicatoria = async () => {
        try {
            const { data } = await apiConvocatorias.getAllCategoriasLineaConvocatoria();
            setCategoriasLinea(data);
        } catch (error) {

        }
    };
    const [lineaConvocatorias, setLineaConvocatorias] = useState([]);
    const obtenerLineaConvocatoria = async () => {
        try {
            const { data } = await apiConvocatorias.getLineaConvocatorias();
            setLineaConvocatorias(data);
            //console.log(data)
        } catch (error) {

        }
    };
    const [postulaciones, setPostulaciones] = useState([]);
    const [todasLasPostulaciones, setTodasLasPostulaciones] = useState([])
    const obtenerAllJuradosPago = async () => {
        try {
            const { data } = await apiJurados.getAllPostulacionesPagos();
            const datosFiltrados = data.map((x: any, idx: any) => {
                return {
                    ...x,
                    index: idx + 1
                }
            })
            //console.log(datosFiltrados)
            setPostulaciones(datosFiltrados);
            setTodasLasPostulaciones(datosFiltrados);
            //console.log('DATA PAGO::::');
            //console.log(data)
        } catch (error) {
            console.log(error)
        }
    };

    const buscarFiltros = () => {
        // 
        let filtro = postulaciones;

        if (filtros.palabra_clave !== '') {
            filtro = filtro.filter((x: any) => {
                if (x.nombre_completo !== null) {
                    if (x.nombre_completo.toUpperCase().indexOf(filtros.palabra_clave.trim().toUpperCase()) > -1) {
                        return x;
                    }
                }
            })
        }

        if (filtros.codigo !== '') {
            filtro = filtro.filter((x: any) => {
                if (x.codigo !== null) {
                    if (x.codigo.toUpperCase().indexOf(filtros.codigo.trim().toUpperCase()) > -1) {
                        return x;
                    }
                }
            })
        }

        if (filtros.estado !== null) {

            filtro = filtro.filter((x: any) => x.estado == filtros.estado)

        }

        setPostulaciones(filtro)


    }

    const limpiarFiltros = () => {

        setPostulaciones(todasLasPostulaciones)

        setFiltros({
            palabra_clave: "",
            codigo: "",
            estado: null
        })
    }

    return {
        postulaciones,
        setPostulaciones,
        obtenerAllJuradosPago,
        cambiarCantidadPaginas,
        cantidadPaginas,
        coloresEstado,
        obtenerCategoriasConvoicatoria,
        obtenerLineaConvocatoria,
        categoriasLinea,
        lineaConvocatorias,
        filtros,
        setFiltros,
        limpiarFiltros,
        buscarFiltros,
        setTodasLasPostulaciones
    }
}