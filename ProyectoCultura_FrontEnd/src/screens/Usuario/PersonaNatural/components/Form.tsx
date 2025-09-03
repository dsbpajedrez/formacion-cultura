import { useEffect, useState } from "react";
// hooks
import { usePersonaNatural } from "../../../../hooks/usePersonaNatural";
// styled components
import {
  Button,
  Select,
  Form,
  Input,
  Radio,
  DatePicker,
  message,
  Checkbox,
} from "antd";
// dataSelect
import {
  SexoOptions,
  TipoDocumentosOptions,
  EstratoOptions,
  OrientacionSexualoOptions,
  IdentidadGeneroOptions,
  comunasOptions,
} from "../../../../utils/dataSelectOptions";
// style
import "../../Usuario.style.scss";
import { useLocations } from "../../../../hooks/useLocations";
import { InputNumero } from "../../../../components/Mascaras/InputNumero/InputNumero";
import { InputTexto } from "../../../../components/Mascaras/InputTexto/InputTexto";
import moment from "moment";
import { openNotification } from "../../../../utils/saveFile";
import { useNavigate } from "react-router-dom";
import { ModalDireccion } from "../../../../components/ModalDireccion/ModalDireccion";
import apiLocation from "../../../../api/Participantes/api.location";
// Models
import { Convocatoria } from "../../../../models/ConvocatoriasModel/convocatoria.model";
import { Municipio } from "../../../../models/LocationsModels/locations.models";

import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/reducers";
import { ModalVisualizarDocumentos } from "../../../../components/Generales/ModalVisualizarDocumentos";
import locale from 'antd/es/date-picker/locale/es_ES';

interface IProps {
  convocatorias?: Convocatoria;
}

