import React, { useEffect, useState } from "react";
// styled components
import {
  Divider,
  Form,
  Input,
  Select,
  Button,
  Table,
  Popover,
} from "antd";
// data select
import { Requisitos2Options } from "../../../../../utils/dataSelectOptions";
// icons
import { EyeOutlined, EditOutlined, DeleteOutlined } from "@ant-design/icons";
// hooks
import { useDocumentosConvocatoria } from "./useDocumentosConvocatoria";
import apiConvocatorias from "../../../../../api/Convocatorias/api-convocatorias";
import { ModalVisualizarDocumentos } from "../../../../../components/Generales/ModalVisualizarDocumentos";
import { ModalEditarDocumentos } from "./ModalEditarDocumentos";
import { useEncrypt } from "../../../../../hooks/useEncrypt";
import DocumentInput from "../../../../../utils/DocumentInput";
import ModalWarning from "../../../../../utils/Alerts/ModalWarning";

interface IProps {
  cambiarPestaña: any;
}

export const DocumentosConvocatoria: React.FC<IProps> = (props: IProps) => {
  const { decrypt } = useEncrypt();
  const [modal_war, setModal_war] = useState(false);
  const idConvocatoria = decrypt(localStorage.getItem("id_convocatoria"));

  // hook
  const {
    documento,
    setDocumento,
    documentos,
    fileInputRef,
    guardarArchivo,
    agregarfila,
    eliminarFila,
    guardarycontinuar,
    setDocumentos,
    modalvisualizardocumento,
    setModalVisualizarDocumento,
    documentovisualizar,
    setDocumentoVisulizar,
    modaleditardocumento,
    setModalEditarDocumento,
    setIndexDocumento,
    indexdocumento,
    loading,
    setLoading,
  } = useDocumentosConvocatoria();
  // cargar componente
  useEffect(() => {
    cargarConvocatoria();
  }, []);
  const cargarConvocatoria = async () => {
    let { data } = await apiConvocatorias.getConvocatoriaById(idConvocatoria);
    if (data.documentos_generales === null) data.documentos_generales = [];
    return setDocumentos(data.documentos_generales);
  };
  // columnas
  const columns = [
    {
      title: "No.",
      width: 60,
      render: (datos: any, adtos2: any, index: number) => {
        return (
          <span className="font-family-Montserrat-Regular">{index + 1}</span>
        );
      },
    },
    {
      title: "Tipo de documento",
      width: 200,
      dataIndex: "tipo_documento",
      key: "tipo_documento",
    },
    {
      title: "Nombre",
      width: 200,
      dataIndex: "nombre",
      key: "nombre",
    },
    {
      title: "Nombre archivo",
      width: 200,
      dataIndex: "url_documento",
      key: "url_documento",
      render: (url: any) => {
        return url || "Sin adjunto";
      },
    },
    {
      title: "Descripción",
      width: 200,
      dataIndex: "descripcion",
      key: "descripcion",
      render: (datos: any) => {
        return datos.length > 27 ? (
          <Popover content={datos} title="Descripción">
            <span
              style={{ fontFamily: "Montserrat-Regular", cursor: "pointer" }}
            >{`${datos.substring(0, 24)}...`}</span>
          </Popover>
        ) : (
          datos
        );
      },
    },
    {
      title: (
        <div className="row">
          <div className="col-12 justify-content-center">Acciones</div>
          <div className="col-4 justify-content-center font-size-10px font-color-B0B0B0">
            Ver
          </div>
          <div className="col-4 justify-content-center font-size-10px font-color-B0B0B0">
            Editar
          </div>
          <div className="col-4 justify-content-center font-size-10px font-color-B0B0B0">
            Eliminar
          </div>
        </div>
      ),
      width: 200,
      render: (datos: any, datos2: any, index: number) => (
        <div className="row">
          <div className="col-4 justify-content-center">
            <Button
              className="button-gray-ghost"
              icon={
                <EyeOutlined
                  onClick={() => {
                    if (datos.url_documento !== "") {
                      setDocumentoVisulizar(datos.url_documento);
                      setModalVisualizarDocumento(true);
                    } else {
                      setModal_war(true);
                    }
                  }}
                />
              }
            ></Button>
          </div>
          <div className="col-4 justify-content-center">
            <Button
              className="button-gray-ghost"
              icon={
                <EditOutlined
                  onClick={() => {
                    setIndexDocumento(index);
                    setModalEditarDocumento(true);
                    setDocumento(datos);
                  }}
                />
              }
            ></Button>
          </div>
          <div className="col-4 justify-content-center">
            <Button
              className="button-gray-ghost"
              icon={
                <DeleteOutlined
                  onClick={() => {
                    eliminarFila(index);
                  }}
                />
              }
            ></Button>
          </div>
        </div>
      ),
    },
  ];
  // fields
  const fields = [
    { name: "nombre", value: documento.nombre },
    { name: "tipo_documento", value: documento.tipo_documento },
    { name: "descripcion", value: documento.descripcion },
    { name: "url_documento", value: documento.url_documento },
  ];

  const onAceptar = () => {
    return setModal_war(false);
  };

  return (
    <>
      <div className="container-fluid ps-md-4 pe-md-4 main-c4">
        <div className="row-shadow mt-3 mb-3">
          <div className="container-row-shadow">
            <div className="row">
              <div className="col-12 col-md-8 pb-2 font-size-14px font-family-Montserrat-Regular">
                Documentación general convocatoria Beps
              </div>
              <div className="col-8 col-md-4 pb-2 d-flex justify-content-md-end font-color-B0B0B0 font-size-12px font-family-Montserrat-Regular">
                Código de convocatoria: {idConvocatoria}
              </div>
            </div>
            <Divider className="no-margin" />
            <Form
              name="documentosconvocatoriajurados"
              size="large"
              layout="vertical"
              className="col-12"
              onFinish={agregarfila}
              fields={fields}
              onFieldsChange={(_, fields: any) => {
                let infoupdate: any = { ...documento };
                for (var i in fields) {
                  infoupdate[fields[i].name] = fields[i].value;
                }
                setDocumento(infoupdate);
              }}
            >
              <div className="row mt-3">
                <div className="col-12 col-md-3">
                  <Form.Item
                    className="no-margin"
                    label="Nombre"
                    name="nombre"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Input />
                  </Form.Item>
                </div>
                <div className="col-12 col-md-3">
                  <Form.Item
                    className="no-margin"
                    label="Tipo de documento"
                    name="tipo_documento"
                    rules={[{ required: true, message: "Campo obligatorio" }]}
                  >
                    <Select
                      style={{ width: "100%" }}
                      placeholder="Seleccionar.."
                    >
                      {Requisitos2Options.map(({ value, text }) => (
                        <Select.Option key={value} value={value}>
                          {text}
                        </Select.Option>
                      ))}
                    </Select>
                  </Form.Item>
                </div>

                <div className="col-12 col-md-6 col-lg-6">
                  <Form.Item
                    className="no-margin"
                    label="Adjuntar documento"
                    name="url_documento"
                  >
                    <DocumentInput
                      doc={documento.url_documento}
                      fileInputRef={fileInputRef}
                      tipos_doc="PDF, DOCX, XLSX, JPG, PNG."
                      on_change={(e) => {
                        guardarArchivo(e);
                        e.target.value = "";
                      }}
                      onDelete={() => {
                        setDocumento({
                          ...documento,
                          url_documento: "",
                        });
                      }}
                    />
                  </Form.Item>
                </div>
                <div className="col-12">
                  <Form.Item
                    className="no-margin"
                    label="Descripción"
                    name="descripcion"
                    rules={[{ required: true, message: "" }]}
                  >
                    <Input.TextArea
                      maxLength={300}
                      showCount={true}
                      style={{ width: "100%" }}
                    />
                  </Form.Item>
                </div>
                <div className="col-12 justify-content-flex-end">
                  <Button
                    className="button-azul-radius"
                    htmlType="submit"
                    form="documentosconvocatoriajurados"
                  >
                    Agregar
                  </Button>
                </div>
                <div className="col-12 font-size-14px font-family-Montserrat-Regular">
                  Documentación general asociadas
                </div>
                <div className="col-12">
                  <Table
                    style={{ borderTop: "1px solid #C4C4C4" }}
                    columns={columns}
                    dataSource={documentos}
                    pagination={false}
                  />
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
              className="me-md-2 button-blanco-radius"
              onClick={() => props.cambiarPestaña("2")}
            >
              Atrás
            </Button>
          </div>
          <div className="col justify-content-flex-end">
            <Button
              className="button-azul-radius"
              onClick={() => guardarycontinuar(props.cambiarPestaña)}
              disabled={loading}
            >
              Guardar y continuar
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

      <ModalVisualizarDocumentos
        visualizar={modalvisualizardocumento}
        setVisualizar={setModalVisualizarDocumento}
        state={{ documento: documentovisualizar }}
      />
      <ModalEditarDocumentos
        visualizar={modaleditardocumento}
        setVisualizar={setModalEditarDocumento}
        documento={documento}
        setDocumento={setDocumento}
        documentos={documentos}
        setDocumentos={setDocumentos}
        indexdocumento={indexdocumento}
      />
      <ModalWarning
        visualizar={modal_war}
        setVisualizar={setModal_war}
        onAceptar={onAceptar}
        titlle="Visualización de documento"
        description="Sin documento Adjunto"
        subdescription="Este registro no contiene un documento adjunto."
      />
    </>
  );
};
