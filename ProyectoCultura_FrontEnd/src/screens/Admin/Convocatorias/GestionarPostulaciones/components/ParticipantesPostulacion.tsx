import React, { useEffect, useState } from "react";
// styled components
import { Row, Col, Empty, Table } from "antd";
import { Dropdown, Icon } from "semantic-ui-react";
// api services
import apiParticipantes from "../../../../../api/Participantes/api-participantes";
// data select
import { cantidadRegistros } from "../../../../../utils/dataSelectOptions";
// icons
import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { PostulacionModel } from '../../../../../models/PostulacionesModel/postulacion.model';

interface IProps {
  postulacion: PostulacionModel,
}

export const ParticipantesPostulacion: React.FC<IProps> = (props: IProps) => {
  // state
  const [participantes, setParticipantes] = useState<any>([]);
  const [cantidadpáginas, setCantidadPáginas] = useState<number>(10);
  const [totalregistros, setTotalRegistros] = useState<number>(0);
  // const [cantidadRegistros, setCantidadRegistros] = useState<number>(0);
  useEffect(() => {
    consultarParticipantes();
  }, [props.postulacion]);
  //   functions
  const consultarParticipantes = async () => {
    let data = await apiParticipantes.consultarParticipantes(props.postulacion.id_postulacion);
    setTotalRegistros(data.data.length);
    return setParticipantes(data.data);
  };
  const cambiarCantidadPaginas = (e: any, value: any) => {
    return setCantidadPáginas(value);
  };
  //   pagination table
  function itemRenderTable(current: any, type: any, originalElement: any) {
    if (type === "prev") {
      return (
        <span className="border-ant-prev-table font-size-10px">
          <LeftOutlined className="font-color-1FAEEF" style={{ display: "inline-flex", paddingRight: "2px" }} />
          Ant.
        </span>
      );
    }
    if (type === "next") {
      return (
        <span className="border-ant-prev-table font-size-10px">
          Sig.
          <RightOutlined className="font-color-1FAEEF" style={{ display: "inline-flex", paddingLeft: "2px" }} />
        </span>
      );
    }
    return originalElement;
  }
  // columns
  const columns = [
    {
      title: "No.",
      width: 40,
      render: (datos: any, datos2: any, index: number) => {
        return (
          <>
            <span>{index + 1}</span>
          </>
        );
      },
    },
    {
      title: "Nombres y apellidos",
      width: 120,
      render: (datos: any, record: any, index: number) => (
        <div className="row">
          <div
            className="col-12"
          >{`${datos.primer_nombre} ${datos.segundo_nombre} ${datos.primer_apellido} ${datos.segundo_apellido}`}</div>
        </div>
      ),
    },
    {
      title: "Número de documento",
      width: 120,
      render: (datos: any, record: any, index: number) => (
        <div className="row">
          <div className="col-12">{datos.numero_documento}</div>
        </div>
      ),
    },
    {
      title: "Rol",
      width: 120,
      render: (datos: any, record: any, index: number) => (
        <div className="row">
          <div className="col-12">{datos.rol}</div>
        </div>
      ),
    },
  ];
  return (
    <div>
      <div className="body_card pb-0">
      <div className="row">
            <div className="col-12 col-md-6 justify-content-flex-start  order-0 font-size-14px font-family-Montserrat-Regular" style={{ paddingBottom: "0%" }}>
            Lista de participantes
            </div>
            <div className="col-12 col-md-6 d-flex justify-content-md-end justify-content-between align-content-center align-items-center mb-3">
              <div className="d-flex justify-content-end">
                Total: <span className="ps-1 font-color-F28C02">{totalregistros}</span>
              </div>
              <div className="d-flex justify-content-end registos-adminconvocatoria" style={{ width: 200 }}>
                <label className="font-family-Montserrat-Regular  font-size-9px font-color-7E7E7E pe-2 d-flex justify-content-end">
                  Registros por página
                </label>
                <Dropdown
                className="d-flex justify-content-end select-registros-adminconvocatoria no-margin"
                
            defaultValue={cantidadpáginas}
            options={cantidadRegistros}
            icon={<Icon className="font-color-1FAEEF iconos-dropdown-global" name="angle down" />}
            onChange={(e, { value }) => cambiarCantidadPaginas(e, value)}
              />
              </div>
            </div>
          </div>
		  <div className="row">
        <div className="col-12">
          <Table
            style={{ borderTop: "1px solid #C4C4C4" }}
            locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
            pagination={{
              position: ["bottomRight"],
              itemRender: itemRenderTable,
              pageSize: cantidadpáginas,
              hideOnSinglePage: true,
            }}
            dataSource={participantes}
            columns={columns}
            size="small"
            bordered={false}
          />
        </div>
      </div>
		  
          </div>
      
      
    </div>
  );
};
