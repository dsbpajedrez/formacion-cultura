import { useState, useRef, useEffect } from "react";
// models
import { PublicacionesModel, initialValuesPublicacionesmodel } from "../models/Publicaciones/Publicaciones";
// api services
import apiJurados from "../api/Jurados/api-jurados";
// notifications
import { Notificaciones } from "../config/notificaciones_new";
// route
import { useNavigate } from "react-router";
// redux
import { useSelector } from "react-redux";
import { RootState } from "../redux/reducers";
import { juradoEditar, juradoAtras, menuJuradoAction } from '../redux/actions/juradosAction';
import { useDispatch } from "react-redux";
import { openNotification } from "../utils/saveFile";
import DocumentosService from "../api/Documentos/api-documentos";
import {  useParams } from "react-router";

export const useDocAdministrativosJurados = () => {
  // redux
  const state = useSelector((state: RootState) => state);

  const { editarJurado, jurado_atras, menuJurado } = useSelector((state: RootState) => state.jurado);
  const idJurado =  localStorage.getItem('idJurado')

  // route
  const navigate = useNavigate();
  const dispatch = useDispatch();
  // state
  const [publicacion, setPublicacion] = useState<PublicacionesModel>(initialValuesPublicacionesmodel);
  const [publicaciones, setPublicaciones] = useState<Array<PublicacionesModel>>([]);
  const [modaleditar, setModaleditar] = useState<boolean>(false);
  const [modaleliminar, setModaleliminar] = useState<boolean>(false);
  const [nombrepublicacion, setNombrepublicacion] = useState<string>("");
  const [indexpublicacion, setIndexpublicacion] = useState<number>(0);
  const [documentos, setDocumentos] = useState([]);
  const [modalvisualizardocumento, setModalVisualizarDocumento] = useState(false);
  const [documentovisualizar, setDocumentoVisualizar] = useState("");
  // ref
  const fileInputRef = useRef<any>();
  const { estadoFormulario } = useParams();

  useEffect(() => {
    
      cargarPublicaciones();
    
  }, []);

  // functions
  const prevScreen = () => {
    dispatch(juradoAtras(true));
    return navigate("/usuario/Publicaciones")
  }
  const cargarPublicaciones = async () => {
    const {data} = await apiJurados.obtenerPublicaciones(idJurado);
    if(data != undefined){
      return setPublicaciones(data);
    }else{
      return setPublicaciones([]);
    }
    
  };

  const agregarFila = () => {
    if (publicacion.documento === "") {
      return openNotification({titulo: "Error", descripcion: "Falta adjuntar archivo", placement: "bottomRight"});
    }


    setPublicaciones([...publicaciones, publicacion]);
    return setPublicacion(initialValuesPublicacionesmodel);
  };
  const guardarArchivosAdministrativos = async (
    datos: any,
    e: any,
    index: number,
    setDocumentos: React.Dispatch<React.SetStateAction<any[]>>
  ) => {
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
  
      setDocumentos((prevDocumentos) =>
        prevDocumentos.map((doc: any, indexdoc: number) => {
          if (index === indexdoc) {
            return {
              ...doc,
              url_participante: data.data,
            };
          }
          return {
            ...doc,
          };
        })
      );
  
      document
        .getElementsByClassName("cards-documentos")
        [index].classList.remove("border-error-cards-documentos");
    }
  };
  
  const limpiarCampos = () => {
    return setPublicacion(initialValuesPublicacionesmodel);
  };
  const guardarCamposModal = () => {
    let infoupdate = [...publicaciones];
    infoupdate[indexpublicacion] = publicacion;
    setPublicaciones(infoupdate);
    setPublicacion(initialValuesPublicacionesmodel);
    return setModaleditar(false);
  };
  const guardarArchivo = async (e: any) => {
    if (e.target.files.length > 0) {
      if (e.target.files[0].size > 5000000) {
        return openNotification({
          titulo: "Error",
          descripcion: "Solo se permiten archivos menores a 5MB",
          placement: "bottomRight",
        });
      }
      if (e.target.files[0].type === "application/pdf") {
        const { name } = e.target.files[0];
        const formData = new FormData();
        formData.append("archivo", e.target.files[0]);
        const data = await DocumentosService.guardarArchivo(formData);
        return setPublicacion({ ...publicacion, documento: data.data });
      }
      openNotification({
        titulo: "Error",
        descripcion: "Solo se permiten archivos PDF",
        placement: "bottomRight",
      });
      return setPublicacion({ ...publicacion, documento: "" });
    }
  };
  const guardarArchivoeditar = async (e: any, reconocimientossend: any) => {
    if (e.target.files.length > 0) {
      if (e.target.files[0].type === "application/pdf") {
        if (e.target.files[0].size > 5000000) {
          return openNotification({
            titulo: "Error",
            descripcion: "Solo se permiten archivos menores a 5MB",
            placement: "bottomRight",
          });
        }
        //console.log(indexpublicacion, "este es el index del documento");
        const { name } = e.target.files[0];
        const formData = new FormData();
        formData.append("archivo", e.target.files[0]);
        const data = await DocumentosService.guardarArchivo(formData);
        let infoupdate = [...reconocimientossend];
        infoupdate[indexpublicacion].documento = data.data;
        return setPublicaciones(infoupdate);
      }
    }
    openNotification({
      titulo: "Error",
      descripcion: "Solo se permiten archivos PDF",
      placement: "bottomRight",
    });
  };
  const eliminarFila = (indexpub: number) => {
    let infoupdate = [...publicaciones];
    infoupdate = infoupdate.filter((data: any, index: number) => index !== indexpub);
    setPublicaciones(infoupdate);
    return setModaleliminar(false);
  };

  const guardarPublicaciones = async () => {
    try {
      let data = await apiJurados.guardarInformarcionjuradospublicaciones(idJurado, publicaciones);
      let { mostrarNotificacion } = Notificaciones({
        titulo: "Proceso completado",
        descripcion: "Las publicaciones fueron guardadas",
        placement: "bottomRight",
      });
      mostrarNotificacion();
      return data;
    } catch (error) {
      return console.error(error);
    }
  };

  const [openModal, setOpenModal] = useState(false);

  const continuarDocAdm = async () => {
    try {
      await apiJurados.guardarInformarcionjuradospublicaciones(idJurado, publicaciones);
      
      if(estadoFormulario != '' && estadoFormulario != undefined){
        dispatch(juradoEditar(false))
        return navigate('/usuario/estadosFormulario')
      }

      const datosJurado = await apiJurados.obetenerJuradoId(idJurado);
      //console.log(datosJurado)

      // setOpenModal(true)
      return navigate("/usuario/estadosFormulario");
    } catch (error) {
      return console.error(error);
    }
  };
  return {
    publicacion,
    setPublicacion,
    publicaciones,
    setPublicaciones,
    modaleditar,
    setModaleditar,
    modaleliminar,
    setModaleliminar,
    indexpublicacion,
    setIndexpublicacion,
    fileInputRef,
    agregarFila,
    limpiarCampos,
    guardarCamposModal,
    guardarArchivo,
    guardarArchivoeditar,
    eliminarFila,
    nombrepublicacion,
    setNombrepublicacion,
    guardarPublicaciones,
    continuarDocAdm,
    modalvisualizardocumento,
    setModalVisualizarDocumento,
    documentovisualizar,
    setDocumentoVisualizar,
    prevScreen,
    openModal, 
    setOpenModal,
    guardarArchivosAdministrativos,
    documentos,
    setDocumentos
  };
};
