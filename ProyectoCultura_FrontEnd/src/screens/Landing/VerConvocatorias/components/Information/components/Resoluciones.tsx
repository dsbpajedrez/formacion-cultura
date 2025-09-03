import React, { useEffect, useState } from "react";
// styled components
import { Row, Col, Table, Button, Empty } from "antd";
// models
import { documentosconvocatoriaModel } from "../../../../../../models/ConvocatoriasModel/convocatoria.model";

interface IProps {
  documentos_tenicos: Array<documentosconvocatoriaModel>;
  documentos_generales: Array<documentosconvocatoriaModel>;
}

export const Resoluciones: React.FC<IProps> = (props: IProps) => {
  const columns: any = [
    { title: "Nombre", dataIndex: "tipo_documento", key: "tipo_documento", width: "50%" },
    {
      title: "Descripcion",
      render: (datos: documentosconvocatoriaModel, index: number) => (
        <div className="row">
          <div className="col-12 font-family-Montserrat-Regular font-size-12px">
            {datos.descripcion}
          </div>
          <div className="col-12">
            <Button className="button-azul-ghost">VER</Button>
            <Button className="button-azul-ghost">DESCARGAR</Button>
          </div>
        </div>
      ),
    },
  ];
  const [principalState, setPrincipalState] = useState<any>([]);
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      console.log("object")
      concatenarDatos();
    }
    return () => {
      mounted = false;
    };
  }, []);
  const concatenarDatos = () => {
    let documentos = Object.assign(props.documentos_generales, props.documentos_tenicos);
    console.log(documentos, "estos son los documentos", props.documentos_generales, props.documentos_tenicos);
    let resoluciones = documentos.filter((data) => data.tipo_documento === "Resolución");
    return setPrincipalState(resoluciones);
  };
  return (
    <div>
      <Table
        locale={{
          emptyText: <Empty description="No hay resoluciones para esta convocatoria" style={{ padding: "1%" }} />,
        }}
        columns={columns}
        dataSource={principalState}
        className="tabla-information-anexos"
      />
    </div>
  );
};
