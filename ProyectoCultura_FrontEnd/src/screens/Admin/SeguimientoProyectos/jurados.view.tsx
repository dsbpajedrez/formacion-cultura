import { LeftOutlined, RightOutlined, SearchOutlined } from "@ant-design/icons";
import { Row, Col, Table, Empty, Button, Form, Input, Select, Divider, Checkbox } from "antd";
import {useContext, useEffect, useState} from "react";
import { Dropdown, Icon } from "semantic-ui-react";
import { useJurados } from "../../../hooks/useJurados";
import { cantidadRegistros } from "../../../utils/dataSelectOptions";
import { ModalVisualizar } from "../ModalVisualizar/ModalVisualizar";
import { VerMasJurados } from "./VerMasJurados";
import {TemplateContext} from "../../../utils/template_context";
import { ReactComponent as IconFlechareg } from "../../../assets/flecha_reg.svg";

export const Jurados = () => {

    const {
        jurados,
        setJurados,
        cambiarCantidadPaginas,
        cantidadPaginas,
        coloresEstado,
        obtenerCategoriasConvoicatoria,
        obtenerLineaConvocatoria,
        categoriasLinea,
        lineaConvocatorias
    } = useJurados();

    useEffect(() => {
        let mounted = true;
        if (mounted) {
            obtenerCategoriasConvoicatoria();
            obtenerLineaConvocatoria();
        }
        return () => {
            mounted = false;
        }
    }, []);

    const context = useContext(TemplateContext);

    const columns: any = [
        {
            title: "No.",
            width: 160,
            fixed: context.device === "md"? "left": false,
            // dataIndex: "",
            key: "index",
            render: (datos: any, record: any, idx: number) => (
                <div>{idx + 1}</div>
            )
        },
        {
            title: "Nombre jurado",
            width: 200,
            fixed: context.device === "md"? "left": false,
            dataIndex: "nombre_jurado",
            key: "nombre_jurado",
        },
        {
            title: "No. Documento",
            width: 150,
            dataIndex: "numero_documento",
            key: "numero_documento",
        },
        {
            title: "Código",
            width: 150,
            dataIndex: "codigo",
            key: "codigo",
        },
        {
            title: "Asignados",
            width: 150,
            // dataIndex: "proyectos",
            key: "proyectos",
            render: (datos: any, record: any, idx: number) => (
                <div>{`${datos.asignado} Proyectos`}</div>
            )
        },
        {
            title: "Areas",
            width: 150,
            key: "areas",
            dataIndex: "areas"
        },
        {
            title: "Categorías",
            width: 150,
            key: "categorias",
            dataIndex: "categorias"
        },
        // {
        //     title: "Estado",
        //     width: 150,
        //     key: "estado",
        //     render: (datos: any) => {
        //         return (
        //             <>
        //                 <span style={{ color: coloresEstado[datos.estado] }}>{datos.estado}</span>
        //             </>
        //         );
        //     },
        // },
        {
            title: () => (
                <Row className="width-100">
                    <Col span={24} className="justify-content-center">
                        Acciones
                    </Col>
                </Row>
            ),
            width: 90,
            fixed: context.device === "lg"? "right": false,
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
    ]

    const [openModal, setOpenModal] = useState(false);
    const [datos, setDatos] = useState({})
    const verMas = (datos : any) => {
        setOpenModal(true);
        setDatos(datos)
    }

    const itemRenderTable = (current: any, type: any, originalElement: any) => {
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
    return (
        <>

            

            <Row className="row-shadow" style={{ marginBottom: "16px", marginTop: "16px" }}>
                <Row className="width-100" style={{ paddingLeft: "2%", paddingRight: "2%" }}>
                    {/* <Divider style={{ marginBottom: "16px", marginTop: "10px" }} / */}
                    <Row className="width-100" gutter={[16, 16]} style={{ marginBottom: "16px" }}>
                        <Col span={6}>
                            <Row className="width-100">
                                <Col span={24}>
                                    <span>Filtrar por palabra clave o código</span>
                                </Col>
                                <Col span={24}>
                                    <Input suffix={<SearchOutlined className="font-color-1FAEEF" />} />
                                </Col>
                            </Row>
                        </Col>
                        <Col span={6}>
                            <Row className="width-100">
                                <Col span={24}>
                                    <span>Filtrar por linea convocatoria</span>
                                </Col>
                                <Col span={24}>
                                    <Select size="large" style={{ width: "100%" }} placeholder="Seleccionar...">
                                        {lineaConvocatorias.map(({ idlineaconvocatoria, nombre }) => (
                                            <Select.Option key={idlineaconvocatoria} value={idlineaconvocatoria}>
                                                {nombre}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Col>
                            </Row>
                        </Col>
                        <Col span={6}>
                            <Row className="width-100">
                                <Col span={24}>
                                    <span>Filtrar por categoría convocatoria</span>
                                </Col>
                                <Col span={24}>
                                    <Select size="large" style={{ width: "100%" }} placeholder="Seleccionar...">
                                        {categoriasLinea.map(({ idcategorialineaconvocatoria, nombre }) => (
                                            <Select.Option key={idcategorialineaconvocatoria} value={idcategorialineaconvocatoria}>
                                                {nombre}
                                            </Select.Option>
                                        ))}
                                    </Select>
                                </Col>
                            </Row>
                        </Col>
                        <Col span={6}>
                            <Row className="width-100">
                                <Col span={24}>
                                    <span>Filtrar por estado</span>
                                </Col>
                                <Col span={24}>
                                    <Select size="large" style={{ width: "100%" }} placeholder="Seleccionar...">
                                        <Select.Option value="Postulado">Postulado</Select.Option>
                                        <Select.Option value="Aceptado">Aceptado</Select.Option>
                                        <Select.Option value="No responde">No responde</Select.Option>
                                        {/* {EstadosPostulacion.map(({ value, text }) => (
                                            <Select.Option key={value} value={value}>
                                                {text}
                                            </Select.Option>
                                        ))} */}
                                    </Select>
                                </Col>
                            </Row>
                        </Col>
                    </Row>
                    <Row className="width-100" justify="end" gutter={[24, 24]}>
                        {/* <Col span={19} className="font-size-14px font-family-Montserrat-SemiBold" style={{ paddingBottom: "0%" }}>
                            Listao de postulaciones
                        </Col> */}
                        <Col /* span={21} */ /* className="justify-content-center" */>
                            Total : <span className="font-color-F28C02">{jurados.length}</span>
                        </Col>
                        <Col /* span={3} */ style={{ display: "flex", flexDirection: "row" }}>
                            <span style={{ flex: 0.7 }} className="font-family-Montserrat-Regular font-size-9px font-color-7E7E7E">
                                Registros por página
                            </span>
                            <Dropdown
                                fluid
                                style={{ flex: 0.3 }}
                                className="select-registros-adminconvocatoria no-margin"
                                defaultValue={cantidadPaginas}
                                options={cantidadRegistros}
                                icon={<IconFlechareg/>}
                                onChange={(e, { value }) => cambiarCantidadPaginas(e, value)}
                            />
                        </Col>
                    </Row>
                    <Row className="width-100">
                        <Col span={24}>
                            <Table
                                style={{ borderTop: "1px solid #C4C4C4" }}
                                locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
                                pagination={{ position: ["bottomRight"], itemRender: itemRenderTable, pageSize: cantidadPaginas }}
                                dataSource={jurados}
                                columns={columns}
                                size="small"
                                bordered={false}
                            />
                        </Col>
                    </Row>
                </Row>
            </Row>
            <Row className="container-sticky-footer">
                <Col span={12}>
                    {/* <Button className="button-blanco-radius">ATRÁS</Button> */}
                </Col>
            </Row>
            
            <VerMasJurados 
                openModal={openModal}
                setOpenModal={setOpenModal}
                datos={datos}
            />
        </>
    )
}
