import React, { useEffect, useRef, useState } from "react";
// styled components
import {
  Row,
  Col,
  Divider,
  Dropdown,
  Menu,
  Button,
  Image,
  notification,
} from "antd";
// import { DownOutlined, UserOutlined } from "@ant-design/icons";
// hooks
import { usePersonaNatural } from "../../../hooks/usePersonaNatural";
// router
import { useNavigate } from "react-router";
import LogoPerfil from "../../../assets/profile.png";
import apiParticipantes from "../../../api/Participantes/api-participantes";
import apiRolesPermisos, {
  RolesService,
} from "../../../api/Roles/api-roles-permisos";
import axios from "axios";
import DocumentosService from "../../../api/Documentos/api-documentos";
import { user_token } from "../../../redux/actions/userAction";
import { id_Participante } from "../../../redux/actions/participantesAction";
import { useDispatch } from "react-redux";
import getStorageUser from "../../../middlewares/GetStorageUser"
import apiNotificaciones from "../../../api/Notificaciones/api-notificaciones";

// //* CONEXIÓN SOCKET.IO
// import io from 'socket.io-client';
// const PORT_CONNECTION_SOCKET: string = `${process.env.REACT_APP_SERVER_NOTI}`.replace('/api/', '')
// const token = localStorage.getItem('token')
// let socket: any = null

// if (token) {
//   socket = io(PORT_CONNECTION_SOCKET)
// }

const rolesService = new RolesService();
interface IProps {
  activeItem: number;
}

