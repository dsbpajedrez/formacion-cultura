import React, { useEffect, useState } from "react";
// styled components
import { Row, Col, Table, Button, Empty } from "antd";
// models
import { documentosconvocatoriaModel } from "../../../../../../models/ConvocatoriasModel/convocatoria.model";

interface IProps {
  documentos_tenicos: Array<documentosconvocatoriaModel>;
  documentos_generales: Array<documentosconvocatoriaModel>;
}

export const Informes: React.FC<IProps> = (props: IProps) => {
  const columns: any = [
    { title: "Aviso", dataIndex: "tipo_documento", key: "tipo_documento", width: "50%" },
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
  const [informes, setInformes] = useState<any>([]);
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      concatenarDatos();
    }
    return () => {
      mounted = false;
    };
  }, []);
  const concatenarDatos = () => {
    let doc_gen = props.documentos_generales.map((data) => data);
    let doc_tec = props.documentos_tenicos.map((data) => data);
    let documentos = Object.assign(doc_gen, doc_tec);
    let informesfilter = documentos.filter((data) => data.tipo_documento === "Informes");
    console.log(informes, "estos son los informes");
    return setInformes(informesfilter);
  };
  return (
    <div>
      <Table
        locale={{
          emptyText: <Empty description="No hay informes o avisos para esta convocatoria" style={{ padding: "1%" }} />,
        }}
        columns={columns}
        dataSource={informes}
        className="tabla-information-anexos"
      />
    </div>
  );
};
