import React, { useEffect } from "react";
// styled components
import { Row, Col, Divider, Form, Input, Select, Button } from "antd";
// select data
import {
  AreaOptions,
  EntidadOptions,
  CoberturaOptions,
} from "../../../../utils/dataSelectOptions";
//  hook
import { useCrearinivitacion } from "./Hooks/useCrearinivitacion";
// navigate
import { useNavigate } from "react-router";
// redux
import { useSelector } from "react-redux";
import { RootState } from "../../../../redux/reducers";
// styles
import "../../../../components/Administrador/StickyFooter/Sticky.style.scss";
import { useMaestras } from "../../../../hooks/useMaestras";
import { useEncrypt } from "../../../../hooks/useEncrypt";
import DocumentInput from "../../../../utils/DocumentInput";
interface IProps {
  cambiarPestaña: any;
  activeItem: any;
}

export const Crearinivitacion: React.FC<IProps> = (props: IProps) => {
  // redux
  // const { idConvocatoria } = useSelector((state: RootState) => state.convocatoria);
  const { decrypt } = useEncrypt();
  const idConvocatoria = decrypt(localStorage.getItem("id_convocatoria"));
  // navigate
  const navigate = useNavigate();
  // hooks
  const {
    initialValuesConvocatoriaJurados,
    convocatoriajurado,
    setConvocatoriajurado,
    guardarycontinuar,
    cargarConvocatoria,
    loading,
    portada,
    setPortada,
    handleChange,
    fileInputRef,
    guardoArchivo,
    setGuardoArchivo,
    guardarArchivo
  } = useCrearinivitacion();

  useEffect(() => {
    handleChange(portada, "portada_url");
  }, [portada])

  const { obtenerEntidades, entidades, obtenerAreas, areas } = useMaestras();
  useEffect(() => {
    cargarConvocatoria();
    obtenerEntidades();
    obtenerAreas();
  }, []);

  useEffect(() => {
    if (Boolean(decrypt(localStorage.getItem("editar_convocatoria")))) {
      cargarConvocatoria();
      return;
    }
    setConvocatoriajurado(initialValuesConvocatoriaJurados);
  }, [localStorage.getItem("editar_convocatoria")]);
  // fields
  const fields = [
    {
      name: "nombre_convocatoria",
      value: convocatoriajurado.nombre_convocatoria,
    },
    { name: "area", value: convocatoriajurado.area },
    { name: "entidad", value: convocatoriajurado.entidad },
    { name: "cobertura", value: convocatoriajurado.cobertura },
    {
      name: "funciones_principales",
      value: convocatoriajurado.funciones_principales,
    },
    { name: "portada_url", value: convocatoriajurado.portada_url },
    { name: "descripcion_corta", value: convocatoriajurado.descripcion_corta },
    { name: "objetivo", value: convocatoriajurado.objetivo },
    { name: "noparticipa", value: convocatoriajurado.noparticipa },
    { name: "perfil_participante", value: convocatoriajurado.perfil_participante },
  ];
  return (
    <>
      <div
        className="container-fluid ps-md-4 pe-md-4 main-c7"
        style={{ marginBottom: "16px" }}
      >
        <div className="row-shadow mt-3 mb-3">
          <div className="container-row-shadow">
            <div className="row">
              <div className="col-12 col-md-8 pb-2 font-size-14px font-family-Montserrat-Regular">
                Crear invitación al banco de jurados -{" "}
                <span className="font-size-10px font-color-9F0505 font-family-Montserrat-Regular">
                  Todos los campos son obligatorios
                </span>
              </div>
              <div className="col-8 col-md-4 pb-3 d-flex justify-content-md-end font-color-B0B0B0 font-size-12px font-family-Montserrat-Regular">
                Código de convocatoria: {idConvocatoria}
              </div>
            </div>
            <Divider className="no-margin" />
            <Form
              name="crearinvitacionjurados"
              size="large"
              layout="vertical"
              className="width-100"
              onFinish={() =>
                guardarycontinuar(
                  AreaOptions,
                  props.cambiarPestaña,
                  props.activeItem
                )
              }
              fields={fields}
              onFieldsChange={(_, fields: any) => {
                let infoupdate: any = { ...convocatoriajurado };
                for (var i in fields) {
                  infoupdate[fields[i].name] = fields[i].value;
                }
                setConvocatoriajurado(infoupdate);
              }}
            >
              <div className="row mt-2 pb-4">
                <div className="col-12">
                  <Form.Item
                    className="no-margin"
                    label="Nombre de convocatoria"
                    name="nombre_convocatoria"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Input style={{ width: "100%" }} maxLength={300} />
                  </Form.Item>
                </div>
                <div className="col-12">
                  <Form.Item
                    className="no-margin"
                    label="Área"
                    name="area"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Select
                      mode="multiple"
                      style={{ width: "100%" }}
                      placeholder="Seleccionar.."
                    >
                      {areas.map(({ id, nombre }: any) => (
                        <Select.Option key={id} value={nombre}>{nombre}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>
                <div className="col-12 col-md-6">
                  <Form.Item
                    className="no-margin"
                    label="Entidad"
                    name="entidad"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Select
                      style={{ width: "100%" }}
                      placeholder="Seleccionar.."
                    >
                      {entidades.map(({ id, nombre }: any) => (
                        <Select.Option key={id} value={nombre}>{nombre}</Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>
                <div className="col-12 col-md-6">
                  <Form.Item
                    className="no-margin"
                    label="Cobertura"
                    name="cobertura"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Select
                      style={{ width: "100%" }}
                      placeholder="Seleccionar.."
                    >
                      {CoberturaOptions.map(({ value, text }) => (
                        <Select.Option key={value} value={value}>
                          {text}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>
                <div className="col-12">
                  <Form.Item
                    label="Imagen Portada " /* rules={[{ required: true, message: "" }]} */
                    name="portada_url"
                  >
                    <DocumentInput
                      doc={typeof (portada) == 'undefined' ? fields : portada || ""}
                      fileInputRef={fileInputRef}
                      tipos_doc=", JPG, PNG."
                      setGuardoArchivo={setGuardoArchivo}
                      on_change={(e) => {
                        setGuardoArchivo(true);
                        guardarArchivo(e);
                        e.target.value = "";
                      }}
                      onDelete={async () => {
                        return setPortada("");
                      }}
                    />
                  </Form.Item>
                </div>
                <div className="col-12">
                  <Form.Item
                    className="no-margin"
                    label="Funciones principales"
                    name="funciones_principales"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Input.TextArea
                      maxLength={1000}
                      showCount={true}
                      rows={3}
                      style={{ width: "100%" }}
                    />
                  </Form.Item>
                </div>
                <div className="col-12 col-md-6 col-lg-6 col-xl-6">
                  <Form.Item label="Objeto" name="objetivo">
                    <Input.TextArea
                      maxLength={1000}
                      showCount={true}
                      rows={3}
                      style={{ width: "100%" }}
                      />
                  </Form.Item>
                </div>
                <div className="col-12 col-md-6">
                  <Form.Item
                    label="Descripción corta"
                    name="descripcion_corta"
                  >
                    <Input.TextArea
                      maxLength={1000}
                      showCount={true}
                      rows={3}
                      style={{ width: "100%" }}
                    />
                  </Form.Item>
                </div>
                <div className="col-12 col-md-6 col-lg-6 col-xl-6">
                    <Form.Item
                      label="¿Quién no puede participar?"
                      name="noparticipa"
                    >
                      <Input.TextArea
                        maxLength={1000}
                        showCount={true}
                        rows={3}
                        style={{ width: "100%" }}
                      />
                    </Form.Item>
                  </div>
                  <div className="col-12 col-md-6 col-lg-6 col-xl-6">
                    <Form.Item
                      label="Perfil participante"
                      name="perfil_participante"
                    >
                      <Input.TextArea
                        maxLength={1000}
                        showCount={true}
                        rows={3}
                        style={{ width: "100%" }}
                      />
                    </Form.Item>
                  </div>
              </div>
            </Form>
          </div>
        </div>
      </div>
      <div className="container-sticky-footer">
        <div className="row">
          <div className="col justify-content-flex-start">
            <Button
              className="button-blanco-radius"
              onClick={() => navigate("/administrador")}
            >
              Atrás
            </Button>
          </div>
          <div className="col justify-content-flex-end">
            <Button
              className="button-azul-radius"
              htmlType="submit"
              form="crearinvitacionjurados"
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
      </div>
    </>
  );
};
