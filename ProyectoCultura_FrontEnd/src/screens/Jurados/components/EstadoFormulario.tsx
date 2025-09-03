import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useGestionarJurados } from "../../../hooks/useGestionarJurados";
import { RootState } from "../../../redux/reducers/index";
import { Col, Row, Button } from "antd";
import { CheckCircleOutlined } from "@ant-design/icons";
import { idJurados, menuJuradoAction } from '../../../redux/actions/juradosAction';
import { useNavigate } from "react-router-dom";
import apiRolesPermisos from "../../../api/Roles/api-roles-permisos";
import getStorageUser from "../../../middlewares/GetStorageUser"

export const EstadoFormularioComponent = () => {
  const [user1, setUser1] = useState<any>({});
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const participante = useSelector((state: RootState) => state.participantes);
  const { jurado, consultarJuradoNumeroDocumento } = useGestionarJurados();
  console.log(jurado)
  const getUser = async () => {
    const user = getStorageUser()
    setUser1(user);
    return user;
  }
  useEffect(() => {
    getUser();
    consultarJuradoNumeroDocumento(user1.documento);
  }, []);

  const editarFormulario = (url: string) => {
    dispatch(idJurados(jurado.id_jurado));
    dispatch(menuJuradoAction(true));

    switch (url) {
      case "datos_personales":
        navigate("/usuario/Registrarjurado");
        break;
      case "areas_conocimientos":
        navigate("/usuario/categorias");
        break;
      case "agregar_experiencia_jurado":
        navigate("/usuario/agregarExperienciaJurado");
        break;
      case "publicaciones":
        navigate("/usuario/Publicaciones");
        break;
      case "reconocimientos":
        navigate("/usuario/Reconocimientos");
        break;
      case "experiencias_profesionales":
        navigate("/usuario/agregarExperienciaProfesionalJurado");
        break;
      case "educacion_no_formal":
        navigate("/usuario/educacionNoFormal");
        break;
      case "educacion_formal":
        navigate("/usuario/educacionFormal");
        break;
      default:
        break;
    }
  };

  return (
    <div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Datos personales
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          <Button className="button-azul-ghost" onClick={(e) => editarFormulario("datos_personales")}>
            Editar
          </Button>
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Áreas de conocimiento
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          <Button className="button-azul-ghost" onClick={(e) => editarFormulario("areas_conocimientos")}>
            Editar
          </Button>
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Educación formal
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          {jurado.educacion_formal !== null && jurado.educacion_formal.length > 0 ? (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("educacion_formal")}>
                Editar
              </Button>
            </>
          ) : (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("educacion_formal")}>
                Agregar
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Educación no formal
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          {jurado.educacion_no_formal !== null && jurado.educacion_no_formal.length > 0 ? (
            <>
              <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
            </>
          ) : (
            <span className="font-family-Montserrat-Regular font-size-12px">
              Formulario opcional no agregaste información
            </span>
          )}
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          {jurado.educacion_no_formal !== null && jurado.educacion_no_formal.length > 0 ? (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("educacion_no_formal")}>
                Editar
              </Button>
            </>
          ) : (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("educacion_no_formal")}>
                Agregar
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Experiencia profesional
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          {jurado.experiencias_profesionales !== null && jurado.experiencias_profesionales.length > 0 ? (
            <>
              <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
            </>
          ) : (
            <span className="font-family-Montserrat-Regular font-size-12px">
              Formulario opcional no agregaste información
            </span>
          )}
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          {jurado.experiencias_profesionales !== null && jurado.experiencias_profesionales.length > 0 ? (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("experiencias_profesionales")}>
                Editar
              </Button>
            </>
          ) : (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("experiencias_profesionales")}>
                Agregar
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Experiencia como jurado
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          {jurado.experiencias !== null && jurado.experiencias.length > 0 ? (
            <>
              <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
            </>
          ) : (
            <span className="font-family-Montserrat-Regular font-size-12px">
              Formulario opcional no agregaste información
            </span>
          )}
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          {jurado.experiencias !== null && jurado.experiencias.length > 0 ? (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("agregar_experiencia_jurado")}>
                Editar
              </Button>
            </>
          ) : (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("agregar_experiencia_jurado")}>
                Agregar
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Publicaciones
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          {jurado.publicaciones !== null && jurado.publicaciones.length > 0 ? (
            <>
              <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
            </>
          ) : (
            <span className="font-family-Montserrat-Regular font-size-12px">
              Formulario opcional no agregaste información
            </span>
          )}
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          {jurado.publicaciones !== null && jurado.publicaciones.length > 0 ? (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("publicaciones")}>
                Editar
              </Button>
            </>
          ) : (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("publicaciones")}>
                Agregar
              </Button>
            </>
          )}
        </div>
      </div>
      <div className="row" style={{ borderBottom: "1px solid #DEDEDF", marginBottom: "8px", marginTop: "8px" }}>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          Reconocimientos
        </div>
        <div className="col-12 col-md-5 font-family-Montserrat-Regular font-size-12px">
          {jurado.reconocimientos !== null && jurado.reconocimientos.length > 0 ? (
            <>
              <CheckCircleOutlined className="font-color-00904C font-size-16px" /> Completado
            </>
          ) : (
            <span className="font-family-Montserrat-Regular font-size-12px">
              Formulario opcional no agregaste información
            </span>
          )}
        </div>
        <div className="col col-md-2 d-flex justify-content-end text-end">
          {jurado.reconocimientos !== null && jurado.reconocimientos.length > 0 ? (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("reconocimientos")}>
                Editar
              </Button>
            </>
          ) : (
            <>
              <Button className="button-azul-ghost" onClick={(e) => editarFormulario("reconocimientos")}>
                Agregar
              </Button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
