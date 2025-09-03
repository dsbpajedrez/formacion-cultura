import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Col, Empty, Row, Table } from "antd";
import moment from "moment";
import {useContext, useEffect, useState} from "react";
import { Dropdown as DropdownSemantic, Icon } from "semantic-ui-react";
import apiJurados from "../../../api/Jurados/api-jurados";
import apiRolesPermisos from "../../../api/Roles/api-roles-permisos";
import { useMaestras } from "../../../hooks/useMaestras";
import { cantidadRegistros } from "../../../utils/dataSelectOptions";
import {TemplateContext} from "../../../utils/template_context";
import getStorageUser from "../../../middlewares/GetStorageUser";
import { ReactComponent as IconFlechareg } from "../../../assets/flecha_reg.svg";

export const HistorialEvaluación = () => {
  const [cantidadPáginas, setCantidadPáginas] = useState(10);
  const { lineaConvocatorias, obtenerLineaConvocatorias } = useMaestras();
   const context = useContext(TemplateContext);
  const mostrarProyectos = (e: any, value: any) => {
    return setCantidadPáginas(value);
  };
  const columns: any = [
    {
      title: <span className="as_tbl_hd">No.</span>,
      width: 30,
      render: (data: any, data2: any, index: number) => {
        return <span>{index + 1}</span>;
      },
      fixed: context.device === "md" ? "left" : false,
    },
    {
      title: <span className="as_tbl_hd">Nombre proyecto</span>,
      width: 100,
      dataIndex: "nombre_propuesta",
      key: "nombre_propuesta",
    },
    {
      title: <span className="as_tbl_hd">Nota Final</span>,
      width: 100,
      dataIndex: "nota_final",
      key: "nota_final",
    },
    {
      title: <span className="as_tbl_hd">Código</span>,
      width: 100,
      dataIndex: "radicado",
      key: "radicado",
    },
    {
      title: <span className="as_tbl_hd">Linea </span>,
      render: (data: any) => {
        let convocatoria: any = lineaConvocatorias.find(
          (x: any) => x.id == data.linea_convocatoria
        );
        if (convocatoria) {
          return <span>{convocatoria.nombre}</span>;
        }
      },
      width: 100,
    },
    {
      title: <span className="as_tbl_hd">Categoria</span>,
      width: 100,
      render: (data: any) => {
        if (data !== undefined) {
          if (data.categoria_linea_convocatoria !== null) {
            if (data.categoria_linea_convocatoria.length > 0) {
              return <span>{data.categoria_linea_convocatoria[0].text}</span>;
            }
          }
          return <span>Sin categorias</span>;
        }
      },
    },
    {
      title: <span className="as_tbl_hd">Fecha act.</span>,
      // dataIndex: "fechaact",
      key: "4",
      width: 100,
      render: (data: any) => {
        if (data.fecha_actualizacion) {
          return (
            <span>{moment(data.fecha_actualizacion).format("DD/MM/YYYY")}</span>
          );
        }
        return <span></span>;
      },
    },
  ];
  const [proyectos, setProyectos] = useState([]);
  const getHistorial = async () => {
    try {
      const user = getStorageUser()
      const { data } = await apiJurados.obtenerHistorialJurado(user.documento);
      setProyectos(data);
    } catch (error) {
      console.log(error);
    }
  };
  useEffect(() => {
    let mounted = true;
    if (mounted) {
      getHistorial();
      obtenerLineaConvocatorias();
    }
    return () => {
      mounted = false;
    };
  }, []);
  function itemRenderTable(current: any, type: any, originalElement: any) {
    if (type === "prev") {
      return (
        <span className="border-ant-prev-table font-size-10px">
          <LeftOutlined
            className="font-color-1FAEEF"
            style={{ display: "inline-flex", paddingRight: "2px" }}
          />
          Ant.
        </span>
      );
    }
    if (type === "next") {
      return (
        <span className="border-ant-prev-table font-size-10px">
          Sig.
          <RightOutlined
            className="font-color-1FAEEF"
            style={{ display: "inline-flex", paddingLeft: "2px" }}
          />
        </span>
      );
    }
    return originalElement;
  }
  console.log(proyectos);
  return (
    <div className="row mt-4">
      <div className="col-12 font-size-18px text-start font-family-Montserrat-Regular">
        <span className="font-family-Montserrat-SemiBold">
          A continuación se listarán los proyectos que ya han sido evaluados.
        </span>{" "}
      </div>
      <div className="col-12 mt-3">
        <div className="row-shadow2 ms-1">
          <div className="row">
            <div className="col-12 justify-content-start text-start col-md-6 pb-2 font-size-14px font-family-Montserrat-SemiBold">
              Historial
            </div>
            <div className="col-12 col-md-6 pb-2">
              <div className="row g-2">
                <div className="col-10 col-md-10  col-xl-10 col-xxl-11 d-flex justify-content-end align-content-center">
                  <span className="pe-4 col d-flex justify-content-md-end">
                    Total :{" "}
                    <span className="font-color-F28C02">
                      {proyectos?.length}
                    </span>
                  </span>
                  <span className="d-flex flex-nowrap pt-1 justify-content-end font-family-Montserrat-Regular font-size-9px font-color-7E7E7E">
                    Registros por página
                  </span>
                </div>
                <div className="col-2 col-md-2 col-xl-2 col-xxl-1 justify-content-between">
                  <DropdownSemantic
                    fluid
                    className="select-registros-adminconvocatoria no-margin"
                    defaultValue={cantidadPáginas}
                    options={cantidadRegistros}
                    icon={<IconFlechareg/>
                    }
                    onChange={(e, { value }) => mostrarProyectos(e, value)}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-12">
            <Table
              columns={columns}
              style={{ borderTop: "1px solid #C4C4C4" }}
              locale={{
                emptyText: (
                  <Empty
                    description="No se han diligenciados datos para está sección"
                    style={{ padding: "50px" }}
                  />
                ),
              }}
              pagination={{
                position: ["bottomRight"],
                itemRender: itemRenderTable,
                pageSize: cantidadPáginas,
              }}
              dataSource={proyectos}
              scroll={{ x: "calc(590px + 50%)", y: 340 }}
              size="small"
              rowClassName={(record, index) =>
                index % 2 === 0 ? "table-row-dark" : "table-row-light"
              }
              bordered={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
