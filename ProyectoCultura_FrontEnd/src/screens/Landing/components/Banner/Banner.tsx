import React from "react";
// style components
import { Col } from "antd";
// images
import Bannerimg from "../../../../assets/landing/banner 2024.png";
// style
import "./Banner.scss";

export const Banner = () => {
  return (
    <div className="row g-0 container-banner">
      
      <div className="col-12 col-md-6 p-5 justify-content-center  container-letras-banner">
        <span className="font-color-FFFFFF pb-3 font-size-30px font-family-Montserrat-SemiBold titulo-principal-landing">
          Convocatorias de Fomento y Estímulos para el Arte y la Cultura
        </span>
        <span className="font-color-FFFFFF font-family-Montserrat-Regular font-size-19px">
        Encuentra la convocatoria ideal y participa inscribiendo tu propuesta ó postularte como jurado para ayudarnos a elegir las próximas propuestas beneficiarias.
        </span>
      </div>
      <div className="col-12 col-md-6">
        <img className="img-fluid" style={{width: '100%'}} src={Bannerimg} alt={Bannerimg} />
      </div>
    </div>
  );
};
