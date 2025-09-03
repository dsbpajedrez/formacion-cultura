import React, { useEffect, useState } from "react";
// styled components
import { Row, Col, Table, Button, Empty } from "antd";
// models
import { documentosconvocatoriaModel } from "../../../../../../models/ConvocatoriasModel/convocatoria.model";
// hooks
import { useGestionarPostulaciones } from "../../../../../../hooks/useGestionarPostulaciones";

interface IProps {
  documentos_tenicos: Array<documentosconvocatoriaModel>;
  documentos_generales: Array<documentosconvocatoriaModel>;
}

export const Formatos: React.FC<IProps> = (props: IProps) => {
  const { descargarArchivo } = useGestionarPostulaciones();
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
            <Button className="button-azul-ghost" onClick={() => descargarArchivo(datos.url_documento)}>
              DESCARGAR
            </Button>
          </div>
        </div>
      ),
    },
  ];
  const [formatos, setFormatos] = useState<any>([]);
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
    let documentos = Object.assign(props.documentos_generales, props.documentos_tenicos);
    let formatosfilter = documentos.filter((data) => data.tipo_documento === "Formato");
    return setFormatos(formatosfilter);
  };
  return (
    <div>
      <Table
        locale={{
          emptyText: <Empty description="No hay formatos para esta convocatoria" style={{ padding: "1%" }} />,
        }}
        columns={columns}
        dataSource={formatos}
        className="tabla-information-anexos"
      />
    </div>
  );
};
