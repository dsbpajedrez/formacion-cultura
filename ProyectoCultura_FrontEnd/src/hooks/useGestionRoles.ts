import { notification } from "antd";
import { useState } from "react";

export const useGestionRoles = () => {

    const [usuarios, setUsuarios] = useState(data);
    const [totalregistros, setTotalRegistros] = useState<number>(0);
    const openNotification = ({ titulo, descripcion, placement }: any) => {
        notification.info({
            message: titulo,
            description: descripcion,
            placement,
        });
    };

    const [cantidadpaginas, setCantidadPaginas] = useState<number>(10);
    const cambiarCantidadPaginas = (e: any, value: any) => {
        setCantidadPaginas(value);
    };

    return {
        usuarios,
        cantidadpaginas,
        cambiarCantidadPaginas
    }

}


let data = [
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Activo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Activo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Inactivo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Activo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Inactivo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Activo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Inactivo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Activo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Inactivo",
        fecha: "13/01/2022"
    },
    {
        tipo_doc: 'CC',
        numero_documento: '1017196609',
        nombre_completo: 'Roberto Gomez Bolaños',
        rol: "Administrador",
        estado: "Inactivo",
        fecha: "13/01/2022"
    },
]