import React from "react";
// style component
import { Row, Col, Button } from "antd";
// style
import "./Sticky.style.scss";

interface IProps {
  dobackFunction: Function;
  donextFunction: Function;
}

export const StickyFooter: React.FC<IProps> = (props: IProps) => {
  return (
    <Row className="container-sticky-footer">
      <Col span={12}>
        {/* <Button className="button-blanco-radius" onClick={() => props.dobackFunction()}>
          ATRÁS
        </Button> */}
      </Col>
      <Col span={12} className="justify-content-flex-end">
        <Button className="button-azul-radius" onClick={() => props.donextFunction()}>GUARDAR Y CONTINUAR</Button>
      </Col>
    </Row>
  );
};
