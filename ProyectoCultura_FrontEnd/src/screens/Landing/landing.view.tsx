import React,{ useEffect, useContext, useState } from "react";
// Components
import { Header } from "../../components/Landing/Header/haeder.view";
import { BreadCrumb } from "../../components/Landing/Breadcrumb/breadcrumb.view";
import { Cards } from "./components/Cards/cards";
import {
  SearchOutlined,
  EyeOutlined
} from "@ant-design/icons";
import { Footer } from "../../components/Landing/Footer";
import { Buttonloadmore } from "../../components/Landing/Buttonloadmore";
import { Banner } from "./components/Banner/Banner";
import { useNavigate } from "react-router-dom";
import getStorageUser from "../../middlewares/GetStorageUser"
import { Form, Select, Input, Button, Collapse, Table, Empty, Popover } from "antd";
import { ReactComponent as FlechaSelect } from "../../assets/flecha_select.svg";
import { QuienParticipaOptions, tipoConvocatoria } from "../../utils/dataSelectOptions";
import { EntidadOptions, tipoEntidad } from "../../utils/dataSelectOptions";
import { TemplateContext } from "../../utils/template_context";
import apiMaestras from "../../api/Maestras/api-maestras";

// Hook
import { useLanding } from "../../hooks/useLanding";
// style
import "./landing.style.scss";
import { color } from "html2canvas/dist/types/css/types/color";

const routes = [
  { icon: <></>, nombre: "Alcaldía de Medellín" },
  { icon: <></>, nombre: "Secretaría de Cultura Ciudadana" },
  { icon: <></>, nombre: "Convocatoria de Fomento y Estímulos para el Arte y la Cultura" },
];
const coloresEstado = {
  Abierta: "#21BA45",
  "En proceso": "#EFC236",
  Cerrada: "#9F0505",
};
const { Panel } = Collapse;

