import React from "react";
import { Row, Col, Button } from "antd";
import { useNavigate } from "react-router";

export const InscribirButtonJurado = () => {
  const navigate = useNavigate();
  return (
    <div className="row mt-4">
      <div className="col-12 justify-content-center">
        <div className="width-100 justify-content-center">
          <div className="justify-content-center">
            <Button className="button-azul-radius" onClick={() => navigate("/usuario/Registrarjurado")}>
              Inscribir hoja de vida
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};
