/* eslint-disable jsx-a11y/alt-text */
import React, { useEffect, useState, useRef } from "react";
// import { Link } from "react-router-dom";
// import TermConditionModal from "../../../Popupmodel/TermConditionModal";
// import ApiEndPoint from "../../../../utils/apiEndPoints";
// import { apiCall, errorToast } from "../../../../utils/httpClient";
import {
  Layout,
  Row,
  Col,
  List,
  Typography,
  Table,
  Tag,
  Space,
  Form,
  Checkbox,
  Button,
  Input,
  Image,
  Select,
} from "antd";
import { Container, Grid } from "semantic-ui-react";
import { spawn } from "child_process";
import { Tab } from "semantic-ui-react";
import "./styleCss.scss";
import { JuradosService } from "../../../api/Jurados/api-jurados";
import { ParticipantesService } from "../../../api/Participantes/api-participantes";
import { openNotification } from "../../../utils/Notifactions";
import DocumentosService from "../../../api/Documentos/api-documentos";
import apiRolesPermisos from "../../../api/Roles/api-roles-permisos";
import apiNotificaciones from "../../../api/Notificaciones/api-notificaciones";
import { useNavigate } from "react-router-dom";
import { TipoIdentificacionUMEOptions } from "../../../utils/dataSelectOptions";
import getStorageUser from "../../../middlewares/GetStorageUser"
// import Loader from "../../../../components/loader";
// import { CheckCircleFilled } from "@ant-design/icons";
// import checkboxSel from "../../../../assets/circle.png";
// import checkboxEm from "../../../../assets/circleselect.png";
// import HeaderMenu from "../../../../components/Header";
// import Sidebar from "../../../../components/NavBar";
// import { FooterMenu } from "../../../../Components/Footer";
// import { Footer } from "../../../Components/Footer";
// @ts-ignore

// Instance JuradosService
const juriesServices = new JuradosService();
const participantsServices = new ParticipantesService();