export const Landing = () => {
  // state component
  const {
    principalState,
    getConvocatorias,
    getSiguientesConvocatorias,
    visibleButton,
    setPrincipalState,
    buscarconvocatorias,
    limipiarfiltros
  } = useLanding();

  const navigate = useNavigate();

  React.useEffect(() => {
    getLineasConvocatorias();
  }, []);

  const context = useContext(TemplateContext);
  const [LineasConvocatorias, setLineasConvocatorias] = React.useState([]);
  const [mostrarTabla, setMostrarTabla] = useState(true);

  const toggleVista = () => {
    setMostrarTabla(!mostrarTabla);
  };

  const getLineasConvocatorias = async () => {
    const data = await apiMaestras.obtenerLineaConvocatoria();
    setLineasConvocatorias(data);
  }

  const getFilterLineaConvocatoria = (idLineaConvocatoria) => {
    const valueFilter = LineasConvocatorias.filter((x) => x.id === idLineaConvocatoria);
    if (valueFilter[0] !== undefined && valueFilter[0].nombre !== undefined) return valueFilter[0].nombre;
    else return "Banco de Jurados";
  }

  const fields = [
    { name: "perfil_participante", value: principalState.buscarconvocatorias.perfil_participante },
    { name: "area", value: principalState.buscarconvocatorias.area },
    { name: "entidad", value: principalState.buscarconvocatorias.entidad },
    { name: "linea_convocatoria", value: principalState.buscarconvocatorias.linea_convocatoria },
    { name: "categoria_linea_convocatoria", value: principalState.buscarconvocatorias.categoria_linea_convocatoria },
    { name: "buscar_palabra_clave", value: principalState.buscarconvocatorias.buscar_palabra_clave },
    { name: "tipo_convocatoria", value: principalState.buscarconvocatorias.tipo_convocatoria },
    { name: "anio", value: principalState.buscarconvocatorias.anio },
 ];

  const existToken = async () => {
    try {
      if (localStorage.user) {
        const user = getStorageUser()
        if (user.role_id < 3) {
          navigate("/administrador");
        } else {
          navigate("/usuario");
        }
      }
    } catch (error) {
      console.log(error);
    }
  };

  const datosTabla = principalState.convocatoriasslice
    .sort((a: any, b: any) => b.idconvocatorias - a.idconvocatorias)
    .map((data: any) => ({
      // Mapear aquí los datos que quieres mostrar en la tabla
      idconvocatorias: data.idconvocatorias,
      nombre_convocatoria: data.nombre_convocatoria,
      fechas: data.fechas,
      estado: data.estado,
      entidad: data.entidad,
      linea_convocatoria: data.linea_convocatoria,
      tipo_participante: data.tipo_participante,
      area: data.area
    }));

  const columns = [
    {
      title: "Nombre convocatoria",
      width: 300,
      dataIndex: "nombre_convocatoria",
      key: "nombre_convocatoria",
      render: (datos) => {
        return (
          <span style={{whiteSpace: "pre-line"}}>
            {datos}
          </span>
        );
      },
    },
    {
      title: "Línea convocatoria",
      width: 450,
      render: (datos) => {
        return (
          <span style={{ fontFamily: "Montserrat-Regular", whiteSpace: "pre-line" , fontWeight: "bold"}}>
            {getFilterLineaConvocatoria(datos?.linea_convocatoria) !== undefined ? `${getFilterLineaConvocatoria(datos?.linea_convocatoria)}` : ""}
          </span>
        );
      },
    },
    {
      title: "Fecha apertura",
      width: 120,
      render: (datos) => {
        let fecha = datos.fechas;
        if (Array.isArray(datos.fechas)) {
          let fechaapertura = datos.fechas.filter(
            (data) => data.clave === "Apertura"
          );
          if (fechaapertura.length > 0) {
            fecha = fechaapertura[0].valormin.substring(0, 10);
          }
        }
        return <span className="font-family-Montserrat-Regular">{fecha}</span>;
      },
    },
    {
      title: "Fecha cierre",
      width: 100,
      render: (datos) => {
        let fecha = datos.fechas;
        if (Array.isArray(datos.fechas)) {
          let fechacierre = datos.fechas.filter(
            (data) => data.clave === "Cierre"
          );
          if (fechacierre.length > 0) {
            fecha = fechacierre[0].valormin.substring(0, 10);
          }
        }
        return <span className="font-family-Montserrat-Regular">{fecha}</span>;
      },
    },
    {
      title: "Tipo participante",
      width: 100,
      render: (datos) => {
        if (Array.isArray(datos.tipo_participante)) {
          var tipo_participante = ""
          datos.tipo_participante.forEach((tipo) => {
            tipo_participante += tipo.text + " - ";
          });
        }
        return <span className="font-family-Montserrat-Regular">{tipo_participante}</span>;
      }
    },
    {
      title: "Estado",
      width: 100,
      dataIndex: "estado",
      key: "estado",
      render: (datos) => (
        <span style={{ color: coloresEstado[datos], marginLeft: "0" }}>
          {datos}
        </span>
      ),
    },
    {
      title: "Entidad",
      width: 100,
      dataIndex: "entidad",
      key: "entidad",
    },
    {
      title: "Áreas",
      width: 200,
      render: (datos) => {
        if (Array.isArray(datos.area)) {
          let area = "";
          datos.area.forEach((tipo, index) => {
            area += tipo.text;
            if (index < datos.area.length - 1) {
              area += ", ";
            } else {
              area += ".";
            }
          });
          return <span className="font-family-Montserrat-Regular" style={{ whiteSpace: "pre-line" }}>{area}</span>;
        }
        return null;
      }
    }
  ];

  const handleRowClick = (record: any) => {
    window["scrollTo"]({ top: 0, behavior: "smooth" });
    navigate(`/verconvocatoria/${record.idconvocatorias}`);
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      existToken();
    }
    return () => {
      mounted = true;
    };
  }, []);
  // component mounted
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      getConvocatorias();
    }
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div>
      <Header />
      <BreadCrumb routes={routes} />
      <Banner />

      <div className="container-fluid2 pt-5">
        <div className="container-titles-landing-prinicipal">
          <div className="row">
            <div className="col-10 col-md-8">
              <span className="container-title-left-landing font-family-Montserrat-Regular font-size-24px font-color-FF8900">
                Últimas{" "}
                <span className="font-family-Montserrat-Bold">
                  convocatorias
                </span>
              </span>
            </div>
          </div>
          <hr />
          <div className="row" style={{ marginTop: "2%" }}>
              <div className="col-12 font-size-14px font-family-Montserrat-Regular">
                Usa uno de los filtros para encontrar lo que buscas
              </div>
          </div>
          <Form
              name="basic"
              className="bg-light p-2"
              size="large"
              layout="vertical"
              fields={fields}
              onFieldsChange={async (_: any, fields: any) => {
                let infoupdate: any = { ...principalState.buscarconvocatorias };
                infoupdate[_[0].name[0]] = _[0].value;
                return setPrincipalState({ ...principalState, buscarconvocatorias: infoupdate });
              }}
          >
              <div className="row g-3 gb-0 mt-3">
                <div className="col-12 col-md-6 col-lg-6 mb-0 mt-0">
                    <Form.Item label="Nombre convocatoria" name="buscar_palabra_clave">
                      <Input style={{ width: "100%" }} placeholder="Nombre convocatoria" />
                    </Form.Item>
                </div>
                <div className="col-12 col-md-6 col-lg-6 mb-0 mt-0">
                    <Form.Item label="Línea convocatoria" name="linea_convocatoria">
                      <Select
                          showSearch
                          optionFilterProp="children"
                          suffixIcon={<FlechaSelect />}
                          size="large"
                          style={{ width: "100%" }}
                          placeholder="Seleccionar..."
                      >
                          {principalState.linea_estrategicas.map(({ id, nombre }: any) => (
                            <Select.Option key={id} value={id}>{nombre}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div>
                <div className="col-5 col-md-5 col-lg-5 mb-0 mt-0">
                    <Form.Item label="Entidad" name="entidad">
                      <Select allowClear placeholder="Seleccionar...">
                          {EntidadOptions.map(({ value, text }, i) => (
                            <Select.Option key={i} value={value}>{value} - {text}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div>
                <div className="col-6 col-md-4 col-lg-2 mb-0 mt-0">
                    <Form.Item label="Perfil" name="perfil_participante">
                      <Select allowClear placeholder="Seleccionar...">
                          {QuienParticipaOptions.map(({ value, text }, i) => (
                            <Select.Option key={i} value={value}>{text}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div>
                <div className="col-6 col-md-4 col-lg-2 mb-0 mt-0">
                    <Form.Item label="Área" name="area">
                      <Select dropdownMatchSelectWidth={false} allowClear placeholder="Seleccionar...">
                          {principalState.area.map(({ nombre }: any, i) => (
                            <Select.Option key={i} value={nombre}>{nombre}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div>
                {/*<div className="col-6 col-md-4 col-lg-2 mb-0 mt-0">
                    <Form.Item label="Categoría" name="categoria_linea_convocatoria">
                      <Select dropdownMatchSelectWidth={false} disabled={principalState.categoria_linea_convocatorias.length < 1} allowClear placeholder="Seleccionar...">
                          {principalState.categoria_linea_convocatorias.map(({ id, nombre }) => (
                            <Select.Option key={id} value={id}>{nombre}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div>*/}
                {/*<div className="col-6 col-md-4 col-lg-2 mb-0 mt-0">
                    <Form.Item label="Tipo convocatoria" name="tipo_convocatoria">
                      <Select dropdownMatchSelectWidth={false} allowClear placeholder="Seleccionar...">
                          {tipoConvocatoria.map(({ value, text }: any, i) => (
                            <Select.Option key={i} value={value}>{text}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div>
                */}
                {/* <div className="col-6 col-md-4 col-lg-2 mb-0 mt-0">
                    <Form.Item label="Año" name="anio">
                      <Select dropdownMatchSelectWidth={false} allowClear placeholder="Seleccionar...">
                          {principalState.anios.map((year: any, i) => (
                            <Select.Option key={i} value={year}>{year}</Select.Option>
                          ))}
                      </Select>
                    </Form.Item>
                </div> */}
                <div className="col-12 mt-0 justify-content-flex-end">
                    <Button className="button-azul-ghost" style={{ marginTop: '20px' }} onClick={limipiarfiltros}>
                      Limpiar filtros
                    </Button>
                    <Button className="button-azul-radius" onClick={buscarconvocatorias}>
                      Buscar
                    </Button>
                </div>
              </div>
          </Form>
        </div>
      </div>

      <div className="container-fluid2">
        <div className="row g-3">
          <div className="col-12">
            {/* Botón para cambiar entre tabla y tarjetas */}
            <Button onClick={toggleVista}>
              {mostrarTabla ? 'Mostrar en tarjetas' : 'Mostrar en tabla'}
            </Button>
          </div>
        </div>
      </div>
      {mostrarTabla ? (
        <div className="container-fluid2">
          <div className="row g-3">
            <div className="col-12">
              <Table
                style={{ borderTop: "1px solid #C4C4C4", fontSize: '16px' }}
                locale={{ emptyText: <Empty description="No hay información para mostrar" style={{ padding: "50px" }} /> }}
                pagination={false}
                columns={columns}
                dataSource={datosTabla}
                size="middle"
                bordered={false}
                onRow={(record) => {
                  return {
                    onClick: () => handleRowClick(record),
                    style: {
                      cursor: 'pointer',
                    },
                  }
                }}
              />
            </div>
          </div>
        </div>
        ) :
        <div className="container-fluid2">
          <div className="row g-3">
            {principalState.convocatoriasslice.sort((a: any, b: any) => b.idconvocatorias - a.idconvocatorias).map((data: any, index: number) => (
              <div key={`contenedor_${index}`} className="col-12 col-md-4">
                <Cards key={index} convocatorias={data} />
              </div>
            ))}
          </div>
        </div>
      }

      {visibleButton &&
        <Buttonloadmore doFunction={() => getSiguientesConvocatorias()}/>
      }
      <div className="container-fluid2">
        <div>
          <div className="row">
            <div className="col-10 col-md-8">
              <span className="container-title-left-landing font-family-Montserrat-Regular font-size-24px" style={{color:'#4443cf'}}>
                Conoce cómo inscribirte{" "}
                <span className="font-family-Montserrat-Bold">
                y quiénes lo han logrado
                </span>
              </span>
            </div>
          </div>
          <hr />
          <div className="row">
            <div className="col-12 col-md-6 col-sm-6">
              <br />
              <div className="font-size-16px font-family-Montserrat-Bold text-center font-color-FF8900">
                Tutorial de cómo gestionar y recuperar la clave:
              </div>
              <br />
              <iframe src="https://www.youtube.com/embed/Lo5VZP6jYnA?si=wP0B9Mt6YoYCOD0c"
                title="YouTube video player"
                style={{width: '100%', height:'400px'}}
                >
              </iframe>
            </div>
            <div className="col-12 col-md-6 col-sm-6">
              <br />
              <div className="font-size-16px font-family-Montserrat-Bold text-center font-color-FF8900">
                Tutorial de cómo inscribir un proyecto:
              </div>
              <br />
              <iframe src="https://www.youtube.com/embed/MfTlS1KKUKE?si=kPvxE4Ca3uYB-Oqp"
                title="YouTube video player"
                style={{width: '100%', height:'400px'}}
                >
              </iframe>
            </div>
          </div>
          <br />
          <br />
          <div className="row">
            <div className="col-10 col-md-8">
              <span className="container-title-left-landing font-family-Montserrat-Regular font-size-24px" style={{color:'#4443cf'}}>
                ABECÉ Convocatorias de{" "}
                <span className="font-family-Montserrat-Bold">
                Fomento y Estímulos para el Arte y la Cultura
                </span>
              </span>
            </div>
          </div>
          <hr />
          <div className="row">
            <Collapse accordion>
              <Panel header="¿Qué es el programa de Convocatorias de Fomento y Estímulos el Arte y la Cultura?" key="1">
                <p>El programa de Convocatorias de Fomento y Estímulos para el Arte y la Cultura tiene como objetivo propiciar oportunidades que promuevan el desarrollo de las prácticas artísticas, culturales y del patrimonio a través de la participación ciudadana, que permitan el desarrollo de iniciativas, acceso y disfrute de la cultura a los diferentes actores del sector cultural y artístico, democratizando el acceso a los recursos públicos de manera equitativa y transparente. Dentro de las estrategias principales para lograrlo se encuentran las Convocatorias de Fomento y Estímulos para el arte y la Cultura, en este sentido, el acercamiento a los públicos en el Programa se desarrolla en torno a las etapas de las convocatorias.</p>
              </Panel>
              <Panel header="¿Cómo puedo acceder a las Convocatorias de Fomento y Estímulos para el Arte y la Cultura?" key="2">
                <p>Participar de las Convocatorias de Estímulos es fácil, primero debe ingresar a la página web <a href="http://www.medellin.gov.co/estimuloscultura/login" target="_blank">www.medellin.gov.co/estimuloscultura/login</a> y revisar aquellas que se encuentran publicadas, allí podrás ver en cada una fecha de inicio y cierre de la convocatoria, perfil con el que puedes participar y lineamientos que debes leer detalladamente para tu postulación.</p>
              </Panel>
              <Panel header="¿Cómo puedo saber cuál es la convocatoria que mejor se adapta a mis necesidades?" key="3">
                <p>Al dar clic en «conocer más» en cada convocatoria que se encuentre publicada en el portal <a href="http://www.medellin.gov.co/estimuloscultura/" target="_blank">www.medellin.gov.co/estimuloscultura/</a> puedes explorar todas las bases para la participación de cada una de las convocatorias,  lee con detalle los lineamientos que se encuentran publicados que indican tu perfil, es decir, si te presentarás solo (persona natural), con un colectivo o grupo de artistas sin personería jurídica (grupo conformado) o a nombre de una empresa (persona jurídica), así mismo el «perfil específico del participante» que se encuentra especificado, así sabrás si puedes participar de la convocatoria.</p>
                <p>Luego de ello, revisa la sección «documentos generales» y descarga el documento que indique los lineamientos, este documento es la guía para que puedas formular y presentar tu propuesta correctamente. Deberás cumplir en el cronograma establecido con los documentos administrativos y técnicos a entregar que en este documento se indiquen. Posteriormente, carga a la plataforma tu propuesta de participación siguiendo los pasos que la plataforma te va indicando hasta que en pantalla aparezca el aviso de que tu propuesta ha sido inscrita con éxito.</p>
              </Panel>
              <Panel header="¿Cómo sé los resultados de las Convocatorias de Fomento y Estímulos para el Arte y la Cultura?" key="4">
                <p>En el cronograma de cada convocatoria no solo podrás ver datos como fechas de apertura y cierre, sino también informe de propuestas inscritas, informes de evaluación para conocer tu puntaje en las diferentes fases de la evaluación, incluyendo la resolución de otorgamiento mediante la cual las propuestas con un mayor puntaje son oficialmente beneficiadas por el estímulo. Todos estos documentos pueden ser descargados y consultados a partir de los días establecidos en el cronograma.</p>
              </Panel>
              <Panel header="¿De qué manera puedo saber qué debo subsanar documentos?" key="5">
                <p>Una vez cargues tu propuesta debes permanecer atento al cronograma de la Convocatoria e ingresar al portal con regularidad para conocer en qué estado se encuentra tu propuesta y realizar a tiempo los procesos que se te soliciten, así mismo para conocer si tu propuesta fue elegida como beneficiaria de algún estímulo.</p>
              </Panel>
              <Panel header="¿Puedo participar de más de una convocatoria anualmente?" key="6">
                <p>Es permitida la participación de una persona natural, jurídica o grupo conformado en una o más convocatorias, pero únicamente podrá ser beneficiario de 4 convocatorias de forma simultánea en un año.</p>
              </Panel>
              <Panel header="Si necesito asesoría para inscribir mi propuesta ¿A quién puedo acudir?" key="7">
                <p>Para recibir asesoría y respuesta a inquietudes acerca del Programa de Convocatorias de Fomento y Estímulos para el Arte y la Cultura se habilitan las líneas de atención a la ciudadanía de manera telefónica, presencial mediante las socializaciones y conversatorios que se anuncian en redes sociales de <a href="https://www.instagram.com/NosMueveLaCultura" target="_blank">@NosMueveLaCultura</a> y a través del correo electrónico <a href="#">convocatorias.cultura@medellin.gov.co</a>, para dar respuesta a inquietudes puntuales sobre la metodología de presentación de las propuestas, la descarga de formatos y la revisión de piezas gráficas así como la entrega de insumos a los profesionales de acompañamiento y beneficiarios que lo requieran.</p>
              </Panel>
            </Collapse>
          </div>
        </div>
      </div>
      <br />
      <br />
      <div className="row">
        {"  "}
      </div>
      <br />
      <Footer />
    </div>
  );
};
