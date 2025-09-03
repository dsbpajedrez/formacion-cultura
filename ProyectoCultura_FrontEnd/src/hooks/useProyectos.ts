import { useState } from "react";
import apiConvocatorias from "../api/Convocatorias/api-convocatorias";
import apiJurados from "../api/Jurados/api-jurados";
import apiMaestras from "../api/Maestras/api-maestras";
import apiParticipantes from "../api/Participantes/api-participantes";

export const useProyectos = () => {

  const [loading, setLoading] = useState(true);
  const [proyectos, setProyectos] = useState<any>([]);

  const [filtros, setFiltros] = useState<any>({
    palabra_clave: "",
    linea_convocatoria: null,
    categoria: null,
    estado: null
  })

  const coloresEstado: any = {
    Pagado: "#00904C",
    Pendiente: "#4B4B4B"
  }

  const [cantidadPaginas, setCantidadPaginas] = useState(100);;
  const cambiarCantidadPaginas = (e: any, value: any) => {
    setCantidadPaginas(value);
  }

  const [categoriasLinea, setCategoriasLinea] = useState([]);
  const handleLineaChange = async (id_linea: number) => {
    try {
      const { data } = await apiMaestras.obtenerCategoriasPorLinea(id_linea);
      console.log(data);
      setCategoriasLinea(data);
      setFiltros({
        ...filtros,
        linea_convocatoria: id_linea
      })
    } catch (error) {
      console.log(error)
    }
  };

  const [lineaConvocatorias, setLineaConvocatorias] = useState([]);
  const obtenerLineaConvocatoria = async () => {
    try {
      const lineasConvocatorias = await apiMaestras.obtenerLineaConvocatoria();
      setLineaConvocatorias(lineasConvocatorias);
    } catch (error) {
      console.log(error)
    }
  };


  const obtenerProyectos = async () => {
    // 

    try {
      // const data = await apiJurados.obtenerProyectosJuradosCriterios();
      let { data } = await apiParticipantes.obtenerResultadoEvaluacion();
      data = data.filter((item) => item.estado === "Evaluado" || item.estado === "Por evaluar" || item.estado === "Aceptado" )
      //console.log(data)
      const proyectosFilter = await Promise.all(data.map(async (x, idx) => {
        const postulacion = await getPostulacion(x.id_postulacion);
        return {
          ...x,
          checked: false,
          postulacion,
          index: idx
        };
      }));
      console.log(proyectosFilter);
      
      setLoading(false);
      return setProyectos(proyectosFilter);
    } catch (error) {
      return console.error(error);
    }
  }

  const obtenerProyectosUsuario = async (user) => {
    // 
    try {
      // const data = await apiJurados.obtenerProyectosJuradosCriterios();
      let { data } = await apiParticipantes.obtenerResultadoEvaluacion();
      data = data.filter((item) => item.estado === "Evaluado" || item.estado === "Por evaluar" || item.estado === "Aceptado" )
      //console.log(data)
      const proyectosFilter = await Promise.all(data.map(async (x, idx) => {
        const postulacion = await getPostulacion(x.id_postulacion);
        return {
          ...x,
          checked: false,
          postulacion,
          index: idx
        };
      }));
      
      let proyectosUsuario = proyectosFilter.filter((item)=> item.postulacion.numero_documento_participante === user.documento)
      
      setLoading(false);
      return setProyectos(proyectosUsuario);
    } catch (error) {
      return console.error(error);
    }
  }

  const getPostulacion = async (data) => {
    try {
      const postulacion = await apiParticipantes.consultarPostulacion(data);
      //console.log(postulacion.data);
      return postulacion.data;
    } catch (error) {
      console.error(error);
      throw error; // Puedes manejar el error aquí o lanzarlo nuevamente para manejarlo en obtenerProyectos
    }
  }

  const buscarFiltros = () => {
    
    let filtro = proyectos;
    if (filtros.palabra_clave !== '') {
      filtro = filtro.filter((x: any) => {
        if (x.nombre_propuesta !== null) {
          if (x.nombre_propuesta.toUpperCase().indexOf(filtros.palabra_clave.trim().toUpperCase()) > -1) {
            return x;
          }
          //Filtro por código (radicado)
          if (x.radicado.toUpperCase().includes(filtros.palabra_clave.trim().toUpperCase())) {
            return x;
          }
          //Filtro por numero_documento
          if( x.postulacion.numero_documento_participante.includes( filtros.palabra_clave.trim() )){
            return x;
          }
        }
      })
    }

    if (filtros.linea_convocatoria !== null) {
      filtro = filtro.filter((x: any) => {
        if (x.postulacion.linea_convocatoria === filtros.linea_convocatoria) {
          return x;
        }
      })
    }

    if (filtros.categoria !== null) {
      filtro = filtro.filter((x: any) => {
        if (x.categoria_linea_convocatoria[0].text === filtros.categoria) {
          return x;
        }
      })
    }

    if (filtros.estado !== null) {
      filtro = filtro.filter((x: any) => {
        if (x.estado === filtros.estado) {
          return x;
        }
      })
    }



    setProyectos(filtro)
  }

  const limpiarFiltros = () => {
    obtenerProyectos();
    setFiltros({
      palabra_clave: "",
      linea_convocatoria: null,
      categoria: null,
      estado: null
    })
  }

  return {
    proyectos,
    setProyectos,
    cambiarCantidadPaginas,
    cantidadPaginas,
    coloresEstado,
    obtenerLineaConvocatoria,
    obtenerProyectos,
    obtenerProyectosUsuario,
    categoriasLinea,
    loading,
    lineaConvocatorias,
    handleLineaChange,
    filtros,
    setFiltros,
    buscarFiltros,
    limpiarFiltros
  }
}


