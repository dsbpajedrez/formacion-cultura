import { useState } from 'react'

export const useGestionDocTec = () => {
    const [cantidadpaginas, setCantidadPaginas] = useState(10);
    const cambiarCantidadPaginas = (e: any, value: any) => {
        setCantidadPaginas(value);
    };

    return {
        cantidadpaginas,
        cambiarCantidadPaginas
    } 
}
