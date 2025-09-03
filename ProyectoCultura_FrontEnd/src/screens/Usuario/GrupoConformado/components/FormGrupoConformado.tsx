import { useEffect, useState } from "react";
// hooks
import { usePersonaNatural } from "../../../../hooks/usePersonaNatural";
// styled components
import { Row, Col, Button, Select, Form, Input, Radio, DatePicker } from "antd";
// dataSelect
import {
  SexoOptions,
  TipoDocumentosOptions,
  EstratoOptions,
  comunasOptions,
} from "../../../../utils/dataSelectOptions";
// style
import "../../Usuario.style.scss";
import moment from "moment";
import { openNotification } from "../../../../utils/saveFile";
import {
  OrientacionSexualoOptions,
  IdentidadGeneroOptions,
} from "../../../../utils/dataSelectOptions";
import { ModalDireccion } from "../../../../components/ModalDireccion/ModalDireccion";
import apiLocation from "../../../../api/Participantes/api.location";
import { Municipio } from "../../../../models/LocationsModels/locations.models";
import { useLocations } from "../../../../hooks/useLocations";
import { Convocatoria } from "../../../../models/ConvocatoriasModel/convocatoria.model";
import { ModalVisualizarDocumentos } from "../../../../components/Generales/ModalVisualizarDocumentos";
import { useNavigate } from "react-router-dom";
import locale from 'antd/es/date-picker/locale/es_ES';

interface IProps {
  convocatorias?: Convocatoria;
}