export const MenuUsuario: React.FC<IProps> = (props: IProps) => {
  const {
    infoparticipante,
    cargarInformacionParticipante,
    imageSelected,
    setImageSelected,
  } = usePersonaNatural();
  const navigate = useNavigate();
  const [showLink, setShowLink] = useState<any>(false);
  const dispatch = useDispatch();
  const [estadoVistaNotificacion, setEstadoVistaNotificacion] =
    useState<any>(false);
  const [estadoVistaSubsanacion, setEstadoVistaSubsanacion] =
    useState<any>(false);
  const [documento, setDocumento] = useState<any>("");
  const [user, setUser] = useState<any>({});
  const [notificacionesUsuario, setnotificacionesUsuario] = useState<number>(0);
  const [aceptado, setAceptado] = useState<any>();

  const getUser = async () => {
    try {
      const _user = getStorageUser()
      consultarJuradoAceptado(_user.documento);
      consultarNotificacionesUsuario(_user.documento);
      setUser(_user)
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUser();
    cargarInformacionParticipante();
    checkAdminPermissions();

    for (var i in document.getElementsByClassName(
      "container-padding-link-usuario-logeado"
    )) {
      if (!isNaN(parseInt(i))) {
        document
          .getElementsByClassName("container-padding-link-usuario-logeado")
        [i].classList.remove("active-buscar-convocatoria");
      }
    }
    document.getElementsByClassName("container-padding-link-usuario-logeado")[
      props.activeItem
    ].className += " active-buscar-convocatoria";
  }, []);

  const consultarJuradoAceptado = async (userDocumento) => {
    const aceptado = await apiParticipantes.postulacionAceptada(userDocumento);
    setAceptado(aceptado);
  };

  const consultarNotificacionesUsuario = async (userDocumento) => {
    const notificacionesUsuario = await apiNotificaciones.notificacionsRecibidas(userDocumento);
    if (notificacionesUsuario.data && notificacionesUsuario.data.length > 0) {
      var countNotificaciones = notificacionesUsuario.data.filter((x) => x.estado).length;
    }
    setnotificacionesUsuario(countNotificaciones);
  }

  const checkAdminPermissions = async () => {
    const token = localStorage.getItem("token");

    if (!token) {
      return navigate("/login");
    }
    // const { user } = await rolesService.getUser(token);

    const user = getStorageUser()

    if (!user) {
      return navigate("/login");
    }

    const response = await axios.post(
      `${process.env.REACT_APP_SERVER_USERS}users/validate/access`,
      { route: "/administrador" },
      {
        headers: {
          'Authorization': token
        }
      }
    )

    const access = response.data.access;

    if (access) {
      setShowLink(true);
    }
    // socketIOClient(user.documento);
  };

  // const socketIOClient = async (document: string) => {
  //   setDocumento(document)
  //   const token = localStorage.getItem('token')
  //   if (token) {
  //     if (socket !== null) {
  //       socket.emit('socket:request:data-notificaciones', { documento: document });
  //       socket.on('socket:response:data-notificaciones', async (data: any) => setEstadoVistaNotificacion(data[0].notificacion))

  //       socket.emit('socket:request:data-subsanacion', { documento: document });
  //       socket.on('socket:response:data-subsanacion', async (data: any) => setEstadoVistaSubsanacion(data.subsanar))

  //     } else console.log('El socket no tiene conexion con el servidor, valor null, favor iniciar el back');
  //   }
  // }
  const fileInputRef = useRef<any>();
  const fileImageRef = useRef<any>();
  const openNotification = ({ titulo, descripcion, placement }: any) => {
    notification.info({
      message: titulo,
      description: descripcion,
      placement,
    });
  };
  const guardarFoto = async (e: any) => {
    if (e.target.files.length > 0) {
      if (e.target.files[0].size > 5000000) {
        return openNotification({
          titulo: "Error",
          descripcion: "Solo se permiten archivos menores a 5MB",
          placement: "bottomRight",
        });
      }
      if (
        e.target.files[0].type === "image/jpeg" ||
        e.target.files[0].type === "image/png"
      ) {
        const { name } = e.target.files[0];
        const reader = new FileReader();
        reader.readAsDataURL(e.target.files[0]);
        reader.onloadend = () => {
          setImageSelected(URL.createObjectURL(e.target.files[0]));
        };
        const formData = new FormData();
        formData.append("archivo", e.target.files[0]);
        let payload = {
          path_foto: name,
        };
        await apiParticipantes.guardarFoto(payload, 1000000002);
        await DocumentosService.guardarArchivo(formData);
        return openNotification({
          titulo: "Imagen Actualizada",
          // descripcion: "Solo se permiten archivos PNG o JPG",
          placement: "bottomRight",
        });
        // return setJurado({ ...jurado, path_foto: name });
      } else {
        return openNotification({
          titulo: "Error",
          descripcion: "Solo se permiten archivos PNG o JPG",
          placement: "bottomRight",
        });
      }
    }
  };
  return (
    <div className="col-12 col-md-6 col-lg-2">
      <div
        style={{
          position: "sticky",
          top: "30%",
          paddingBottom: "6%",
        }}
        className="row-shadow2"
      >
        <div className="justify-content-center container-padding-usuario-logeado">
          <img
            src={imageSelected !== "" ? imageSelected : LogoPerfil}
            alt="imagen-perfil"
            width={61.84}
            onClick={() => fileImageRef.current.click()}
          />
          <input
            ref={fileImageRef}
            type="file"
            hidden
            onChange={(e) => {
              guardarFoto(e);
              e.target.value = "";
            }}
          />
          {/* <Avatar size="large" icon={<UserOutlined />} /> */}
        </div>
        <div className="font-family-Montserrat-Regular font-size-14px container-padding-usuario-logeado">
          Hola,
          <span className="font-family-Montserrat-SemiBold">
            {` ${user.nombres} ${user.apellidos}
                `}
          </span>
        </div>
        <hr />
        <div
          className="font-family-Montserrat-SemiBold font-size-14px container-padding-link-usuario-logeado"
          onClick={() => navigate("/usuario/Mispostulaciones")}
        >
          Mis Proyectos &nbsp;&nbsp;{" "}
          {estadoVistaSubsanacion ? <span>&#128276;</span> : null}
        </div>
        <div
          className="font-family-Montserrat-SemiBold font-size-14px container-padding-link-usuario-logeado"
          onClick={() => navigate("/usuario/MenuJurado")}
        >
          Jurado
        </div>
        <div
          className="font-family-Montserrat-SemiBold font-size-14px container-padding-link-usuario-logeado"
          onClick={() => navigate("/usuario/MisBeps")}
        >
          Beps &nbsp;&nbsp;{" "}
          {estadoVistaSubsanacion ? <span>&#128276;</span> : null}
        </div>
        <div
          className="font-family-Montserrat-SemiBold font-size-14px container-padding-link-usuario-logeado"
          onClick={() => navigate("/usuario/")}
        >
          Buscar convocatoria
        </div>
        <div
          className="font-family-Montserrat-SemiBold font-size-14px container-padding-link-usuario-logeado w-100"
          onClick={async () => {
            navigate("/usuario/notificacionesUsuario");
            setEstadoVistaNotificacion(false);
            // await axios.post(`${PORT_CONNECTION_SOCKET}/api/notificaciones/actualizar-notificacion`, {
            //   documento: documento
            // }).then(({ data }) => console.log(data))
          }}
        >
          Notificaciones &nbsp;&nbsp;
          {
            notificacionesUsuario > 0 &&
              <span className="btn btn-sm" style={{ color: 'white', background: '#ff8900' }}>
                  { notificacionesUsuario }
              </span>
          }
        </div>
        {showLink && (
          <div
            className="col-12 font-family-Montserrat-SemiBold font-size-14px container-padding-link-usuario-logeado"
            onClick={() => navigate("/administrador")}
          >
            Administrador
          </div>
        )}
      </div>
    </div>
  );
};
