import React, {useContext} from "react";
// styled components
import { Row, Col, Table, Form, Button, Radio, Dropdown, Menu, Empty } from "antd";
import {TemplateContext} from "../../../../utils/template_context";

export const GestionConvocatorias = () => {
  const context = useContext(TemplateContext);
  // colores estados
  const coloresEstado: any = { Abierta: "#21BA45", "En proceso": "#EFC236", Cerrada: "#9F0505" };
  // menu
  const DropdownMenu = (datos: any) => {
    return (
      <Menu>
        <Menu.Item key="1">Información General</Menu.Item>
        <Menu.Item key="2">Cronograma</Menu.Item>
        <Menu.Item key="3">Doc. administrativos</Menu.Item>
        <Menu.Item key="4">Doc. técnicos</Menu.Item>
        <Menu.Item key="5">Doc. general</Menu.Item>
      </Menu>
    );
  };
  //  columnas
  const columns: any = [
    {
      title: "No.",
      width: 60,
      dataIndex: "idconvocatorias",
      key: "idconvocatorias",
      fixed: context.device === "md"? "left": false,
    },
    {
      title: "Nombre",
      width: 200,
      dataIndex: "nombre_convocatoria",
      key: "name",
      fixed: context.device === "md"? "left": false,
    },
    {
      title: "Codigo",
      width: 100,
      dataIndex: "codigo",
      key: "codigo",
    },
    {
      title: "Fecha inicio",
      width: 100,
      dataIndex: "fecha_creacion",
      key: "fecha_creacion",
    },
    {
      title: "Estado",
      width: 100,
      dataIndex: "estado",
      key: "estado",
      render: (datos: string) => <span style={{ color: coloresEstado[datos], marginLeft: "0" }}>{datos}</span>,
    },
    {
      title: () => "Publicada",
      width: 150,
      key: "publicada",
      render: (datos: any, index: any) => (
        <Form.Item label="¿Seudónimos? - opcional">
          <Radio.Group name="pseudonimo" value={datos.publicada}>
            <Radio value={true}>Sí</Radio>
            <Radio value={false}>No</Radio>
          </Radio.Group>
        </Form.Item>
      ),
    },
    {
      title: "Entidad",
      width: 150,
      dataIndex: "entidad",
      key: "entidad",
    },
    {
      title: "Linea estratégica",
      width: 169,
      dataIndex: "linea_estrategica",
      key: "linea_estrategica",
    },
    {
      title: "Creado por",
      width: 169,
      dataIndex: "usuario_creacion",
      key: "usuario_creacion",
    },
    {
      title: () => (
        <Row>
            <Col span={24}>Acciones</Col>
            <Col>Ver</Col>
            <Col>Editar</Col>
            <Col>Eliminar</Col>
        </Row>
      ),
      width: 100,
      key: "operations",
      fixed: context.device === "lg"? "right": false,
      render: (datos: any) => (
        <div className="controls">
          <Button className="botones-acciones" icon="eye" />
          <Dropdown.Button
            // onClick={(e) => abrirEditar("cronograma", datos)}
            overlay={() => DropdownMenu(datos)}
            className="button-ant-ant"
            // icon={<Icon name="pencil" />}
          />
          <Button
            className="botones-acciones boton-borrar-adminconvocatorias"
            icon="trash alternate outline"
            // onClick={(e) => abrirmodalEliminar(e, datos)}
          />
        </div>
      ),
    },
  ];
  return (
    <div>
      <Row className="width-100">
        <Col span={24}></Col>
      </Row>
      <Row>
        <Col span={24}>
          <Table locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }} columns={columns} size="large" bordered={false} />
        </Col>
      </Row>
    </div>
  );
};
