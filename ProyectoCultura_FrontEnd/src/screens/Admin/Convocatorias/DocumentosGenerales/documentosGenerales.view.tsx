import React, { useContext, useEffect, useRef } from "react";
import { RequisitosOptions } from "../../../../utils/dataSelectOptions";
import {
  Divider,
  Row,
  Col,
  Typography,
  Form,
  Select,
  Input,
  Table,
  Button,
  Empty,
  Modal,
  Radio,
} from "antd";
import { EyeOutlined, DeleteOutlined, EditOutlined } from "@ant-design/icons";
import { useSelector } from "react-redux";
import { useFormDocumentacionGeneral } from "../../../../hooks/useFormDocumentacionGeneral";
import { RootState } from "../../../../redux/reducers";
import { TemplateContext } from "../../../../utils/template_context";
import { useEncrypt } from "../../../../hooks/useEncrypt";

export const DocumentosGenereales = () => {
  //console.log("lego");

  const {
    cargarDocumentosGenerales,
    agregarFila,
    editardocumentacion,
    verDocumentacion,
    eliminarDocumentacion,
    guardarArchivo,
    backComponente,
    handelAsociarDocumentosTecnicos,
    principalState,
    setPrincipalState,
  } = useFormDocumentacionGeneral();

  useEffect(() => {
    cargarDocumentosGenerales();
  }, []);
  const context = useContext(TemplateContext);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // const { idConvocatoria } = useSelector((state: RootState) => state.convocatoria);
  const { decrypt } = useEncrypt();

  const idConvocatoria = decrypt(localStorage.getItem("id_convocatoria"));

  const { Title, Text } = Typography;
  const { TextArea } = Input;
  const { Option } = Select;

  const columns: any = [
    {
      title: "N°",
      dataIndex: "index",
      key: "index",
    },
    {
      title: "Nombre",
      dataIndex: "nombre",
      key: "nombre",
    },
    {
      title: "Tipo requisito",
      dataIndex: "tipo_documento",
      key: "tipo_documento",
    },
    {
      title: "Descripción",
      dataIndex: "descripcion",
      key: "descripcion",
    },
    {
      title: "Activo",
      render: (datos: object, index: number) => (
        <>
          <Form.Item name="activo">
            <Radio.Group>
              <Radio value={true}>Si</Radio>
              <Radio value={false}>No</Radio>
            </Radio.Group>
          </Form.Item>
        </>
      ),
    },
    {
      title: "Acciones",
      width: 110,
      fixed: context.device === "lg" ? "right" : false,
      render: (datos: object) => (
        <>
          <EyeOutlined
            className="botones-acciones"
            onClick={() => {
              verDocumentacion(datos);
            }}
          />

          <EditOutlined
            className="botones-acciones"
            onClick={() => {
              editardocumentacion(datos);
            }}
          />

          <DeleteOutlined
            className="botones-acciones"
            onClick={() => {
              eliminarDocumentacion(datos);
            }}
          />
        </>
      ),
    },
  ];

  return (
    <>
      <Row>
        <div className="segment">
          <Col className="contenedor__titulos__convocatoria" span={24}>
            <Title level={5}>Asociar documentación técnica</Title>

            <Text type="secondary">Código convocatoria {idConvocatoria}</Text>
          </Col>

          <Divider />

          <Form layout="vertical" size="large" onFinish={agregarFila}>
            <Row>
              <Col span={10}>
                <Form.Item label="Nombre" name="nombre">
                  <Input placeholder="Nombre" />
                </Form.Item>
              </Col>
              <Col span={3}></Col>
              <Col span={10}>
                <Form.Item label="Requisito" name="tipo_documento">
                  <Select placeholder="Seleccionar...">
                    {RequisitosOptions.map(({ key, text }) => (
                      <Option key={key} value={text}>
                        {text}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
            </Row>

            <Row>
              <Col span={10}>
                <Form.Item
                  label="Descripción"
                  name="descripcion"
                  rules={[{ required: true, message: "" }]}
                  // onKeyDown={conteoCaracteres}
                >
                  <TextArea rows={4} showCount maxLength={250} />
                </Form.Item>
              </Col>

              <Col span={3}></Col>

              <Col span={10}>
                <div className="label_container">
                  <label>Adjuntar un archivo</label>
                </div>

                <div className="constiner_documentacion_general">
                  {principalState.filename === "" && (
                    <Button
                      className="btn button_archivo"
                      onClick={() => {
                        if (fileInputRef.current !== null) {
                          fileInputRef.current.click();
                        }
                      }}
                    >
                      Seleccionar archivo
                    </Button>
                  )}
                  {principalState.filename !== "" && (
                    <Row>
                      <span className="nombreArchivo">
                        {principalState.filename}
                      </span>
                      <Button
                        onClick={() =>
                          setPrincipalState({ ...principalState, filename: "" })
                        }
                        className="font-size-10px font-color-AD0808 no-margin"
                      >
                        Eliminar
                      </Button>
                    </Row>
                  )}

                  <input
                    ref={fileInputRef}
                    type="file"
                    hidden
                    onChange={(e) => {
                      guardarArchivo(e);
                      e.target.value = "";
                    }}
                  />
                </div>
              </Col>
            </Row>

            <Row justify="end">
              <Button className="btn btn-primary" htmlType="submit">
                Agregar
              </Button>
            </Row>

            <Row>
              <Col span={24}>
                <Table
                  dataSource={principalState.documentacion}
                  columns={columns}
                  locale={{
                    emptyText: (
                      <Empty
                        description="No se han diligenciados datos para está sección"
                        style={{ padding: "50px" }}
                      />
                    ),
                  }}
                  size="large"
                  rowClassName="sizeTable table-row"
                  bordered={false}
                />
              </Col>
            </Row>

            <Modal
              title="Visualizar "
              visible={principalState.openModalViewer}
              onCancel={() =>
                setPrincipalState({
                  ...principalState,
                  openModalViewer: !principalState.openModalViewer,
                })
              }
            >
              <Title>Previsualización: {principalState.namepdf}</Title>
              <div>
                {principalState.pdf.trim() !== "" ? (
                  <iframe
                    src={principalState.pdf}
                    style={{ width: "100%", height: "500px" }}
                  />
                ) : null}
              </div>
            </Modal>

            <Row justify="end">
              <Button
                className="btn btn-primary"
                onClick={handelAsociarDocumentosTecnicos}
                htmlType="submit"
              >
                Guardar y continuar
              </Button>
            </Row>
          </Form>
        </div>
      </Row>
    </>
  );
};