export const FormPersonaNatural = (props: IProps) => {
  const navigate = useNavigate();
  const participante = useSelector((state: RootState) => state.participantes);
  // hook
  const {
    infoparticipante,
    setInforParticipante,
    cargarInformacionParticipante,
    guardarInformacionParticipante,
    loading,
  } = usePersonaNatural();
  const { paises, departamentos, comunas } = useLocations();

  //states
  const [municipios, setMunicipios] = useState<Municipio[]>([]);
  const [barrios, setBarrios] = useState([]);
  const [visibleFields, setVisibleFields] = useState(false);
  const [openModal, setOpenModal] = useState(false);
  const [tipoDocumento, setTipoDocumento] = useState<any>({ nombre: '', tipoDocumento: '' });
  const [guardarFormulario, setGuardarFormulario] = useState(false);
  const [modalvisualizardocumento, setModalVisualizarDocumento] =
    useState(false);

  // form fields
  const fields = [
    { name: "numero_documento", value: infoparticipante.numero_documento },
    {
      name: "tipo_identificacion",
      value: infoparticipante.tipo_identificacion,
    },
    { name: "primer_nombre", value: infoparticipante.primer_nombre },
    { name: "segundo_nombre", value: infoparticipante.segundo_nombre },
    { name: "primer_apellido", value: infoparticipante.primer_apellido },
    { name: "segundo_apellido", value: infoparticipante.segundo_apellido },
    { name: "fecha_nacimiento", value: infoparticipante.fecha_nacimiento },
    { name: "sexo", value: infoparticipante.sexo },
    { name: "orientacion", value: infoparticipante.orientacion },
    { name: "identidad", value: infoparticipante.identidad },
    { name: "indicativo", value: infoparticipante.indicativo },
    { name: "etnia", value: infoparticipante.etnia },
    { name: "telefono_celular", value: infoparticipante.telefono_celular },
    {
      name: "direccion_residencia",
      value: infoparticipante.direccion_residencia,
    },
    { name: "pais_nacimiento", value: infoparticipante.pais_nacimiento },
    { name: "pais_residencia", value: infoparticipante.pais_residencia },
    { name: "departamento", value: infoparticipante.departamento },
    {
      name: "departamento_nombre",
      value: infoparticipante.departamento_nombre,
    },
    { name: "municipio_residencia", value: infoparticipante.municipio },
    { name: "municipio_nombre", value: infoparticipante.municipio_nombre },
    { name: "comuna_residencia", value: infoparticipante.comuna },
    { name: "comuna_nombre", value: infoparticipante.comuna_nombre },
    { name: "barrio", value: infoparticipante.barrio },
    { name: "barrio_nombre", value: infoparticipante.barrio_nombre },
    { name: "estrato", value: infoparticipante.estrato },
    { name: "correo_electronico", value: infoparticipante.correo_electronico },
  ];

  const setBarrio = (env: string) => {
    const datosbarrio = env.split("-");
    setInforParticipante({
      ...infoparticipante,
      barrio_nombre: `${datosbarrio[0]}`,
      barrio: `${datosbarrio[0].toUpperCase()}`,
    });
  };

  const handleDepartamento = async (departamento: string) => {
    try {
      setMunicipios([]);
      const cob =
        props.convocatorias?.cobertura == "Área"
          ? "Área Metropolitana"
          : props.convocatorias?.cobertura;
      openNotification({
        titulo: "",
        descripcion:
          "Recuerda que la cobertura de esta convocatoria es de tipo " + cob,
        placement: "bottomRight",
      });

      let nombreSeparado = departamento.split("-");

      setInforParticipante({
        ...infoparticipante,
        departamento_nombre: `${nombreSeparado[1]}`,
        departamento: `${nombreSeparado[1]}`,
      });

      const municipios = await apiLocation.obtenerMunicipios(nombreSeparado[0]);
      return setMunicipios(municipios);
    } catch (error) {
      return console.error(error);
    }
  };

  const handleMunicipio = async (municipio: string) => {
    try {
      setBarrios([]);
      let nombreSeparado = municipio.split("-");

      setInforParticipante({
        ...infoparticipante,
        municipio_nombre: `${nombreSeparado[1]}`,
        municipio: `${nombreSeparado[1]}`,
      });

      if (`${nombreSeparado[1]}` === "MEDELLÍN") {
        return setVisibleFields(true);
      }

      return setVisibleFields(false);
    } catch (error) {
      return console.log(error);
    }
  };

  const handleComunas = async (id_comunas: number) => {
    try {
      const barrios = await apiLocation.obtenerBarrios(id_comunas);
      setBarrios(barrios);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      // if (participante.datos_postulacion.infoparticipante) {
      //   return setInforParticipante({
      //     ...participante.datos_postulacion.infoparticipante,
      //     barrio: participante.datos_postulacion.infoparticipante.barrio,
      //     fecha_nacimiento: moment(participante.datos_postulacion.infoparticipante.fecha_nacimiento, "YYYY-MM-DD"),
      //   });
      // }

      cargarInformacionParticipante();
      // obtenerDepartamentos();
    }
    return () => {
      mounted = false;
    };
  }, []);

  const terminos = () => {
    setTipoDocumento({
      nombre: 'terminosycondiciones.pdf',
      tipoDocumento: 'terminos'
    })
    setModalVisualizarDocumento(true);
  }

  const politicas = () => {
    setTipoDocumento({
      nombre: 'politicasdeuso.pdf',
      tipoDocumento: 'politicasUso'
    })
    setModalVisualizarDocumento(true);
  }

  return (
    <Form
      name="basic"
      size="large"
      layout="vertical"
      fields={fields}
      onFinish={() => guardarInformacionParticipante(guardarFormulario)}
      onFieldsChange={(_, fields: any) => {
        let infoupdate: any = { ...infoparticipante };
        for (var i in fields) {
          infoupdate[fields[i].name] = fields[i].value;
        }
        setInforParticipante(infoupdate);
      }}
    >
      <div className="container-fluid2 mt-4">
        <div className="row">
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Tipo de documento"
              name="tipo_identificacion"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select
                style={{ width: "100%" }}
                placeholder="C.C."
                disabled={true}
              >
                {TipoDocumentosOptions.map(({ value, text }) => (
                  <Select.Option key={`TIPODOC-${value}`} value={value}>
                    {text}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Número de documento"
              name="numero_documento"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <InputNumero
                name="numero_documento"
                texto={infoparticipante.numero_documento}
                setTexto={setInforParticipante}
                alltexto={infoparticipante}
                disabled={true}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Primer nombre "
              name="primer_nombre"
              rules={[{ required: true, message: "Campo obligatorio" }]}
              required
            >
              <InputTexto
                maxLength={100}
                name="primer_nombre"
                texto={infoparticipante.primer_nombre}
                setTexto={setInforParticipante}
                alltexto={infoparticipante}
                onInput={infoparticipante.primer_nombre}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              name="segundo_nombre"
              label={
                <>
                  Segundo nombre{" "}
                  <span className="font-family-Montserrat-Regular font-size-10px font-color-707070">
                    {" "}
                    - Opcional
                  </span>
                </>
              }
            >
              <InputTexto
                maxLength={100}
                name="segundo_nombre"
                texto={infoparticipante.segundo_nombre}
                setTexto={setInforParticipante}
                alltexto={infoparticipante}
                onInput={infoparticipante.segundo_nombre}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Primer apellido"
              name="primer_apellido"
              rules={[{ required: true, message: "" }]}
            >
              <InputTexto
                maxLength={100}
                name="primer_apellido"
                texto={infoparticipante.primer_apellido}
                setTexto={setInforParticipante}
                alltexto={infoparticipante}
                onInput={infoparticipante.primer_apellido}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              name="segundo_apellido"
              label={
                <>
                  Segundo apellido{" "}
                  <span className="font-family-Montserrat-Regular font-size-10px font-color-707070">
                    {" "}
                    - Opcional
                  </span>
                </>
              }
            >
              <InputTexto
                maxLength={100}
                name="segundo_apellido"
                texto={infoparticipante.segundo_apellido}
                setTexto={setInforParticipante}
                alltexto={infoparticipante}
                onInput={infoparticipante.segundo_apellido}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Fecha de nacimiento"
              name="fecha_nacimiento"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <DatePicker
                locale={locale}
                placeholder="fecha de nacimiento"
                style={{ width: "100%" }}
                format="YYYY-MM-DD"
                onChange={(value) => {
                  if (
                    parseInt(moment(value).format("YYYYMMDD")) >
                    parseInt(moment().format("YYYYMMDD"))
                  ) {
                    setInforParticipante({
                      ...infoparticipante,
                      fecha_nacimiento: "",
                    });
                    return openNotification({
                      titulo: "Error",
                      descripcion: "La fecha seleccionada es mayor a la actual",
                      placement: "bottomRight",
                    });
                  }

                  if (
                    !props.convocatorias?.menor_edad &&
                    moment(value).diff(moment(), "years") >= -17
                  ) {
                    setInforParticipante({
                      ...infoparticipante,
                      fecha_nacimiento: "",
                    });
                    return openNotification({
                      titulo: "Error",
                      descripcion:
                        "En esta convocatoria no acepta participantes menores de edad",
                      placement: "bottomRight",
                    });
                  }

                  if (moment(value).diff(moment(), "years") <= -100) {
                    setInforParticipante({
                      ...infoparticipante,
                      fecha_nacimiento: "",
                    });
                    return openNotification({
                      titulo: "Error",
                      descripcion:
                        "No puedes escoger fechas mayores a 100 años",
                      placement: "bottomRight",
                    });
                  }
                }}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Sexo"
              name="sexo"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                {SexoOptions.map(({ value, text }) => (
                  <Select.Option key={`SEXO-${value}`} value={value}>
                    {text}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label={
                <>
                  Orientación sexual{" "}
                  <span className="font-family-Montserrat-Regular font-size-10px font-color-707070">
                    {" "}
                    - Opcional
                  </span>
                </>
              }
              name="orientacion"
            >
              <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                {OrientacionSexualoOptions.map(({ value, text }) => (
                  <Select.Option key={value} value={value}>
                    {text}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label={
                <>
                  Identidad de género{" "}
                  <span className="font-family-Montserrat-Regular font-size-10px font-color-707070">
                    {" "}
                    - Opcional
                  </span>
                </>
              }
              name="identidad"
            >
              <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                {IdentidadGeneroOptions.map(({ value, text }) => (
                  <Select.Option key={value} value={value}>
                    {text}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Etnia"
              name="etnia"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                <Select.Option key="Palenqueros" value="Palenqueros">
                  Palenqueros
                </Select.Option>
                <Select.Option key="Comunidades" value="Comunidades">
                  Comunidades Negras o Afrocolombianas
                </Select.Option>
                <Select.Option key="Comunidad" value="Comunidad">
                  Comunidad raizal
                </Select.Option>
                <Select.Option key="Pueblos" value="Pueblos">
                  Pueblos y Comunidades Indígenas
                </Select.Option>
                <Select.Option key="Pueblo" value="Pueblo">
                  Pueblo
                </Select.Option>
                <Select.Option key="Ninguno" value="Ninguno">
                  Ninguno
                </Select.Option>
              </Select>
            </Form.Item>
          </div>
        </div>
      </div>
      <div className="container-fluid2 mt-5">
        <div className="row">
          <div className="col-12">
            <div className=" font-family-Montserrat-Regular font-size-18px titulo-numero-postulacion2">
              Datos de contacto
            </div>
          </div>
        </div>
      </div>
      <div className="container-fluid2 mt-3">
        <div className="row">
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Número de contacto"
              name="telefono_celular"
              rules={[
                { required: true, message: "Campo obligatorio" },
                { min: 10, message: "Mínimo 10 números" },
                { max: 10, message: "Máximo 10 números" },
              ]}
            >
              <Input
                maxLength={10}
                style={{ width: "100%" }}
                placeholder="Número:"
                onChange={(e) => {
                  setInforParticipante({
                    ...infoparticipante,
                    telefono_celular: e.target.value.replace(/[^0-9]/g, ""),
                  });
                }}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Dirección de residencia"
              name="direccion_residencia"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Input
                maxLength={100}
                readOnly={true}
                style={{ width: "100%" }}
                onClick={() => {
                  if (infoparticipante.modalState) {
                    setOpenModal(true);
                  }
                }}
              />
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="País de residencia"
              name="pais_residencia"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select showSearch style={{ width: "100%" }} placeholder="Seleccionar...">
                {paises.map(({ id, nombre }) => (
                  <>
                    {nombre === "COLOMBIA" && (
                      <Select.Option key={id} value={nombre}>
                        {nombre}
                      </Select.Option>
                    )}
                  </>
                ))}
              </Select>
            </Form.Item>
          </div>

          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Departamento de residencia"
              name="departamento_nombre"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select
                // showSearch
                // filterOption={(input, option: any) =>
                //   option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                // }
                // filterSort={(optionA, optionB) =>
                //   optionA.children.toLowerCase().localeCompare(optionB.children.toLowerCase())
                // }
                style={{ width: "100%" }}
                placeholder="Seleccionar..."
                onChange={handleDepartamento}
              >
                {departamentos.map(({ id, nombre }) => (
                  <>
                    {(props.convocatorias?.cobertura == "Municipal" ||
                      props.convocatorias?.cobertura == "Área") &&
                      nombre == "ANTIOQUIA" && (
                        <Select.Option key={id} value={`${id}-${nombre}`}>
                          {nombre}
                        </Select.Option>
                      )}
                    {props.convocatorias?.cobertura != "Municipal" &&
                      props.convocatorias?.cobertura != "Área" && (
                        <Select.Option key={id} value={`${id}-${nombre}`}>
                          {nombre}
                        </Select.Option>
                      )}
                  </>
                ))}
              </Select>
            </Form.Item>
          </div>

          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Ciudad"
              required
              name="municipio_nombre"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select
                placeholder="Seleccionar"
                onChange={handleMunicipio}
                disabled={municipios.length === 0 ? true : false}
              // showSearch
              // filterOption={(input, option: any) =>
              //   option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
              // }
              // filterSort={(optionA, optionB) =>
              //   optionA.children.toLowerCase().localeCompare(optionB.children.toLowerCase())
              // }
              >
                {municipios?.map(({ id, nombre }) => (
                  <>
                    {props.convocatorias?.cobertura == "Municipal" &&
                      nombre == "MEDELLÍN" && (
                        <Select.Option key={id} value={`${id}-${nombre}`}>
                          {nombre}
                        </Select.Option>
                      )}
                    {props.convocatorias?.cobertura != "Municipal" && (
                      <Select.Option key={id} value={`${id}-${nombre}`}>
                        {nombre}
                      </Select.Option>
                    )}
                  </>
                ))}
              </Select>
            </Form.Item>
          </div>

          {visibleFields && (
            <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
              <Form.Item
                label="Comuna de residencia"
                name="comuna_nombre"
                rules={[
                  infoparticipante.municipio_nombre === "MEDELLÍN"
                    ? { required: true, message: "Campo obligatorio" }
                    : {},
                ]}
              >
                <Select
                  style={{ width: "100%" }}
                  placeholder="Seleccionar..."
                  onChange={handleComunas}
                // showSearch
                // filterOption={(input, option: any) =>
                //   option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                // }
                // filterSort={(optionA, optionB) =>
                //   optionA.children.toLowerCase().localeCompare(optionB.children.toLowerCase())
                // }
                >
                  {comunasOptions.map(({ key, value }) => (
                    <Select.Option key={key} value={key}>
                      {key} - {value}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
          )}

          {visibleFields && (
            <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
              <Form.Item
                label="Barrio de residencia"
                name="barrio_nombre"
                rules={[
                  infoparticipante.municipio_nombre === "MEDELLÍN" &&
                  barrios.length > 0 && {
                    required: true,
                    message: "Campo obligatorio",
                  },
                ]}
              >
                <Select
                  // showSearch
                  // filterOption={(input, option: any) =>
                  //   option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                  // }
                  // filterSort={(optionA, optionB) =>
                  //   optionA.children.toLowerCase().localeCompare(optionB.children.toLowerCase())
                  // }
                  onChange={(e: string) => setBarrio(e)}
                >
                  {barrios?.map(({ id, nombre }) => (
                    <Select.Option key={id} value={nombre}>
                      {nombre}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
          )}

          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Estrato"
              name="estrato"
              rules={[{ required: true, message: "Campo obligatorio" }]}
            >
              <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                {EstratoOptions.map(({ value, text }) => (
                  <Select.Option key={`ESTRATO-${value}`} value={value}>
                    {text}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </div>
          <div className="col-12 col-md-6 col-lg-3 col-xxl-3">
            <Form.Item
              label="Correo electrónico"
              name="correo_electronico"
              rules={[
                {
                  type: "email",
                  message: "",
                },
                {
                  required: true,
                  message: "Campo obligatorio",
                },
              ]}
            >
              <Input maxLength={100} style={{ width: "100%" }} />
            </Form.Item>
          </div>
          <div className="mt-3">
            <div className="col">
              <div
                style={{
                  display: "flex",
                  flexDirection: "row",
                  alignItems: "center",
                }}
              >
                <Checkbox
                  checked={infoparticipante.politicas}
                  onChange={(e: any) => {
                    setInforParticipante({
                      ...infoparticipante,
                      politicas: e.target.checked,
                    });
                  }}
                >
                  <div className="no-margin font-size-12px">
                    Acepto{" "}
                    <span className="no-margin font-color-1FAEEF font-size-12px" onClick={politicas}>
                      Políticas de uso
                    </span>{" "}
                    y los{" "}
                    <span className="no-margin font-color-1FAEEF font-size-12px terminos" onClick={terminos}>
                      Términos y condiciones
                    </span>
                  </div>
                </Checkbox>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div
        style={{
          width: "100%",
          justifyContent: "center",
          marginTop: "0.5%",
          position: "sticky",
          bottom: 0,
          paddingBottom: "0",
        }}
      >
        <div className="container-fluid2 pe-md-0 bg-white justify-content-flex-end">
          <Button
            style={{ marginRight: "16px" }}
            htmlType="submit"
            className="button-blanco-radius font-size-12px"
            onClick={() => setGuardarFormulario(true)}
            disabled={loading}
          >
            Guardar
            {loading && (
              <i
                className="fa fa-spinner fa-spin"
                style={{ fontSize: 12, marginLeft: 4, color: "#fff" }}
              />
            )}
          </Button>
          <Button
            style={{ marginRight: "16px" }}
            className="button-blanco-radius font-size-12px"
            onClick={() => navigate("/Usuario/Seleccionarrol")}
          >
            Atrás
          </Button>
          <Button
            className="button-azul-radius font-size-12px"
            htmlType="submit"
            name="basic"
            disabled={loading}
          >
            Continuar
            {loading && (
              <i
                className="fa fa-spinner fa-spin"
                style={{ fontSize: 12, marginLeft: 4, color: "#fff" }}
              />
            )}
          </Button>
        </div>
      </div>
      <ModalDireccion
        modal={openModal}
        CancelarModal={() => setOpenModal(false)}
        AceptarModal={() => setOpenModal(false)}
        directions={infoparticipante}
        setDireccion={setInforParticipante}
        namedirections="direccion_residencia"
      />
      <ModalVisualizarDocumentos
        visualizar={modalvisualizardocumento}
        setVisualizar={setModalVisualizarDocumento}
        state={{ documento: tipoDocumento.nombre }}
        tipoDocumento={tipoDocumento.tipoDocumento}
      />
    </Form>
  );
};
