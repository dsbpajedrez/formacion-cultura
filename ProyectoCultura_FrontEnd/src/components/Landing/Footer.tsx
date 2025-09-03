import React from "react";
// Style components
import { Row, Col, Image } from "antd";
// Images
import EscudoAlcaldiaBlanco from "./../../assets/landing/logo3.png";
import GOVCO from "./../../assets/landing/Logo.png";
import Logo2 from "./../../assets/landing/logo2.png";
// styles
import "./Footer.scss";

interface IProps {
  className?: string;
}

export const Footer: React.FC<IProps> = (props: IProps) => {
  return (
    <Row className={`container-footer mt-5 ${props.className ? props.className : ""}`}>
      <div className="container-fluid2 mt-auto">
        <div className="row d-flex flex-row justify-content-between align-content-center align-items-center">
          <div className="col-12 col-md-6 pt-2 pb-2 d-flex justify-content-start align-content-center align-items-center">
            <div className="d-flex justify-content-start pe-3">
                <Image src={EscudoAlcaldiaBlanco} className="img-fluid" preview={false} style={{ maxHeight:"30px"}} />
            </div>
            <div className="justify-content-start pe-3 align-content-center align-items-center">
                <div className="font-size-14px text-white font-family-Montserrat-Regular text-nowrap">
                Alcaldía de Medellín
                </div>
            </div>
            <div className="d-flex">
                <a href="https://www.colombia.co/"><Image src={Logo2} className="img-fluid" preview={false} style={{ maxHeight:"30px"}} /></a>
            </div>
            <div className="d-flex ps-3 pe-3">
              <a href="https://www.gov.co"><Image src={GOVCO} className="img-fluid" preview={false} style={{ maxHeight:"30px"}}/></a>
            </div>
          </div>
          <div className="col-12 col-md-6 d-flex justify-content-md-end pt-2 pb-2 align-content-center align-items-center">
            <div className="d-flex justify-content-end font-size-14px font-family-Montserrat-Regular">
              <a className="text-white font-family-Montserrat-Regular text-nowrap" href="https://www.gov.co">Conoce GOV.CO aquí</a>
            </div>
          </div>
        </div>
      </div>
    </Row>
  );
};