export const FormGrupoConformado = (props: IProps) => {
  // hook
  const {
    infoparticipante,
    setInforParticipante,
    cargarInformacionParticipante,
    guardarInformacionParticipanteGrupo,
  } = usePersonaNatural();
  const [modalvisualizardocumento, setModalVisualizarDocumento] =
    useState(false);
  const [tipoDocumento, setTipoDocumento] = useState<any>({ nombre: '', tipoDocumento: '' });
  const [guardarFormulario, setGuardarFormulario] = useState(false);

  const navigate = useNavigate();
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
    { name: "telefono_celular", value: infoparticipante.telefono_celular },
    {
      name: "direccion_residencia",
      value: infoparticipante.direccion_residencia,
    },
    { name: "pais_nacimiento", value: infoparticipante.pais_nacimiento },
    { name: "pais_residencia", value: infoparticipante.pais_residencia },
    { name: "departamento_residencia", value: infoparticipante.departamento },
    { name: "municipio_residencia", value: infoparticipante.municipio },
    { name: "comuna_residencia", value: infoparticipante.comuna },
    { name: "barrio", value: infoparticipante.barrio },
    { name: "estrato", value: infoparticipante.estrato },
    { name: "correo_electronico", value: infoparticipante.correo_electronico },
  ];

  const { paises, departamentos, comunas } = useLocations();

  const [municipios, setMunicipios] = useState<Municipio[]>([]);

  const handleDepartamento = async (id_departamento: number) => {
    try {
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

      const municipios = await apiLocation.obtenerMunicipios(id_departamento);
      return setMunicipios(municipios);
    } catch (error) {
      return console.error(error);
    }
  };

  const [visibleFields, setVisibleFields] = useState(false);
  const handleMunicipio = async (nombreMunicipio: string) => {
    try {
      if (nombreMunicipio === "MEDELLÍN") {
        return setVisibleFields(true);
      }

      return setVisibleFields(false);
    } catch (error) {
      return console.log(error);
    }
  };

  const [barrios, setBarrios] = useState([]);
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
      cargarInformacionParticipante();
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

  // state
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <Form
        name="basic"
        size="large"
        layout="vertical"
        fields={fields}
        onFinish={() => guardarInformacionParticipanteGrupo(guardarFormulario)}
        onFieldsChange={(_, fields: any) => {
          let infoupdate: any = { ...infoparticipante };
          console.log(fields);
          for (var i in fields) {
            infoupdate[fields[i].name] = fields[i].value;
          }
          setInforParticipante(infoupdate);
        }}
      >
        <div className="container-fluid2">
          <div className="row">
            <div className="col-12 col-md-6 col-lg-4">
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
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label="Número de documento"
                name="numero_documento"
                rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Input
                  style={{ width: "100%" }}
                  placeholder="No."
                  disabled={true}
                  onChange={(e) => {
                    e.target.value = e.target.value.replace(/\D/, "");
                    setInforParticipante({
                      ...infoparticipante,
                      numero_documento: e.target.value,
                    });
                  }}
                />
              </Form.Item>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label="Primer nombre"
                name="primer_nombre"
                rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Input maxLength={100} style={{ width: "100%" }} />
              </Form.Item>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label={
                  <>
                    Segundo nombre
                    <span className="font-family-Montserrat-Regular font-size-10px font-color-707070">
                      {" "}
                      - Opcional
                    </span>
                  </>
                }
                name="segundo_nombre"
              // rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Input maxLength={100} style={{ width: "100%" }} />
              </Form.Item>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label="Primer apellido"
                name="primer_apellido"
                rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Input maxLength={100} style={{ width: "100%" }} />
              </Form.Item>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label={
                  <>
                    Segundo apellido
                    <span className="font-family-Montserrat-Regular font-size-10px font-color-707070">
                      {" "}
                      - Opcional
                    </span>
                  </>
                }
                name="segundo_apellido"
              // rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Input maxLength={100} style={{ width: "100%" }} />
              </Form.Item>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label="Fecha de nacimiento"
                name="fecha_nacimiento"
                rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <DatePicker
                  locale={locale}
                  placeholder="Fecha de nacimiento"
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
                        descripcion:
                          "La fecha seleccionada es mayor a la actual",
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
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label="Género"
                name="sexo"
                rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                  {SexoOptions.map(({ value, text }) => (
                    <Select.Option key={value} value={value}>
                      {text}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </div>
            <div className="col-12 col-md-6 col-lg-4">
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
            <div className="col-12 col-md-6 col-lg-4">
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
            <div className="col-12 col-md-6 col-lg-4">
              <Form.Item
                label="Etnia"
                name="etnia"
                rules={[{ required: true, message: "Campo obligatorio" }]}
              >
                <Select style={{ width: "100%" }} placeholder="Seleccionar...">
                  <Select.Option value="Palenqueros">Palenqueros</Select.Option>
                  <Select.Option value="Comunidades">
                    Comunidades Negras o Afrocolombianas
                  </Select.Option>
                  <Select.Option value="Comunidad">
                    Comunidad raizal
                  </Select.Option>
                  <Select.Option value="Pueblos">
                    Pueblos y Comunidades Indígenas
                  </Select.Option>
                  <Select.Option value="Pueblo">Pueblo</Select.Option>
                  <Select.Option value="Ninguno">Ninguno</Select.Option>
                </Select>
              </Form.Item>
            </div>
          </div>
          <div className="row mt-4 ms-0 ps-0 font-family-Montserrat-Regular font-size-18px titulo-numero-postulacion2">
            Datos de contacto
          </div>
          <div className="col-12 mt-2">
            <div className="row">
              <div className="col-12 col-md-6 col-lg-4">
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
                    style={{ width: "100%" }}
                    placeholder="Número:"
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/\D/, "");
                      setInforParticipante({
                        ...infoparticipante,
                        telefono_celular: e.target.value,
                      });
                    }}
                  />
                </Form.Item>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="Dirección de residencia"
                  name="direccion_residencia"
                  rules={[{ required: true, message: "Campo obligatorio" }]}
                >
                  <Input
                    maxLength={100}
                    readOnly
                    autoComplete="off"
                    style={{ width: "100%" }}
                    onClick={() => {
                      if (infoparticipante.modalState) {
                        setOpenModal(true);
                      }
                    }}
                  />
                </Form.Item>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="País de nacimiento"
                  name="pais_nacimiento"
                  rules={[{ required: true, message: "Campo obligatorio" }]}
                >
                  <Select
                    showSearch
                    style={{ width: "100%" }}
                    placeholder="Seleccionar..."
                  >
                    {paises.map(({ id, nombre }) => (
                      <Select.Option key={id} value={nombre}>
                        {nombre}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="País de residencia"
                  name="pais_residencia"
                  rules={[{ required: true, message: "Campo obligatorio" }]}
                >
                  <Select
                    showSearch
                    style={{ width: "100%" }}
                    placeholder="Seleccionar..."
                  >
                    {paises.map(({ id, nombre }) => (
                      <>
                        {nombre == "COLOMBIA" && (
                          <Select.Option key={id} value={nombre}>
                            {nombre}
                          </Select.Option>
                        )}
                      </>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="Departamento de residencia"
                  name="departamento_nombre"
                  rules={[{ required: true, message: "" }]}
                >
                  <Select
                    showSearch
                    filterOption={(input, option: any) =>
                      option.children
                        .toLowerCase()
                        .indexOf(input.toLowerCase()) >= 0
                    }
                    filterSort={(optionA, optionB) =>
                      optionA.children
                        .toLowerCase()
                        .localeCompare(optionB.children.toLowerCase())
                    }
                    placeholder="Seleccionar..."
                    onChange={handleDepartamento}
                  >
                    {departamentos.map(({ id, nombre }) => (
                      <>
                        {(props.convocatorias?.cobertura == "Municipal" ||
                          props.convocatorias?.cobertura == "Área") &&
                          nombre == "ANTIOQUIA" && (
                            <Select.Option key={id} value={id}>
                              {nombre}
                            </Select.Option>
                          )}
                        {props.convocatorias?.cobertura != "Municipal" &&
                          props.convocatorias?.cobertura != "Área" && (
                            <Select.Option key={id} value={id}>
                              {nombre}
                            </Select.Option>
                          )}
                      </>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="Municipio de residencia"
                  name="municipio_nombre"
                  rules={[{ required: true, message: "Campo obligatorio" }]}
                >
                  <Select
                    style={{ width: "100%" }}
                    placeholder="Seleccionar..."
                    onChange={handleMunicipio}
                    disabled={municipios.length === 0 ? true : false}
                  >
                    {municipios?.map(({ id, nombre }) => (
                      <>
                        {props.convocatorias?.cobertura == "Municipal" &&
                          nombre == "MEDELLÍN" && (
                            <Select.Option key={id} value={nombre}>
                              {nombre}
                            </Select.Option>
                          )}
                        {props.convocatorias?.cobertura != "Municipal" && (
                          <Select.Option key={id} value={nombre}>
                            {nombre}
                          </Select.Option>
                        )}
                      </>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              {visibleFields && (
                <div className="col-12 col-md-6 col-lg-4">
                  <Form.Item
                    label="Comuna de residencia"
                    name="comuna_nombre"
                    rules={[
                      infoparticipante?.municipio_nombre === "MEDELLÍN"
                        ? { required: true, message: "Campo obligatorio" }
                        : {},
                    ]}
                  >
                    <Select
                      style={{ width: "100%" }}
                      placeholder="Seleccionar..."
                      onChange={handleComunas}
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
                <div className="col-12 col-md-6 col-lg-4">
                  <Form.Item
                    label="Barrio de residencia"
                    name="barrio_nombre"
                    rules={[
                      infoparticipante?.municipio_nombre === "MEDELLÍN"
                        ? { required: true, message: "Campo obligatorio" }
                        : {},
                    ]}
                  >
                    <Select
                      style={{ width: "100%" }}
                      placeholder="Seleccionar..."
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
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="Estrato"
                  name="estrato"
                  rules={[{ required: true, message: "Campo obligatorio" }]}
                >
                  <Select
                    style={{ width: "100%" }}
                    placeholder="Seleccionar..."
                  >
                    {EstratoOptions.map(({ value, text }) => (
                      <Select.Option key={`ESTRATO-${value}`} value={value}>
                        {text}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </div>
              <div className="col-12 col-md-6 col-lg-4">
                <Form.Item
                  label="Correo electrónico"
                  name="correo_electronico"
                  rules={[{ required: true, message: "Campo obligatorio" }]}
                >
                  <Input maxLength={100} style={{ width: "100%" }} />
                </Form.Item>
              </div>
            </div>
          </div>
          <div className="row mt-4">
            <div
              className="col"
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
              }}
            >
              <Radio
                checked={infoparticipante.politicas}
                onChange={(e) =>
                  setInforParticipante({
                    ...infoparticipante,
                    politicas: e.target.checked,
                  })
                }
              />
              <div className="no-margin font-size-12px">
                Acepto{" "}
                <span className="no-margin font-color-1FAEEF font-size-12px" onClick={politicas}>
                  Políticas de uso
                </span>{" "}
                y los{" "}
                <span className="no-margin font-color-1FAEEF font-size-12px" onClick={terminos}>
                  Términos y Condiciones
                </span>
              </div>
            </div>
          </div>
        </div>
        <div
          className="bg-white"
          style={{
            justifyContent: "center",
            marginTop: "0.5%",
            position: "sticky",
            bottom: 0,
            paddingBottom: "0%",
          }}
        >
          <div className="container-fluid2 justify-content-flex-end">
            <Button htmlType="submit" style={{ marginRight: "1%" }} type="link" className="button-blanco-radius font-size-12px" onClick={() => setGuardarFormulario(true) }>
              Guardar
            </Button>
            <Button style={{ marginRight: "1%" }} type="link" className="button-blanco-radius font-size-12px" onClick={() => { navigate(-1) }}>
              Atrás
            </Button>
            {/* <Button
            type="link"
            className="button-azul-radius font-size-12px"
            onClick={guardarInformacionParticipanteGrupo}
          >
            Continuar
          </Button> */}
            <Button htmlType="submit" className="button-azul-radius">
              Continuar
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
      </Form>
      <ModalVisualizarDocumentos
        visualizar={modalvisualizardocumento}
        setVisualizar={setModalVisualizarDocumento}
        state={{ documento: tipoDocumento.nombre }}
        tipoDocumento={tipoDocumento.tipoDocumento}
      />
    </>
  );
};
