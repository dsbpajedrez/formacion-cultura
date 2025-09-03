import { useState } from "react";
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";

export const useJurados = () => {

    const [jurados, setJurados] = useState(data);

    const coloresEstado: any = {
        Pagado: "#00904C",
        Pendiente: "#4B4B4B"
    }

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

    return {
        jurados,
        setJurados,
        cambiarCantidadPaginas,
        cantidadPaginas,
        coloresEstado,
        obtenerCategoriasConvoicatoria,
        obtenerLineaConvocatoria,
        categoriasLinea,
        lineaConvocatorias
    }
}


let data = [
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
    {
        nombre_jurado: 'Nombre jurado',
        numero_documento: '1017196606',
        codigo: "23401",
        asignado: 20,
        areas: "Música popular, Formación en artes...",
        categorias: "Música popular, Formación en artes..."
    },
]