export default function EvaluacionProyectos(props: any) {
  const [viewEduOpen, setViewEduOpen] = useState<any>(false);
  const [isLoading, setIsLoading] = useState<any>(false);
  const [user, setUser] = useState<any>({});

  const navigate = useNavigate();

  const { Paragraph } = Typography;
  // @ts-ignore
  const { item } = List;
  const { Header, Content } = Layout;
  const [sidebarShow, setSidebarShow] = useState<any>(false);
  const [matchScreen, setMatchScreen] = useState<any>("");
  const [matchScreenSize, setMatchScreenSize] = useState<any>(1200);

  const getUser = async () => {
    try {
      const user = getStorageUser()
      setUser(user);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (user.documento) {
      setDocNumber(user.documento);
      getJury();
    }
  }, [user]);

  useEffect(() => {
    getUser();

    var mobileQuery1024 = window.matchMedia("(max-width: 1024px)");
    var mobileQuery991 = window.matchMedia("(max-width: 991px)");
    var mobileQuery = window.matchMedia("(max-width: 768px)");

    if (
      mobileQuery1024.matches == true &&
      mobileQuery1024.media == "(max-width: 1024px)"
    ) {
      setMatchScreenSize(1024);
    }
    if (
      mobileQuery991.matches == true &&
      mobileQuery991.media == "(max-width: 991px)"
    ) {
      setMatchScreenSize(991);
    }
    if (
      mobileQuery.matches == true &&
      mobileQuery.media == "(max-width: 768px)"
    ) {
      setMatchScreenSize(768);
    }
    if (
      mobileQuery1024.matches == false &&
      mobileQuery991.matches == false &&
      mobileQuery.matches == false
    ) {
      setMatchScreenSize(1200);
    }

    var mobileQuery = window.matchMedia("(max-width: 768px)");
    mediaQueryCheck(mobileQuery);
    mobileQuery.addEventListener("change", mediaQueryCheck);
    return () => {
      mobileQuery.removeEventListener("change", mediaQueryCheck);
    };
  }, [matchScreen]);
  function mediaQueryCheck(inputQuery: any) {
    if (inputQuery.matches) {
      setMatchScreen(true);
    } else {
      setMatchScreen(false);
    }
  }

  //===========================================================
  //                      SAVE SIGNATURE
  //===========================================================

  const [docNumber, setDocNumber] = useState<any>("");
  const [juryName, setJuryName] = useState<any>("");
  const [checked, setChecked] = useState<any>(false);
  const [fileName, setFileName] = useState<any>("");
  const [file, setFile] = useState<any>();
  const [preview, setPreview] = useState<any>();
  const fileInputRef = useRef<any>();

  const getJury = async () => {
    if (docNumber === "" && !user.documento) {
      return openNotification({
        titulo: "Atención",
        descripcion: "Ingrese el número de documento",
        placement: "bottomRight",
      });
    }

    const jury = await juriesServices.getJuryByDocNumber(docNumber);

    // if (!jury || jury[0].status !== 'Aceptó') {
    //   setDocNumber('')
    //   setJuryName('')
    //   return openNotification({
    //     titulo: "Error",
    //     descripcion: "No se encontró el jurado",
    //     placement: "bottomRight",
    //   });
    // }

    if (jury) {
      const name = `${jury[0].primer_nombre} ${jury[0].primer_apellido}`;
      setJuryName(name);
      setChecked(true);
    }
  };

  const selectFile = (e: any) => {
    const { type } = e.target.files[0];

    if (type !== "image/png" && type !== "image/jpeg") {
      return openNotification({
        titulo: "Error",
        descripcion: "Solo se permiten archivos en formato .png y .jpg",
        placement: "bottomRight",
      });
    }

    const { name } = e.target.files[0];
    setFileName(name);

    const formData = new FormData();
    formData.append("archivo", e.target.files[0]);

    setFile(formData);
    setPreview(URL.createObjectURL(e.target.files[0]));
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    if (docNumber === "" || !file) {
      return openNotification({
        titulo: "Atención",
        descripcion: "Complete todos los campos",
        placement: "bottomRight",
      });
    }

    if (!checked) {
      return openNotification({
        titulo: "Atención",
        descripcion: "Jurado no validado",
        placement: "bottomRight",
      });
    }

    try {
      await DocumentosService.guardarArchivo(file);
      const response = await juriesServices.saveSignature(docNumber, fileName);
      let payloadNotificacion = {
        nombre_jurado: juryName,
        tipo_notificacion: "Firma",
        remitente: user.documento,
      };

      await apiNotificaciones.enviarNotificacionAdministrador(
        payloadNotificacion
      );

      if (response) {
        setFile(null);
        setFileName("");
        setDocNumber("");
        setChecked(false);
        setJuryName("");

        return openNotification({
          titulo: "Hecho",
          descripcion: "La firma se guardó correctamente",
          placement: "bottomRight",
        });

        // return navigate("/usuario/MenuJurado");
      }
    } catch (err) {
      console.log(err);
      throw new Error(
        "An unhandled exception has ocrrurred at handleSubmit method"
      );
    }
  };

  //===========================================================
  //                     END SAVE SIGNATURE
  //===========================================================

  /*  const color =['orange']
    const panes = [
      {
          menuItem: "Evaluacion Proyectos",
          key: "1",
          pane: (
              <Tab.Pane key="1" attached={false} style={{ border: "none", backgroundColor: '#f0f2f5', padding: '0' }} className="tab-pane-hoja-vida">
                  <a className="menu-txt active" style={{fontSize:'25px', color: 'orange'}}>Evaluacion Proyectos</a>
              </Tab.Pane>
          ),
      },
      {
          menuItem: "Hoja de vida jurado",
          key: "2",
          pane: (
              <Tab.Pane key="2" attached={false} style={{ border: "none", backgroundColor: '#f0f2f5', padding: '0' }} className="tab-pane-hoja-vida">
                  {" "}
                  <a className="menu-txt">Hoja de vida Jurado</a>
              </Tab.Pane>
          ),
      }]
   */
  return (
    // @ts-ignore
    <div>
      {/* {isLoading && <Loader />} */}

      <Content className="main--formal-box">
        <Content className="">
          <Content className="">
            <Row className="row d-flex justify-content-center">
              <Col className="col-12">
                <Content className="stts--lf-form-head">
                  <Content className="heading--title"></Content>
                </Content>

                <Content className="mb-2 mt-2">
                  <Content className="eval_pro_containt_area evelpro_card">
                    <Typography>
                      <Paragraph>
                        <Content className="evalpro_containt_head_text">
                          <p>
                            <br />
                            Lea y acepte la designación como jurado de la
                            convocatoria de fomento y estímulos.{" "}
                          </p>
                        </Content>
                        <hr />
                        <Content className="evalpro_containt_text">
                          <h4 className="title-text">
                            Aceptación de designación como jurado de la
                            convocatoria de fomento y estímulos
                          </h4>
                          <p className="containt-text">
                            Mediante esta comunicación dejo constancia expresa
                            que acepto la designación como jurado de la
                            Convocatoria de Fomento y Estímulos para el Arte y
                            la Cultura de Medellín, y en consecuencia manifiesto
                            que conozco las condiciones generales de
                            participación y mis obligaciones como jurado.
                          </p>

                          <h5 className="evalpro_list_Heading">
                            Además me comprometo a:{" "}
                          </h5>

                          <ol
                            className="evalpro_listting"
                            style={{ marginLeft: "50px" }}
                          >
                            <li>
                              <p>
                                Leer detenidamente los lineamientos generales y
                                específicos de participación de la Convocatoria
                                de Fomento y Estímulos, estos serán
                                suministrados por la Secretaría de Cultura
                                Ciudadana.{" "}
                              </p>
                            </li>

                            <li>
                              <p>
                                Declararme impedido para evaluar proyectos de
                                familiares o amigos. En caso de que más de la
                                mitad de jurados se declaren impedidos, la
                                Secretaría de Cultura Ciudadana designará
                                mediante acto administrativo jurados ad hoc para
                                evaluar las propuestas a las que haya lugar.{" "}
                              </p>
                            </li>

                            <li>
                              <p>
                                Analizar, evaluar y valorar técnicamente cada
                                una de las propuestas asignadas, con base en los
                                criterios establecidos para cada convocatoria y
                                modalidad, previo al proceso de deliberación
                                conjunta con los otros jurados.{" "}
                              </p>
                            </li>

                            <li>
                              <p>
                                Diligenciar y firmar por cada propuesta asignada
                                el formato de planilla de evaluación de acuerdo
                                a las especificaciones de la Secretaría de
                                Cultura Ciudadana.{" "}
                              </p>
                            </li>

                            <li>
                              <p>
                                Entregar los formatos de evaluación finalizados
                                el día de la deliberación conjunta con los otros
                                jurados. Estos deberán estar bien diligenciados
                                en su totalidad y bajo aprobación de la
                                consultoría.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                Participar en la deliberación conjunta con los
                                otros jurados en la fecha y hora indicada por la
                                Secretaría de Cultura Ciudadana.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                Observar total imparcialidad, objetividad y
                                actuar con plena autonomía.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                {" "}
                                Abstenerme de hacer uso de la información a que
                                se accede para cualquier objetivo diferente de
                                la evaluación, respetando siempre los derechos
                                de autor del participante.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                {" "}
                                Sustentar y firmar el acta de veredicto de
                                ganadores de las convocatorias que evalúe.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                Retornar a la Secretaría de Cultura Ciudadana
                                todo el material evaluado para ser devuelto a
                                los participantes. (En caso de que se envíe
                                material físico).{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                Entregar los documentos que les sean requeridos
                                para el reconocimiento y remuneración del
                                servicio en los tiempos establecidos.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                Informar en los tres primeros días posteriores a
                                la recepción de los documentos si algún archivo
                                no abre adecuadamente o no permite su
                                visualización.{" "}
                              </p>
                            </li>
                            <li>
                              <p>
                                Declaro que no tengo procesos en curso por la
                                comisión de delitos sexuales cometidos contra
                                menores de 18 años, de conformidad con lo
                                establecido en la Ley 1918 de 2018.{" "}
                              </p>
                            </li>
                          </ol>

                          <Content style={{ padding: "0.5rem 3rem" }}>
                            <p className="evalpro--btm-text-data">
                              Firmo en constancia de aceptar lo anteriormente
                              estipulado; de igual forma certifico que no hago
                              parte de ningún proyecto presentado a la
                              Convocatoria de Fomento y Estímulos para el Arte y
                              la Cultura de Medellín en la presente etapa y
                              línea, y que actualmente no soy servidor público
                              de ninguna entidad estatal de Colombia.{" "}
                            </p>

                            <h5 className="eval__frm_text">
                              A continuación adjunte la imagen de su firma en
                              formato png, ingrese su Nombre completo y su
                              número de documento.
                            </h5>

                            <Content className="evalpro--form">
                              <Form>
                                <Content>
                                  <label
                                    className="asgevl_form_lable"
                                    style={{ marginTop: "15px" }}
                                  >
                                    Firma
                                  </label>
                                  <Form.Item
                                    className="no-margin"
                                    name="path_anexo"
                                    style={{
                                      display: "flex",
                                      alignItems: "end",
                                    }}
                                    rules={[{ required: true, message: "" }]}
                                  >
                                    <Input.Group
                                      compact
                                      style={{
                                        display: "flex",
                                        alignItems: "end",
                                      }}
                                    >
                                      <img
                                        src={preview}
                                        style={{
                                          height: "350px",
                                          width: "90%",
                                          borderTop: "none",
                                        }}
                                      />
                                      <Button
                                        className="no-margin buttonblanco-radius-input"
                                        onClick={() =>
                                          fileInputRef.current.click()
                                        }
                                      >
                                        ADJUNTAR
                                      </Button>
                                      <input
                                        ref={fileInputRef}
                                        type="file"
                                        hidden
                                        onChange={(e: any) => {
                                          selectFile(e);
                                          e.target.value = "";
                                        }}
                                      />
                                    </Input.Group>
                                  </Form.Item>
                                </Content>
                                <Content
                                  className="mt-1"
                                  style={{ marginTop: "15px" }}
                                >
                                  <label className="asgevl_form_lable">
                                    Nombre
                                  </label>
                                  <Input
                                    style={{
                                      height: "40px",
                                      borderRadius: "6px",
                                    }}
                                    readOnly={true}
                                    value={juryName}
                                  />
                                </Content>

                                <Content className="mt-1">
                                  <Row style={{ marginTop: "15px" }}>
                                    <Col span={18} style={{ padding: "3px" }}>
                                      <label className="asgevl_form_lable">
                                        Tipo de documento*
                                      </label>
                                    </Col>
                                  </Row>
                                  <Row>
                                    <Col
                                      span={matchScreenSize > 768 ? 6 : 8}
                                      style={{ padding: "3px" }}
                                    >
                                      {/*  <label className='asgevl_form_lable'>Tipo de documento</label> */}
                                      <Select
                                        defaultValue="1-Cédula de Ciudadanía"
                                        style={{
                                          width: "100%",
                                          height: "40px",
                                        }}
                                        className="evalpro_select_cc evalpro_cc_sel"
                                      >
                                        {TipoIdentificacionUMEOptions?.map(
                                          ({ key, value, text }) => (
                                            <Select.Option
                                              key={key}
                                              value={value}
                                            >
                                              {text}
                                            </Select.Option>
                                          )
                                        )}
                                      </Select>
                                    </Col>
                                    <Col
                                      span={matchScreenSize > 768 ? 18 : 16}
                                      // style={{ padding: "3px" }}
                                    >
                                      {/* <label
                                          style={{ marginTop: "1.5rem" }}
                                        ></label> */}
                                      <Input
                                        placeholder="No."
                                        style={{
                                          // height: "40px",
                                          borderRadius: "6px",
                                        }}
                                        onChange={(e) =>
                                          setDocNumber(e.target.value)
                                        }
                                        value={docNumber}
                                      />
                                    </Col>
                                  </Row>
                                </Content>
                              </Form>
                            </Content>
                          </Content>
                        </Content>

                        <Content>
                          <Row className="row mt-2">
                            <Col
                              className="col-12 form--btm-btn-box"
                              style={{
                                marginRight: "0.5rem",
                                marginTop: "15px",
                              }}
                            >
                              <Button
                                onClick={handleSubmit}
                                className="form_bg_btn"
                                type="primary"
                              >
                                ENVIAR Y CONTINUAR
                              </Button>
                              <Button
                                onClick={getJury}
                                className="form_bg_btn"
                                type="primary"
                                style={{ marginRight: "20px" }}
                              >
                                CONSULTAR
                              </Button>
                            </Col>
                          </Row>
                        </Content>
                      </Paragraph>
                    </Typography>
                  </Content>
                </Content>
              </Col>
            </Row>
          </Content>
        </Content>
      </Content>
    </div>
  );
}
