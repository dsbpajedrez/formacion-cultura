import { EyeOutlined, DownloadOutlined, WarningOutlined } from "@ant-design/icons";
import { Col, Divider, Row, Button, Table, Empty, Radio, Form, Input } from "antd"
import { useState, useContext, useEffect } from "react";
import { ModalVisualizarDocumentos } from "../../../../components/Generales/ModalVisualizarDocumentos";
import { PostulacionModel } from "../../../../models/PostulacionesModel/postulacion.model";
import { TemplateContext } from "../../../../utils/template_context";
import apiParticipantes from "../../../../api/Participantes/api-participantes";
import apiConvocatorias from "../../../../api/Convocatorias/api-convocatorias";
import moment from "moment";
import { openNotification } from "../../../../utils/Notifactions";
import { DownloadFile } from "../../../../utils/DownloadFile";
import getStorageUser from "../../../../middlewares/GetStorageUser"


export const PerfilJurado = ({ juradoPostulacion, jurado, areaPrincipal }: any) => {
    const [openModal, setOpenModal] = useState(false);
    const [documento, setDocumento] = useState<any>({});
    const [nombredocumento, setNombreDocumento] = useState<string>("");
    const [evento, setEvento] = useState<any>({});
    const [indexdocumento, setIndexDocumento] = useState<number>(0);
    const [aceptarmodaldocumento, setAceptarModalDocumento] =
    useState<boolean>(false);
    const [modalDocumento, setModalDocumento] = useState<boolean>(false);
    const [radioValues, setRadioValues] = useState([]);
    const [user, setUser] = useState<any>({});

    const coloresEstado: any = {
        "Sin Revisar": "black",
        Aceptado: "#00904C",
        Rechazado: "#DB2828",
        Subsanar: "#F28C02",
        Subsanado: "#6435C9",
      };

    const getUser = async () => {
      try {
        const _user = getStorageUser()
        setUser(_user)
      } catch (error) {
        console.log(error);
      }
    };

    const modalAnexo = (datos: any) => {
        setDocumento(datos)
        setOpenModal(true);
    }
    const context = useContext(TemplateContext);

    const [observaciones, setObservaciones] = useState(juradoPostulacion.data?.observaciones || '');

    const handleObservacionesBlur = () => {
      if (observaciones !== '') {
        console.log('Observaciones guardadas:', observaciones);
        juradoPostulacion.data.observaciones = observaciones;
        console.log('Data actualizada:', juradoPostulacion.data);
      }
    };

    useEffect(() => {
      getUser()
    }, []);

    const handlechangecheck = (
      e: any,
      datos: any,
      index: number,
      postulacion: PostulacionModel
    ) => {
      if (juradoPostulacion.data.id_postulacion === postulacion.id_postulacion) {
        if (e.target.name === "checksubsanable") {
          juradoPostulacion.data.documentos_administrativos[index].checksubsanable = true;
          juradoPostulacion.data.documentos_administrativos[index].checkaceptar = false;
          juradoPostulacion.data.documentos_administrativos[index].checkcancelar = false;
          //props.setCountSubsanable(1);
        }
        if (e.target.name === "checkaceptar") {
          if (juradoPostulacion.data.documentos_administrativos[index].checksubsanable) {
          //props.setCountSubsanable(0);
          }
          juradoPostulacion.data.documentos_administrativos[index].checksubsanable =
            false;
          juradoPostulacion.data.documentos_administrativos[index].checkaceptar = true;
          juradoPostulacion.data.documentos_administrativos[index].checkcancelar = false;
        }
        if (e.target.name === "checkrechazado") {
          if (juradoPostulacion.data.documentos_administrativos[index].checksubsanable) {
          //props.setCountSubsanable(0);
          }
          juradoPostulacion.data.documentos_administrativos[index].checksubsanable =
            false;
          juradoPostulacion.data.documentos_administrativos[index].checkaceptar = false;
          juradoPostulacion.data.documentos_administrativos[index].checkcancelar = true;
        }
      }
      const newRadioValues = [...radioValues];
      newRadioValues[index] = e.target.value;
      setRadioValues(newRadioValues);
      //return props.setAllPostulaciones(todosJSON);
    };

    const columnasDocumentacionadministrativaModalUser : any = [
      {
        title: "No.",
        width: 40,
        render: (datos: any, datos2: any, index: number) => {
          return (
            <>
              <span>{index + 1}</span>
            </>
          );
        },
        fixed: context.device === "md" ? "left" : false,
      },
      {
        title: "Tipo de documento",
        width: 380,
        fixed: context.device === "md" ? "left" : false,
        render: (datos: any) => (
          <Row className="width-100">
            <Col span={24}>{datos.descripcion}</Col>
          </Row>
        ),
      },
      {
        title: (
          <>
            <Row className="width-100">
              <Col span={24} className="justify-content-center">
                Acciones
              </Col>
            </Row>
            <Row className="width-100">
              <Col span={12} className="justify-content-center">
                Ver
              </Col>
              <Col span={12} className="justify-content-center">
                Descargar
              </Col>
            </Row>
          </>
        ),
        width: 120,
        render: (datos: any, record: any, index: number) => {
          return (
            <>
              <Row className="width-100">
                <Col span={12} className="justify-content-center">
                  {
                    datos && datos.url_participante !== null && datos.url_participante !== "" &&
                    <EyeOutlined
                      onClick={() => {
                        modalAnexo(datos.url_participante)
                      }}
                    />
                  }
                  {
                    !(datos && datos.url_participante !== null && datos.url_participante !== "") &&
                    <WarningOutlined />
                  }
                </Col>
                <Col span={12} className="justify-content-center">
                  {
                    datos && datos.url_participante !== null && datos.url_participante !== "" &&

                    <DownloadOutlined
                      onClick={() => DownloadFile(datos.url_participante)}
                    />
                  }
                  {
                    !(datos && datos.url_participante !== null && datos.url_participante !== "") &&
                    <WarningOutlined />
                  }
                </Col>
              </Row>
            </>
          );
        },
      },
    ]
    const columnasDocumentacionadministrativaModal: any = [
      {
        title: "No.",
        width: 40,
        render: (datos: any, datos2: any, index: number) => {
          return (
            <>
              <span>{index + 1}</span>
            </>
          );
        },
        fixed: context.device === "md" ? "left" : false,
      },
      {
        title: "Tipo de documento",
        width: 380,
        fixed: context.device === "md" ? "left" : false,
        render: (datos: any) => (
          <Row className="width-100">
            <Col span={24}>{datos.descripcion}</Col>
          </Row>
        ),
      },
      {
        title: (
          <Row className="width-100">
            <Col span={24} className="justify-content-center">
              Subsanar
            </Col>
          </Row>
        ),
        width: 100,
        render: (datos: any, record: any, index: number) => {
          return (
            <>
              <Row className="width-100">
                <Col span={24} className="justify-content-center">
                  <Radio
                    name="checksubsanable"
                    value={datos.checksubsanable}
                    checked={datos.checksubsanable}
                    onChange={(e) =>
                      handlechangecheck(e, datos, index, juradoPostulacion.data)
                    }
                  />
                </Col>
              </Row>
            </>
          );
        },
      },
      {
        title: (
          <Row className="width-100">
            <Col span={24} className="justify-content-center">
              Aceptado
            </Col>
          </Row>
        ),
        width: 100,
        render: (datos: any, record: any, index: number) => {
          return (
            <>
              <Row className="width-100">
                <Col span={24} className="justify-content-center">
                  <Radio
                    name="checkaceptar"
                    checked={datos.checkaceptar}
                    value={datos.checkaceptar}
                    onChange={(e) =>
                      handlechangecheck(e, datos, index, juradoPostulacion.data)
                    }
                  />
                </Col>
              </Row>
            </>
          );
        },
      },
      {
        title: (
          <Row className="width-100">
            <Col span={24} className="justify-content-center">
              Rechazado
            </Col>
          </Row>
        ),
        width: 100,
        render: (datos: any, record: any, index: number) => {
          return (
            <>
              <Row className="width-100">
                <Col span={24} className="justify-content-center">
                  <Radio
                    name="checkrechazado"
                    checked={datos.checkcancelar}
                    value={datos.checkcancelar}
                    onChange={(e) =>
                      handlechangecheck(e, datos, index, juradoPostulacion.data)
                    }
                  />
                </Col>
              </Row>
            </>
          );
        },
      },
      {
        title: (
          <>
            <Row className="width-100">
              <Col span={24} className="justify-content-center">
                Acciones
              </Col>
            </Row>
            <Row className="width-100">
              <Col span={12} className="justify-content-center">
                Ver
              </Col>
              <Col span={12} className="justify-content-center">
                Descargar
              </Col>
            </Row>
          </>
        ),
        width: 120,
        render: (datos: any, record: any, index: number) => {
          return (
            <>
              <Row className="width-100">
                <Col span={12} className="justify-content-center">
                  {
                    datos && datos.url_participante !== null && datos.url_participante !== "" &&
                    <EyeOutlined
                      onClick={() => {
                        modalAnexo(datos.url_participante)
                      }}
                    />
                  }
                  {
                    !(datos && datos.url_participante !== null && datos.url_participante !== "") &&
                    <WarningOutlined />
                  }
                </Col>
                <Col span={12} className="justify-content-center">
                  {
                    datos && datos.url_participante !== null && datos.url_participante !== "" &&

                    <DownloadOutlined
                      onClick={() => DownloadFile(datos.url_participante)}
                    />
                  }
                  {
                    !(datos && datos.url_participante !== null && datos.url_participante !== "") &&
                    <WarningOutlined />
                  }
                </Col>
              </Row>
            </>
          );
        },
      },
    ];

    return (
        <Row gutter={[24, 24]} style={{ padding: '20px' }}>
            <Col span={24}>
                <div className="font-size-12px font-family-Montserrat-SemiBold">Descripción del perfil</div>
                <Divider style={{margin: '2px'}} />
                <p className="font-family-Work-Sans font-size-12px font-color-535353" >{jurado.perfil}</p>
            </Col>
            <Col span={24}>
                <div className="font-size-12px font-family-Montserrat-SemiBold">Área principal de conocimiento</div>
                <Divider style={{margin: '2px'}} />
                <p className="font-family-Work-Sans font-size-12px font-color-535353" >{jurado.areas_conocimientos[0].area_principal}</p>
            </Col>
            <Col span={24} >
                <div className="font-size-12px font-family-Montserrat-SemiBold">Categorías de conocimiento</div>
                <Divider style={{margin: '2px'}} />
                <ul className="font-color-1FAEEF" style={{paddingLeft: '14px'}}>
                    {jurado.areas_conocimientos[0].areas_conocimientos.map((x: any) =>
                        <li className="font-family-Work-Sans font-size-12px font-color-1FAEEF " key={x.id}>
                            <span className="font-color-535353">{x.nombre}</span>
                        </li>
                    )}
                </ul>
            </Col>
            <Col span={24} >
                <div className="font-size-12px font-family-Montserrat-SemiBold">Documento, RUT y Declaración de residencia</div>
                <Divider style={{margin: '2px'}} />
                <p className="font-family-Work-Sans font-size-12px font-color-535353" >{jurado.path_documento} <a className="button-azul-ghost" onClick={() => modalAnexo(jurado.path_documento)}><EyeOutlined /></a></p>
            </Col>
            {openModal &&
                <ModalVisualizarDocumentos
                    visualizar={openModal}
                    setVisualizar={setOpenModal}
                    state={{ documento }}
                />
            }
            <Col span={24} >
              <div
                className="col-12 font-family-Montserrat-Regular font-size-13px"
                style={{ paddingTop: "16px", paddingBottom: "1%" }}
              >
                <label className="font-family-Montserrat-SemiBold">
                  Documentos administrativos
                </label>
                <Table
                  style={{ borderTop: "1px solid #C4C4C4" }}
                  pagination={false}
                  columns={user.role_id != 3 ? columnasDocumentacionadministrativaModal : columnasDocumentacionadministrativaModalUser}
                  locale={{
                    emptyText: (
                      <Empty
                        description="No se han diligenciados datos para está sección"
                        style={{ padding: "50px" }}
                      />
                    ),
                  }}
                  dataSource={juradoPostulacion.data.documentos_administrativos == '{}' ? '' : juradoPostulacion.data.documentos_administrativos}
                />
              </div>
            </Col>
            {
            user.role_id != 3 ?
              <Col
                span={24}
                className="font-family-Montserrat-Regular font-size-13px"
                style={{ paddingTop: "16px", paddingBottom: "1%" }}
              >
                <Form
                  name="basic"
                  layout="vertical"
                  initialValues={{ remember: true }}
                  autoComplete="off"
                >
                  <Input.TextArea
                    value={observaciones}
                    rows={10}
                    maxLength={2000}
                    required
                    onBlur={handleObservacionesBlur}
                    onChange={(e) => setObservaciones(e.target.value)}
                    placeholder="Ingresa las observaciones"
                    />
                </Form>
              </Col>
              :
              <span></span>
            }
        </Row>
    )
}
