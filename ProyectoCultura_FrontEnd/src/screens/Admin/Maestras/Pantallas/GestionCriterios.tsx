import {
  DeleteOutlined,
  EditOutlined,
  LeftOutlined,
  RightOutlined,
  SearchOutlined,
} from "@ant-design/icons";
import { Button, Col, Empty, Input, Row, Select, Table } from "antd";
import { useContext, useEffect, useState } from "react";
import { Icon } from "semantic-ui-react";
import apiMaestras from "../../../../api/Maestras/api-maestras";
import { BreadCrumbAdmin } from "../../../../components/Administrador/Breadcrumb/Breadcrumb";
import { useGestionCriterios } from "../../../../hooks/useGestionCriterios";
import { Criterios } from "../../../../models/Maestras/maestras.model";
import { cantidadRegistros } from "../../../../utils/dataSelectOptions";
import { openNotification } from "../../../../utils/Notifactions";
import "./GestionAreas.scss";
import { ModalCriterios } from "./ModalCriterios";
import { TemplateContext } from "../../../../utils/template_context";

export const GestionCriterios = () => {
  const {
    cantidadpaginas,
    cambiarCantidadPaginas,
    obtenerCriterios,
    criterios,
    datosActuales,
    setDatosActuales,
  } = useGestionCriterios();
  const context = useContext(TemplateContext);

  const searchFilter = async (e: any) => {
    if (e.target.value !== "" && e.target.value.length > 2) {
      const { data: filtrados } = await apiMaestras.searchCriteria(
        e.target.value
      );
      // let filtrados = datosActuales.filter((c : Criterios) => c.nombre.toLowerCase().includes(e.target.value.toLowerCase()));
      setDatosActuales(filtrados);
    } else {
      setDatosActuales(criterios);
    }
  };

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      obtenerCriterios();
    }
    return () => {
      mounted = false;
    };
  }, []);

  const columns: any = [
    {
      title: "No.",
      width: 10,
      key: "idx",
      fixed: context.device === "md" ? "left" : false,
      render: (datos: any, record: any, index: number) => (
        <div>{index + 1}</div>
      ),
    },
    {
      title: "Criterio",
      key: "nombre",
      dataIndex: "nombre",
      fixed: context.device === "md" ? "left" : false,
      width: 2000,
    },
    {
      title: (
        <div>
          <div className="titleAcciones">Acciones</div>
          <div className="controls">
            <div className="background-color-FFFFFF line-height-0 font-family-Montserrat-Regular font-size-9px font-color-707070">
              Editar
            </div>
            <div className="background-color-FFFFFF line-height-0 font-family-Montserrat-Regular font-size-9px font-color-707070">
              Eliminar
            </div>
          </div>
        </div>
      ),
      key: "actions",
      width: 150,
      fixed: context.device === "lg" ? "right" : false,
      render: (datos: Criterios) => (
        <div className="controls">
          <EditOutlined onClick={() => editCriterio(datos)} />
          <DeleteOutlined onClick={() => deleteCriterio(datos)} />
        </div>
      ),
    },
  ];

  const [isEdit, setIsEdit] = useState(false);
  const [datos, setDatos] = useState<Criterios>({
    nombre: "",
  });

  const [openModal, setOpenModal] = useState(false);
  const editCriterio = (datos: Criterios) => {
    setOpenModal(true);
    setIsEdit(true);
    setDatos(datos);
  };

  const crearCriterio = () => {
    setOpenModal(true);
    setIsEdit(false);
  };

  const deleteCriterio = async (datos: Criterios) => {
    try {
      const resp = await apiMaestras.eliminarCriterio(datos.id);
      if (!resp.ok) {
        return openNotification({
          titulo: "Error",
          descripcion: resp.message,
          placement: "bottomRight",
        });
      }
      obtenerCriterios();
    } catch (error) {
      console.log(error);
    }
  };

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

  const routes = [
    { nombre: "Administración" },
    { nombre: "Gestionar maestras" },
    { nombre: "Jurados", to: "/administrador/gestionMaestrasJurados" },
    { nombre: "Criterios de evaluación" },
  ];

  return (
    <div className="background-color-F7FBFF height-100">
      <BreadCrumbAdmin routes={routes} />
      <div className="container-fluid ps-md-4 pe-md-4 main-c2">
        <div className="d-flex justify-content-between title_out_card pe-0">
          <div className="font-family-Montserrat-SemiBold font-size-14px">
            Gestionar Criterios de evaluación
          </div>
          <div className="d-flex justify-content-end align-items-center">
            <Button
              className="no-margin button-azul-ghost justify-content-end"
              onClick={crearCriterio}
            >
              Crear
              <Icon className="ps-2" size="large" name="plus circle" />
            </Button>
          </div>
        </div>

        <div className="sombra_card" style={{ marginBottom: "50px" }}>
          <div className="body_card">
            <div className="row">
              <div className="col-12 col-md-6 justify-content-flex-start  order-0 font-size-14px font-family-Montserrat-Regular">
                Lista de áreas y categorías
              </div>
              <div className="col-12 col-md-6 d-flex justify-content-md-end justify-content-between align-content-center align-items-center mb-3">
                <div className="d-flex justify-content-end pe-3">
                  <div>
                    Total:{" "}
                    <span className="font-color-F28C02 ">
                      {datosActuales.length}
                    </span>
                  </div>
                </div>

                <div className="d-flex justify-content-end align-content-center registos-adminconvocatoria">
                  <div className="registros__paginas d-flex align-items-center align-content-center">
                    <span className="span__registros font-family-Montserrat-Regular  font-size-9px font-color-7E7E7E pe-2">
                      Registros por página
                    </span>
                    <span className="select_paginador">
                      <Select
                        defaultValue={10}
                        className="select__pag ant-select ant-select-enabled ant-select-sm"
                        onChange={(e, { value }: any) =>
                          cambiarCantidadPaginas(e, value)
                        }
                      >
                        {cantidadRegistros.map(({ text, value },i) => (
                          <Select.Option key={i} value={value}>{text}</Select.Option>
                        ))}
                      </Select>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-12">
              <div className="row">
                <div className="col">
                  <Table
                    locale={{
                      emptyText: (
                        <Empty
                          description="No se han diligenciados datos para está sección"
                          style={{ padding: "50px" }}
                        />
                      ),
                    }}
                    columns={columns}
                    dataSource={datosActuales}
                    style={{ borderTop: "1px solid #C4C4C4" }}
                    size="small"
                    bordered={false}
                    pagination={{
                      position: ["bottomRight"],
                      itemRender: itemRenderTable,
                      pageSize: cantidadpaginas,
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <ModalCriterios
          openModal={openModal}
          setOpenModal={setOpenModal}
          isEdit={isEdit}
          criterios={criterios}
          obtenerCriterios={obtenerCriterios}
          datos={datos}
          setDatos={setDatos}
        />
      </div>
    </div>
  );
};
