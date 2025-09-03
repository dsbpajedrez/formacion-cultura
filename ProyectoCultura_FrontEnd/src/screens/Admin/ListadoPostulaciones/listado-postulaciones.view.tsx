import { LeftOutlined, RightOutlined, SearchOutlined } from "@ant-design/icons";
import { Row, Col, Table, Empty, Button, Input, Select, Divider } from "antd";
import { useContext, useEffect, useState } from "react";
import { Dropdown, Icon } from "semantic-ui-react";
import { useListadoJurados } from "../../../hooks/useListadoJurados";
import { useMaestras } from "../../../hooks/useMaestras";
import { cantidadRegistros } from "../../../utils/dataSelectOptions";
import { ModalListado } from "./modal-listado.view";
import { TemplateContext } from "../../../utils/template_context";
import { BreadCrumbAdmin } from "../../../components/Administrador/Breadcrumb/Breadcrumb";
import { ReactComponent as FlechaSelect } from "../../../assets/flecha_select.svg";
import { ReactComponent as IconFlechareg } from "../../../assets/flecha_reg.svg";

const { Option } = Select;
export const ListadoPostulaciones = () => {
  const {
    postulaciones,
    setPostulaciones,
    obtenerAllJuradosPago,
    cambiarCantidadPaginas,
    cantidadPaginas,
    coloresEstado,
    obtenerCategoriasConvoicatoria,
    obtenerLineaConvocatoria,
    categoriasLinea,
    // lineaConvocatorias
    filtros,
    setFiltros,
    limpiarFiltros,
    buscarFiltros,
    setTodasLasPostulaciones,
  } = useListadoJurados();

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      // obtenerCategoriasConvoicatoria();
      // obtenerLineaConvocatoria();
      obtenerAllJuradosPago();
    }
    return () => {
      mounted = false;
    };
  }, []);

  const context = useContext(TemplateContext);
  const columns: any = [
    {
      title: "No.",
      width: 40,
      fixed: context.device === "md" ? "left" : false,
      dataIndex: "index",
      key: "index",
    },
    {
      title: "Nombres y apellidos",
      //width: 200,
      fixed: context.device === "md" ? "left" : false,
      dataIndex: "nombre_completo",
      key: "nombre_completo",
    },
    {
      title: "Código",
      //width: 150,
      dataIndex: "codigo",
      key: "codigo",
    },
    {
      title: "Asignados",
      //width: 150,
      // dataIndex: "proyectos",
      key: "proyectos",
      render: (datos: any, record: any, idx: number) => (
        <div>{`${datos.numero_proyectos} ${
          datos.numero_proyectos > 1 ? "Proyectos" : "Proyecto"
        } `}</div>
      ),
    },
    {
      title: "Total",
      //width: 150,
      dataIndex: "total",
      key: "total",
    },
    {
      title: "Estado",
      //width: 150,
      key: "estado",
      render: (datos: any) => {
        return (
          <>
            <span style={{ color: coloresEstado[datos.estado] }}>
              {datos.estado}
            </span>
          </>
        );
      },
    },
    {
      title: "Anexo",
      //width: 150,
      dataIndex: "path_documento",
      key: "path_documento",
    },
    {
      title: () => (
        <Row className="width-100">
          <Col span={24} className="justify-content-center">
            Acciones
          </Col>
        </Row>
      ),
      // width: 90,
      fixed: context.device === "lg" ? "right" : false,
      render: (datos: any) => (
        <>
          <Row className="width-100">
            <Col span={24} className="justify-content-center">
              <Button
                onClick={() => verMas(datos)}
                className="no-margin button-azul-ghost font-family-Montserrat-Medium"
              >
                Ver Más
              </Button>
            </Col>
          </Row>
        </>
      ),
    },
  ];
  const [openModal, setOpenModal] = useState(false);
  const [datos, setDatos] = useState({});
  const verMas = (datos: any) => {
    setOpenModal(true);
    setDatos(datos);
  };
  const itemRenderTable = (current: any, type: any, originalElement: any) => {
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
  };
  const routes = [
    { nombre: "Gestión jurados" },
    { nombre: "Registro de pagos" },
  ];

  return (
    <div className="background-color-F7FBFF h-100">
      <BreadCrumbAdmin routes={routes} />
      <div className="container-fluid ps-md-4 pe-md-4 main-c6">
        <div className="title_out_card font-family-Montserrat-SemiBold font-size-14px">
          Regístros de pago a jurados
        </div>

        <div className="sombra_card" style={{ marginBottom: "20px" }}>
          <div>
            <div className="header_card">
              <div className="title_in_card font-size-14px font-color-1B1C1D font-family-Montserrat-Regular">
                Filtrar jurados{" "}
              </div>
            </div>
            <div className="body_card">
              <div className="row">
                <div className="col-12 col-md-6 col-lg-6 mb-3">
                  <div>
                    <div className="col-12">
                    <label className="font-color-4B4B4B font-family-Montserrat-SemiBold font-size-12px pb-2">Filtrar por palabra clave</label>
                    </div>
                    <div className="col-12">
                      <Input
                        value={filtros.palabra_clave}
                        onChange={(e) =>
                          setFiltros({
                            ...filtros,
                            palabra_clave: e.target.value,
                          })
                        }
                        suffix={
                          <SearchOutlined className="font-color-1FAEEF" />
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3 mb-3">
                  <div className="row">
                    <div>
                    <label className="font-color-4B4B4B font-family-Montserrat-SemiBold font-size-12px pb-2">Código</label>
                    </div>
                    <div>
                      <Input
                        value={filtros.codigo}
                        onChange={(e) =>
                          setFiltros({ ...filtros, codigo: e.target.value })
                        }
                      />
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-6 col-lg-3 mb-3">
                  <div className="row">
                    <div>
                    <label className="font-color-4B4B4B font-family-Montserrat-SemiBold font-size-12px pb-2">Filtrar por estado</label>
                    </div>
                    <div>
                      <Select
                      suffixIcon={<FlechaSelect />}
                        value={filtros.estado}
                        onChange={(e) => setFiltros({ ...filtros, estado: e })}
                        size="large"
                        style={{ width: "100%" }}
                        placeholder="Seleccionar..."
                      >
                        <Option value="Pendiente">Pendiente</Option>
                        <Option value="Pagado">Pagado</Option>
                      </Select>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="footer_card justify-content-flex-end">
              <Button
                className="button-azul-ghost m-0"
                onClick={limpiarFiltros}
              >
                Limpiar flitros
              </Button>
              <Button
                className="button-azul-radius m-0"
                onClick={buscarFiltros}
              >
                Buscar
              </Button>
            </div>
          </div>
        </div>

        <div
          className="row-shadow"
          style={{ marginBottom: "6%", marginTop: "16px" }}
        >
          <div className="col-12">
            <div className="row">
              <div
                className="col-12 col-md-6 justify-content-flex-start  order-0 font-size-14px font-family-Montserrat-Regular"
                style={{ paddingBottom: "0%" }}
              >
                Listado de postulaciones
              </div>
              <div className="col-12 col-md-6 d-flex justify-content-md-end justify-content-between align-content-center align-items-center mb-3">
                <div className="d-flex justify-content-end">
                  <div>
                    Total:{" "}
                    <span className="font-color-F28C02">
                      {postulaciones.length}
                    </span>
                  </div>
                </div>

                <div
                  className="d-flex justify-content-end registos-adminconvocatoria"
                  style={{ width: 200 }}
                >
                  <label className="font-family-Montserrat-Regular  font-size-9px font-color-7E7E7E pe-2 d-flex justify-content-end">
                    Registros por página
                  </label>
                  <Dropdown
                    className="select-registros-adminconvocatoria no-margin justify-content-center d-flex"
                    defaultValue={cantidadPaginas}
                    options={cantidadRegistros}
                    icon={<IconFlechareg/>
                    }
                    onChange={(e, { value }) =>
                      cambiarCantidadPaginas(e, value)
                    }
                  />
                </div>
              </div>
            </div>

            <div className="row">
              <div className="col-12">
                <Table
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
                    pageSize: cantidadPaginas,
                  }}
                  dataSource={postulaciones}
                  columns={columns}
                  size="small"
                  bordered={false}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Row className="container-sticky-footer">
        <Col span={12}>
          {/* <Button className="button-blanco-radius">ATRÁS</Button> */}
        </Col>
      </Row>

      {openModal ? (
        <ModalListado
          openModal={openModal}
          setOpenModal={setOpenModal}
          datos={datos}
          obtenerAllJuradosPago={obtenerAllJuradosPago}
          setPostulaciones={setPostulaciones}
          setTodasLasPostulaciones={setTodasLasPostulaciones}
        />
      ) : null}
    </div>
  );
};
