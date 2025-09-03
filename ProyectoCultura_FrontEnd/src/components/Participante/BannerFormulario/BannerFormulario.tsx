import React, { useEffect, useState } from "react";

import { Row, Col, Image, Typography } from "antd";
// models
import { Convocatoria } from "../../../models/ConvocatoriasModel/convocatoria.model";
import apiMaestras from "../../../api/Maestras/api-maestras";
// images
import Imageconvocatoria from "../../../assets/landing/Logo Convocatorias2024.png";
import { useNavigate } from "react-router-dom"

interface IProps {
  convocatorias: Convocatoria;
}

export const Banner: React.FC<IProps> = (props: IProps) => {
  const [LineasConvocatorias, setLineasConvocatorias] = useState([]);

  const getLineasConvocatorias = async () => {
    const data = await apiMaestras.obtenerLineaConvocatoria();
    setLineasConvocatorias(data);
  }
  const getFilterLineaConvocatoria = (idLineaConvocatoria: number) => {
    const valueFilter = LineasConvocatorias.filter((x) => x.id === idLineaConvocatoria);
    if (valueFilter[0] !== undefined && valueFilter[0].nombre !== undefined) return valueFilter[0].nombre;
  }
  useEffect(() => {
    getLineasConvocatorias();
  }, [])

  getFilterLineaConvocatoria(props.convocatorias.linea_convocatoria)

  const navigate = useNavigate()
  const redirect = () => { return navigate("/") }
  return (
    <Row className="container-background-participantes">
      <Row className="subcontainer-background-participantes">
        <Col span={2} style={{ marginLeft: "16px", marginTop: "1.6%", marginBottom: "1.6%" }}>
          <Image onClick={redirect} preview={false} src={Imageconvocatoria} />
        </Col>
        <Col span={10} style={{ display: "flex", alignItems: "center", paddingLeft: "5%" }}>
          <Row gutter={[0, 8]}>
            <Col span={24} className="font-family-Montserrat-Regular font-size-18px font-color-FFFFFF">
              {props.convocatorias.nombre_convocatoria}
            </Col>
            <Col span={24} className="font-family-Montserrat-Thin font-size-10px font-color-FFFFFF">
              {getFilterLineaConvocatoria(props.convocatorias.linea_convocatoria) !== undefined ? `${getFilterLineaConvocatoria(props.convocatorias.linea_convocatoria)}` : ""}
            </Col>
            <Col span={24} className="font-family-Montserrat-Thin font-size-10px font-color-FFFFFF">
              <span className="no-margin font-family-Montserrat-Bold">ESTADO CONVOCATORIA:</span> Abierta
            </Col>
            <Col span={12} className="font-family-Montserrat-Thin font-size-10px font-color-FFFFFF">
              <span className="no-margin font-family-Montserrat-Bold">FECHA INICIO:</span>{" "}
              {props.convocatorias.fechas !== null && props.convocatorias.fechas.length > 0
                ? props.convocatorias.fechas[0].valormin
                : props.convocatorias.fecha_creacion}
            </Col>
            <Col span={12} className="font-family-Montserrat-Thin font-size-10px font-color-FFFFFF">
              <span className="no-margin font-family-Montserrat-Bold">FECHA CIERRE:</span>{" "}
              {props.convocatorias.fechas !== null && props.convocatorias.fechas.length > 0
                ? props.convocatorias.fechas[1].valormin
                : props.convocatorias.fecha_creacion}
            </Col>
            <Col
              span={24}
              className="font-family-Montserrat-Thin font-size-14px font-color-FFFFFF"
              style={{ color: "#EBD0E2" }}
            >
              {props.convocatorias.descripcion_corta}
            </Col>
          </Row>
        </Col>
      </Row>
    </Row>
  );
};
