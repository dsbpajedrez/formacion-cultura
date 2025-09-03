import React, { useState } from "react";
// styled components
import { Row, Col, Table, Modal, Empty, Button, Checkbox, Tabs } from "antd";
// models
import { PostulacionModel } from "../../../../../models/PostulacionesModel/postulacion.model";
// icons
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
// components
import { InformacionPostulacion } from "./InformacionPostulacion";
import { ParticipantesPostulacion } from "./ParticipantesPostulacion";

interface IProps {
  modal: boolean;
  AceptarModal: any;
  CancelarModal: any;
  postulacion: PostulacionModel;
  descargarArchivo: any;
  setAllPostulaciones: any;
  allpostulaciones: any;
  isBeps?: boolean;
  lineasConvocatoria: any;
  setCountSubsanable?: any;
  countSubsanable?: any;
  setIdPostulacion?: any;
  idPostulacion?: any;
  setObservaciones?: any;
  observaciones?: any;
}

export const ModalVerPropuesta: React.FC<IProps> = (props: IProps) => {
  // pagination table
  function itemRenderTable(current: any, type: any, originalElement: any) {
    if (type === "prev") {
      return (
        <span className="border-ant-prev-table font-size-10px">
          <LeftOutlined className="font-color-1FAEEF" style={{ display: "inline-flex", paddingRight: "2px" }} />
          Ant.
        </span>
      );
    }
    if (type === "next") {
      return (
        <span className="border-ant-prev-table font-size-10px">
          Sig.
          <RightOutlined className="font-color-1FAEEF" style={{ display: "inline-flex", paddingLeft: "2px" }} />
        </span>
      );
    }
    return originalElement;
  }


  return (
    <>
      <Modal
        className="ant-modal-close-x2"
        title={`${props.postulacion.nombre_propuesta !== null ? props.postulacion.nombre_propuesta  : props.postulacion.radicado}`}
        style={{ top: 50 }}
        visible={props.modal}
        onCancel={props.CancelarModal}
        afterClose={() => {
          props.setCountSubsanable(0);
        }}
        closeIcon="X"
        width={1400}
        footer={[
          <Button key="b_cancelar_modal_ver_prop1" className="button-gray-ghost" onClick={props.CancelarModal}>
            Cancelar
          </Button>,
          <Button key="b_aceptar_modal_ver_prop1" className="button-azul-radius" onClick={() => {
            props.AceptarModal(props.observaciones, props.countSubsanable, props.setObservaciones)
          }}>
            Guardar propuesta
          </Button>,
        ]}
        bodyStyle={{
          padding: 0,
        }}
        maskStyle={{
          backgroundColor: "rgba(31,174,239,0.8)",
          borderRadius: "6px",
        }}
      >
        <Tabs defaultActiveKey="1" className="height-100 width-100 tabs-modal-postulaciones">
          <Tabs.TabPane tab="Información" key="1" className="height-100 font-size-14px font-family-Montserrat-Regular">
            <InformacionPostulacion
              postulacion={props.postulacion}
              setAllPostulaciones={props.setAllPostulaciones}
              allpostulaciones={props.allpostulaciones}
              descargarArchivo={props.descargarArchivo}
              isBeps={props.isBeps}
              lineasConvocatoria={props.lineasConvocatoria}
              setCountSubsanable={props.setCountSubsanable}
              countSubsanable={props.countSubsanable}
              setIdPostulacion={props.setIdPostulacion}
              idPostulacion={props.idPostulacion}
              setObservaciones={props.setObservaciones}
              observaciones={props.observaciones}
            />
          </Tabs.TabPane>
          {props.isBeps ? null :
            <Tabs.TabPane
              tab="Participantes"
              key="2"
              className="height-100 font-size-14px font-family-Montserrat-Regular"
            >
              <ParticipantesPostulacion postulacion={props.postulacion} />
            </Tabs.TabPane>
          }
        </Tabs>
      </Modal>
    </>
  );
};
