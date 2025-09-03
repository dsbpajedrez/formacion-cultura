import React, { useContext, useEffect } from "react";
import { Col, Image, Row } from "antd";
import LoginImage from "../../assets/landing/Banner20240122.jpg";
import "./login.style.scss";
import getStorageUser from "../../middlewares/GetStorageUser"

// Components Login
import { FormLogin } from "./components/FormLogin/form.view";
import { HeaderLogin } from "./components/HeaderLogin/header.view";
import { useNavigate, useParams } from "react-router-dom";
import apiRolesPermisos from "../../api/Roles/api-roles-permisos";
import { TemplateContext } from "../../utils/template_context";

export const Login = () => {
  const { screen, id } = useParams();
  const navigate = useNavigate();
  const context = useContext(TemplateContext)

  const existToken = async() => {
    try {
      if(localStorage.user ){
        const user = getStorageUser()
        if( user.role_id < 3  ) {
          navigate("/administrador")
        } else {
          navigate("/usuario")
        }
      }
    } catch (error) {
      console.log(error)
    }
  }

  // useEffect(() => {
  //   let mounted = true;
  //   if(mounted ){
  //     existToken();
  //   }
  //   return () => {
  //     mounted = true
  //   }
  // }, [])

  return (
    <div className="container-fluid2 p-0 d-flex justify-content-center vh-100">
    <div className="row">
      <div className="d-none d-lg-block col-lg-6">
        <Image 
          src={LoginImage}
          alt="Imagen Login"
          height={"100%"}
          preview={false}
        />
      </div>
      <div className="col-12 col-lg-6 container-form-login height-100">
        <HeaderLogin />
        <FormLogin screen={screen} id={id} />
      </div>
    </div>
    </div>
  );
};
