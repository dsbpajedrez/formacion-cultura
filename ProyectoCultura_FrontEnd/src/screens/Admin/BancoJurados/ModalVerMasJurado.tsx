import { UserOutlined } from "@ant-design/icons";
import { Avatar, Button, Modal, Tabs, notification } from "antd"
import { useEffect, useState } from "react";
import { TabPane } from "semantic-ui-react";
import apiDocumentos from "../../../api/Documentos/api-documentos";
import apiJurados from "../../../api/Jurados/api-jurados";
import apiParticipantes from "../../../api/Participantes/api-participantes";
import { Educacion } from "./Components/Educacion";
import { Experiencia } from "./Components/Experiencia";
import { PerfilJurado } from "./Components/PerfilJurado";
import { RecoPubli } from "./Components/RecoPubli";
import apiPostulaciones from "../../../api/Postulaciones/api-postulaciones";
import { ObjNotificaciones } from "../../../config/notificaciones";

export const ModalVerMasJurado = ({ openModal, setOpenModal, idJurado, radicado, observaciones, estado, setEstado, idPostulacion, obtenerJurados, areaPrincipal, tipoPostulacion }: any) => {
    const onCancel = () => {
        setOpenModal(false);
    }
    const [juradoPostulacion, setJuradoPostulacion] = useState<any>({});
    const [jurado, setJurado] = useState<any>({});

    const [fotoJurado, setFotoJurado] = useState<any>()

    const [viewData, setViewData] = useState(false);

    const obtenerPostulacionPorCodigo = async () => {
      try {
        const juradoPostulacion = await apiParticipantes.consultarPostulacionCodigo(radicado);
        console.log('juradoPostulacion== ', juradoPostulacion)
        setJuradoPostulacion(juradoPostulacion)
        return juradoPostulacion; // Devolver el resultado para Promise.all
      } catch (error) {
        console.log(error);
        throw error; // Propagar el error para Promise.all
      }
    }
    
    const obtenerJuradoPorId = async () => {
      try {
        const jurado = await apiJurados.obetenerJuradoId(idJurado);
        console.log('jurado== ', jurado)
        console.log('idJurado== ', idJurado)
        if (jurado.path_foto !== null) {
          const data = await apiDocumentos.consultarArchivo(jurado.path_foto);
          if (data && data.data) {
            const reader = new FileReader();
            reader.readAsDataURL(data.data);
            reader.onloadend = function () {
              const base64String = reader.result;
              setFotoJurado(base64String);
            }
          }
        }
        setJurado(jurado);
        return jurado; // Devolver el resultado para Promise.all
      } catch (error) {
        console.log(error);
        throw error; // Propagar el error para Promise.all
      }
    }

    useEffect(() => {
      let mounted = true;
      if (mounted) {
        Promise.all([obtenerPostulacionPorCodigo(), obtenerJuradoPorId()])
          .then(([postulacion, jurado]) => {
            // Ambas promesas se han resuelto correctamente
            setViewData(true);
          })
          .catch((error) => {
            // Al menos una promesa ha sido rechazada
            console.error(error);
          });
      }
      return () => {
        mounted = false;
      };
    }, []);

    const guardar = async () => {
        try {
            console.log('juradoPostulacion.observaciones -->', juradoPostulacion.data.observaciones)
            if (juradoPostulacion.data.observaciones !== null) {
              await apiParticipantes.actualizarObservacion(idPostulacion, juradoPostulacion.data.observaciones);
            } else {
              return ObjNotificaciones.MSG_ERROR('warning', '¡Ingresa las observaciones!', 'Debes indicar las observaciones cuando solicitas la subsanación de algún documento')
            }
            console.log('juradoPostulacion.data.documentos_administrativos', juradoPostulacion.data.documentos_administrativos)
            const docadm = juradoPostulacion.data.documentos_administrativos == null ? [] : juradoPostulacion.data.documentos_administrativos

            if (docadm.length == 0) {
              const array = []
              await apiParticipantes.guardarDocumentosAdministrativosPostulacion(
                idPostulacion,
                array
              )
            }
            if (docadm.length > 0) {
              await apiParticipantes.guardarDocumentosAdministrativosPostulacion(
                idPostulacion,
                juradoPostulacion.data.documentos_administrativos
              )
            }
            let estado = "Aceptado";
            let documentosadminaceptar = [];
            let documentosadminrechazar = [];
            let documentosadminsubsanar = [];
            if (juradoPostulacion.data.documentos_administrativos) {
              documentosadminaceptar = juradoPostulacion.data.documentos_administrativos.map((x: any) => x.checkaceptar);
              documentosadminrechazar = juradoPostulacion.data.documentos_administrativos.map((x: any) => x.checkcancelar);
              documentosadminsubsanar = juradoPostulacion.data.documentos_administrativos.map((x: any) => x.checksubsanable);
            }
            let rechazada = documentosadminrechazar.filter((data: any) => data === true);
            let subsanar = documentosadminsubsanar.filter((data: any) => data === true);
            if (subsanar.length > 0) estado = "Subsanar";
            if (rechazada.length > 0) estado = "Rechazado";
            await apiParticipantes.cambiarEstadoPostulacion({ id_postulacion: idPostulacion, estado: estado });

            openNotification({
              titulo: "Finalizado correctamente",
              descripcion: "Se han actualizado el estado de los documentos",
              placement: "bottomRight",
            });
            onCancel();
            obtenerJurados(tipoPostulacion);
        } catch (error) {
            console.log(error)
        }
    }
    const openNotification = ({ titulo, descripcion, placement }: any) => {
      notification.info({
        message: titulo,
        description: descripcion,
        placement,
      });
    };

    function capitalize(sentence: string) {
        if (sentence) {
            let palabraMinuscula = sentence.toLowerCase();
            return palabraMinuscula[0].toUpperCase() + palabraMinuscula.slice(1);
        }
    }

    return (
        <Modal
            className="ant-modal-close-x2"
            title={
                <div className=" font-color-000000CC font-size-14px">Postulación a jurado<span className="ms-3 font-color-535353 font-size-14px font-family-Montserrat-Regular">código {radicado}</span></div>
            }
            width={1500}
            visible={openModal}
            onCancel={onCancel}
            maskStyle={{
                backgroundColor: "rgba(6, 100, 144, 0.8)",
            }}
            footer={
                <>
                    <div className="justify-content-flex-end">
                        <Button className="button-gray-ghost order-0" onClick={onCancel}>
                            Cerrar
                        </Button>

                        {estado &&
                            <Button className="button-azul-radius order-1" onClick={guardar}>
                                Guardar propuesta
                            </Button>
                        }
                    </div>
                </>
            }
        >
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12 col-lg-4 col-xl-2 mb-3">
                        <div className="row">
                            <div className="col-12 col-md-3 col-lg-12">
                                {fotoJurado ?
                                    <Avatar size={127} src={fotoJurado} /> : <Avatar size={127} icon={<UserOutlined />} />
                                }
                            </div>
                            <div className="col-12 col-md-9 col-lg-12">
                                <div className="font-size-14px font-family-Montserrat-SemiBold mt-2">{jurado.primer_nombre} {jurado.segundo_nombre}</div>
                                <div className="font-size-14px font-family-Montserrat-SemiBold">{jurado.primer_apellido} {jurado.segundo_apellido}</div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">Tipo de documento:
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {jurado.tipo_identificacion}
                                    </span>
                                </div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">No. documento:
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {jurado.numero_documento}
                                    </span>
                                </div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">Municipio:
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {capitalize(jurado.municipio_residencia)}
                                    </span>
                                </div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">Departamento:
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {capitalize(jurado.departamento_residencia)}
                                    </span>
                                </div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">País:
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {capitalize(jurado.pais_nacimiento)}
                                    </span>
                                </div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">Cel:
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {jurado.telefono_celular}
                                    </span>
                                </div>
                                <div className="font-size-12px font-family-Montserrat-SemiBold font-color-535353">
                                    <span className="font-family-Montserrat-Regular font-size-12px" style={{ marginLeft: '2px' }}>
                                        {jurado.correo_electronico}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                    {viewData &&
                        <div className="col-12 col-lg-8 col-xl-10">
                            <Tabs defaultActiveKey="1" >
                                <TabPane tab="Perfil de jurado" key="1">
                                    <PerfilJurado juradoPostulacion={juradoPostulacion} jurado={jurado} areaPrincipal={areaPrincipal} />
                                </TabPane>
                                <TabPane tab="Educación" key="2">
                                    <Educacion jurado={jurado} />
                                </TabPane>
                                <TabPane tab="Experiencia" key="3">
                                    <Experiencia jurado={jurado} />
                                </TabPane>
                                <TabPane tab="Reconocimientos y publicaciones" key="4">
                                    <RecoPubli jurado={jurado} />
                                </TabPane>
                            </Tabs>
                        </div>
                    }
                </div>
            </div>
        </Modal>
    )
}
