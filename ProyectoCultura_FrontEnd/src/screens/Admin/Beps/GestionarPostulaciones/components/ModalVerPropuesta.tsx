import React, { useState } from "react";
// styled components
import { Row, Col, Table, Modal, Empty, Button, Checkbox } from "antd";
// models
import { PostulacionBepsModel } from "../../../../../models/Beps/postulaciones.model";
// api services
import apiParticipantes from "../../../../../api/Participantes/api-participantes";
import { ModalVisualizarDocumentos } from "../../../../../components/Generales/ModalVisualizarDocumentos";

interface IProps {
  modal: boolean;
  AceptarModal: any;
  CancelarModal: any;
  postulacion: PostulacionBepsModel;
  descargarArchivo: any;
  setAllPostulaciones: any;
  allpostulaciones: any;
  // isBeps?: boolean
}

export const ModalVerPropuesta: React.FC<IProps> = (props: IProps) => {
  //console.log(props);
  // state
  const [modaldocumento, setModalDocumento] = useState<boolean>(false);
  //   columnas modal
  const columnasDocumentaciontecnicaModal = [
    {
      title: "Nombre documentos",
      width: 30,
      dataIndex: "url_participante",
      key: "url_participante",
    },
    {
      title: "Tipo de documento",
      width: 30,
      dataIndex: "descripcion",
      key: "descripcion",
    },
    {
      title: "Acciones",
      width: 30,
      render: (datos: any) => {
        if (datos.url_documento !== null && datos.url_documento !== "") {
          return (
            <>
              <Row className="width-100">
                <Col span={24}>
                  <Button className="button-azul-ghost" onClick={() => setModalDocumento(true)}>
                    VER
                  </Button>
                </Col>
                <Col span={24}>
                  <Button className="button-azul-ghost" onClick={() => props.descargarArchivo(datos.url_documento)}>
                    DESCARGAR
                  </Button>
                </Col>
              </Row>
            </>
          );
        }
      },
    },
  ];
  const columnasDocumentacionadministrativaModal = [
    {
      title: "Nombre documentos",
      width: 100,
      dataIndex: "url_participante",
      key: "url_participante",
    },
    {
      title: "Tipo de documento",
      width: 200,
      dataIndex: "descripcion",
      key: "descripcion",
    },
    {
      title: "Acciones documento",
      width: 140,
      render: (datos: any) => {
        if (datos.url_participante !== null && datos.url_participante !== "") {
          return (
            <>
              <Row className="width-100">
                <Col span={24}>
                  <Button className="button-azul-ghost" onClick={() => setModalDocumento(true)}>
                    VER
                  </Button>
                </Col>
                <Col span={24}>
                  <Button className="button-azul-ghost" onClick={() => props.descargarArchivo(datos.url_documento)}>
                    DESCARGAR
                  </Button>
                </Col>
              </Row>
            </>
          );
        }
      },
    },
    {
      title: "Acciones",
      width: 260,
      render: (datos: any, record: any, index: any) => {
        return (
          <>
            {datos.subsanable ? (
              <Checkbox
                name="checksubsanable"
                value={datos.checksubsanable}
                checked={datos.checksubsanable}
                onChange={(e) => handlechangecheck(e, datos, index, props.postulacion)}
              >
                Subsanable
              </Checkbox>
            ) : null}
            <Checkbox
              className="font-color-4B4B4B"
              name="checkaceptar"
              value={datos.checkaceptar}
              checked={datos.checkaceptar}
              onChange={(e) => handlechangecheck(e, datos, index, props.postulacion)}
            >
              Aceptar
            </Checkbox>

            <Checkbox
              className="font-color-4B4B4B"
              name="checkrechazado"
              value={datos.checkcancelar}
              checked={datos.checkcancelar}
              onChange={(e) => handlechangecheck(e, datos, index, props.postulacion)}
            >
              Rechazar
            </Checkbox>
          </>
        );
      },
    },
  ];
  const handlechangecheck = (e: any, datos: any, index: number, postulacion: PostulacionBepsModel) => {
    let todosJSON = JSON.parse(JSON.stringify(props.allpostulaciones));
    for (var i in todosJSON) {
      //console.log(todosJSON[i].id_postulacion);
      if (todosJSON[i].id_postulacion === postulacion.id_postulacion) {
        if (e.target.name === "checksubsanable") {
          props.postulacion.documentos_administrativos[index].checksubsanable = true;
          props.postulacion.documentos_administrativos[index].checkaceptar = false;
          props.postulacion.documentos_administrativos[index].checkcancelar = false;
          todosJSON[i].documentos_administrativos[index].checksubsanable = true;
          todosJSON[i].documentos_administrativos[index].checkaceptar = false;
          todosJSON[i].documentos_administrativos[index].checkcancelar = false;
        }
        if (e.target.name === "checkaceptar") {
          props.postulacion.documentos_administrativos[index].checksubsanable = false;
          props.postulacion.documentos_administrativos[index].checkaceptar = true;
          props.postulacion.documentos_administrativos[index].checkcancelar = false;
          todosJSON[i].documentos_administrativos[index].checksubsanable = false;
          todosJSON[i].documentos_administrativos[index].checkaceptar = true;
          todosJSON[i].documentos_administrativos[index].checkcancelar = false;
        }
        if (e.target.name === "checkrechazado") {
          props.postulacion.documentos_administrativos[index].checksubsanable = false;
          props.postulacion.documentos_administrativos[index].checkaceptar = false;
          props.postulacion.documentos_administrativos[index].checkcancelar = true;
          todosJSON[i].documentos_administrativos[index].checksubsanable = false;
          todosJSON[i].documentos_administrativos[index].checkaceptar = false;
          todosJSON[i].documentos_administrativos[index].checkcancelar = true;
        }
      }
    }

    return props.setAllPostulaciones(todosJSON);
  };
  return (
    <>
      <Modal
        className="ant-modal-close-x2"
        title={`Propuesta - ${props.postulacion.id_postulacion}`}
        style={{ top: 20 }}
        visible={props.modal}
        onOk={props.AceptarModal}
        onCancel={props.CancelarModal}
        okText={"Aceptar"}
        cancelText={"Cancelar"}
        closable={false}
        closeIcon=""
        width={1400}
        okButtonProps={{
          style: { backgroundColor: "#1faeef", borderRadius: "11px" },
        }}
        maskStyle={{
          backgroundColor: "rgba(31,174,239,0.8)",
        }}
      >
        <Row className="width-100">
          <Col span={24} className="font-family-Montserrat-Regular font-size-13px">
            {props.postulacion.nombre_propuesta}
          </Col>
          <Col span={24} className="font-family-Montserrat-Regular font-size-13px">
            <span className="font-family-Montserrat-SemiBold">Categorias:</span>{" "}
            {props.postulacion.categoria_linea_convocatoria !== null &&
            props.postulacion.categoria_linea_convocatoria !== undefined
              ? props.postulacion.categoria_linea_convocatoria.map((data: any, index: number) => {
                  if (props.postulacion.categoria_linea_convocatoria.length - 1 === index) {
                    return ` ${data.text}`;
                  }
                  return `${data.text}, `;
                })
              : null}
          </Col>
          {/* <Col span={24} className="font-family-Montserrat-Regular font-size-13px">
        <span className="font-family-Montserrat-SemiBold">Tipo participante:</span>{" "}
          {props.postulacion.tipo_participante === "1"
            ? "Persona Natural"
            : props.postulacion.tipo_participante === "2"
            ? "Persona Juridica"
            : props.postulacion.tipo_participante === "3"
            ? "Grupo Conformado"
            : null}
        </Col> */}
          <Col span={24} className="font-family-Montserrat-Regular font-size-13px">
            <label className="font-family-Montserrat-SemiBold">Documentos Técnicos</label>
            <Table
              columns={columnasDocumentaciontecnicaModal}
              locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
              dataSource={props.postulacion.documentos_tecnicos}
            />
          </Col>
          <Col span={24} className="font-family-Montserrat-Regular font-size-13px">
            <label className="font-family-Montserrat-SemiBold">Documentos Administrativos</label>
            <Table
              columns={columnasDocumentacionadministrativaModal}
              locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
              dataSource={props.postulacion.documentos_administrativos}
            />
          </Col>
        </Row>
      </Modal>
      <ModalVisualizarDocumentos
        state={{ documento: "PRUEBAVVV.pdf" }}
        visualizar={modaldocumento}
        setVisualizar={setModalDocumento}
      />
    </>
  );
};
