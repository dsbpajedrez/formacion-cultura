import React, { useContext, useEffect, useState } from "react";
import {
    Form,
    Segment,
    Header,
    Grid,
    Breadcrumb,
    Icon,
    Dropdown,
    Menu,
    Button,
    Tab,
} from "semantic-ui-react";
import { Spin, Checkbox, Select, Input, Space, Col, Row, Empty, Divider, Table } from "antd";
import { DeleteOutlined, EditOutlined, EyeOutlined, LeftOutlined, LoadingOutlined, RightOutlined, SearchOutlined } from "@ant-design/icons";
// import { useSelector, useDispatch } from 'react-redux'
// import { juradoPostulado } from "../../../redux/actions/juradosAction";
import axios from "axios";
import ModalVerJurados1 from "../../../components/Jurados/Modal/index";
import { ModalExportarDatosJurado } from "../../../components/Jurados/ExportarDatosJurado";
import { JSX_TYPES } from "@babel/types";
import { useGestionarPostulacionesJurados } from "../../../hooks/useBancodeJurados";
import { TemplateContext } from "../../../utils/template_context";
// import { RootState } from "../../../redux/reducers";
// import Status from '../../../../../BACK-END/cultura_jurado_backend/app/Models/Status';
import { ReactComponent as FlechaSelect } from "../../../assets/flecha_select.svg";
import { ReactComponent as IconFlechareg } from "../../../assets/flecha_reg.svg";

const { Option } = Select;
const filtrarPorArea = [
    {
        key: 1,
        value: 1,
        text: "Adquisición de equipos y herramientas tecnológicas",
    },
    {
        key: 2,
        value: 2,
        text: "Apoyo para la participación en ferias y eventos del sector",
    },
    {
        key: 3,
        value: 3,
        text: "Áreas integradas",
    },
    { key: 4, value: 4, text: "Arte" },
];
const filtrarPorEstado = [
    {
        key: 1,
        value: 1,
        text: "Aprobado",
    },
    {
        key: 2,
        value: 2,
        text: "Reprobado",
    },
    { key: 3, value: 3, text: "Sin verificar" },
];
const cantidadRegistros = [
    {
        key: 1,
        value: 10,
        text: "10",
    },
    {
        key: 2,
        value: 20,
        text: "20",
    },
    { key: 3, value: 50, text: "50" },
    { key: 4, value: 100, text: "100" },
];
const initialState = {
    datossinfiltro: [],
};

// Peticiones Axios Filter
export const GestionarPostulacionesJurados = () => {
    // state de formulario de búsqueda
    const context = useContext(TemplateContext);
    const inputFilter = async (e: any) => {
        let response = await axios.get(`${process.env.REACT_APP_SERVER_JURA2}juries/filter/code-word/?code_word=${e.target.value}`)
        if (response.data.juries) {
            // 
            setPrincipalState({ datossinfiltro: response.data.juries });
            let copy = response.data.juries.map((data: any) => data);
            setJurados(response.data.juries);
            setLoading(false)
            let x = response.data.juries.length / cantidadPáginas;
            x = Math.ceil(x);
            return setPaginacionTotal(x);
        }

        // let datos: React.SetStateAction<never[]> = [];
        // setJurados(datos);
        // setPrincipalState({ datossinfiltro: datos });
        let x = 1;

        x = Math.ceil(x);
        setPaginacionTotal(x);
        console.log(e.target.value)
    }

    // State filtro de Estado
    const [statusInputvalue, setStatusInputvalue] = useState("");
    const [inputValue, setInputValue] = useState({})
    // fake state para switchear entre usuario evaluador y usuario admin
    const [userPermissions, setUserPermissions] = useState(true);
    const [loading, setLoading] = useState(false);

    const [principalState, setPrincipalState] = React.useState(initialState);
    const [paginacionTotal, setPaginacionTotal] = React.useState(0);
    const [cantidadPáginas, setCantidadPáginas] = React.useState(10);
    // fetch jurados
    const [jurados, setJurados] = useState([]);

    // const {
    //     allpostulacionesJurados,
    //     setAllPostulacionesJurados,
    //     modal,
    //     VerPropuesta,
    //     CancelarModal,
    //     postulacionJurado,
    //     totalregistros,
    //     cantidadpáginas,
    //     cambiarCantidadPaginas,
    // } = useGestionarPostulacionesJurados();
    const primeroDatostabla = async () => {
        try {
            let response = await axios.get(`${process.env.REACT_APP_SERVER_JURA}juries/`);
            console.log(response.data)
            if (response.data.juries) {
                // 
                setPrincipalState({ datossinfiltro: response.data.juries });
                let copy = response.data.juries.map((data: any) => data);
                setJurados(response.data.juries);
                setLoading(false)
                let x = response.data.juries.length / cantidadPáginas;
                x = Math.ceil(x);
                return setPaginacionTotal(x);
            }

            // let datos: React.SetStateAction<never[]> = [];
            // setJurados(datos);
            // setPrincipalState({ datossinfiltro: datos });
            let x = 1;
            x = Math.ceil(x);
            return setPaginacionTotal(x);
        } catch (error) {
            return console.error(error);
        }
    };
    useEffect(() => {
        primeroDatostabla()
        console.log(jurados)
    }, [])
    //icono de carga
    // const antIcon = <LoadingOutlined style={{ fontSize: 26, }} spin />;
    // buscador
    /*  const Searchbar = () => {
         const handleFilterNombreCodigo = (event: any) => {
             event.preventDefault()
             setInputvalue(event.target.value)
             const filtered = jurados.filter((datos: any) => datos.primer_nombre
                 .toLowerCase()
                 .includes(inputValue.toLowerCase()))
             setJurados(filtered)
         }
         console.log(jurados)
         return (
             <Input
                 type="text"
                 placeholder="Buscar por palabra clave..."
                 onChange={handleFilterNombreCodigo}
                 value={inputValue}
             />
         )
     } */
    // Filtros de búsqueda
    const FiltrosComponent = () => {
        return (
            <Row className="width-100" gutter={[16, 16]} style={{ marginBottom: "10px", }}>
                <Col span={6}>
                    <Row className="width-100">
                        <Col span={24}>
                            <span>Filtrar por palabra</span>
                        </Col>
                        <Col span={24}>
                            <input type="text" onKeyUp={inputFilter} />
                        </Col>
                    </Row>
                </Col>
                <Col span={6}>
                    <Row className="width-100">
                        <Col span={24}>
                            <span>Filtrar línea</span>
                        </Col>
                        <Col span={24}>
                            <Select suffixIcon={<FlechaSelect />} style={{ width: "100%" }} placeholder="Seleccionar...">
                                {/* {LineaEstrategicaOptions.map(({ value: any, text: any }) => (
                                <Select.Option key={value} value={value}>
                                    {text}
                                </Select.Option>
                            ))} */}
                            </Select>
                        </Col>
                    </Row>
                </Col>
                <Col span={6}>
                    <Row className="width-100">
                        <Col span={24}>
                            <span>Filtrar Categoría</span>
                        </Col>
                        <Col span={24}>
                            <Select suffixIcon={<FlechaSelect />} style={{ width: "100%" }} placeholder="Seleccionar...">
                                {/* {categorias.map(({ idcategorialineaconvocatoria, nombre }: any) => (
                                <Select.Option key={idcategorialineaconvocatoria} value={idcategorialineaconvocatoria}>
                                    {nombre}
                                </Select.Option>
                            ))} */}
                            </Select>
                        </Col>
                    </Row>
                </Col>
                <Col span={6}>
                    <Row className="width-100">
                        <Col span={24}>
                            <span>Filtrar Estado</span>
                        </Col>
                        <Col span={24}>
                            <Select suffixIcon={<FlechaSelect />} style={{ width: "100%" }} placeholder="Seleccionar...">
                                {/* {jurados.status.map(({ value: any, text: any }) => (
                                    <Select.Option key={value} value={value}>
                                        {text}
                                    </Select.Option>
                                ))} */}
                            </Select>
                        </Col>
                    </Row>
                </Col>
            </Row>
        );
    };
    const TablaDeJurados = () => {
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
        const columns: any = [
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
                fixed: context.device === "md" ? "left" : false,
            },

            {
                title: "Nombre y apellido",
                width: 300,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.primer_nombre}{" "} {datos.segundo_nombre}{" "}
                            {datos.primer_apellido}{" "} {datos.segundo_apellido}
                        </>
                    );
                },

            },


            {
                title: "Nro documento",
                width: 140,
                dataIndex: "numero_documento",
                key: "numero_documento",
            },
            {
                title: "Código",
                width: 120,
                dataIndex: "id_jurado",
                key: "id_jurado",
            },
            {
                title: "Estado",
                width: 120,
                dataIndex: "status",
                key: "status",
            },
            {
                title: "Áreas",
                width: 169,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            Áreas
                            <span>{datos.categoria_linea_convocatoria ? datos.categoria_linea_convocatoria[0].value : null}</span>
                        </>
                    );
                },
            },
            {
                title: "Categoría",
                width: 169,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            Categorías
                            {/* <span>{datos.categoria_linea_convocatoria ? datos.categoria_linea_convocatoria[0].value : null}</span> */}
                        </>
                    );
                },
            },
            {
                title: () => (
                    <Row className="width-100">
                        <Col span={24} className="justify-content-center">
                            Acciones
                        </Col>
                    </Row>
                ),
                width: 90,
                fixed: context.device === "lg" ? "right" : false,
                render: (datos: any) => (
                    <>
                        <Row className="width-100">
                            <Col span={24} className="justify-content-center">

                                <ModalVerJurados1 handleObservacion={null} observacionData={null} changeState={null} buttonPostulation={null} datos={datos} userState={userPermissions} />
                            </Col>
                        </Row>
                    </>
                ),
            },
        ];
        return (
            <div>
                <Row className="row-shadow" style={{ marginBottom: "16px", marginTop: "16px" }}>
                    <Row className="width-100" style={{ paddingLeft: "2%", paddingRight: "2%" }}>
                        <FiltrosComponent />
                        <Divider style={{ marginBottom: "16px", marginTop: "10px" }} />
                        <Row className="width-100">
                            <Col span={19} className="font-size-14px font-family-Montserrat-SemiBold" style={{ paddingBottom: "0%" }}>
                                Gestionar postulación de jurados
                            </Col>
                            <Col span={2} className="justify-content-center">
                                {/* Total : <span className="font-color-F28C02">{totalregistros}</span> */}
                            </Col>
                            <Col span={3} style={{ display: "flex", flexDirection: "row" }}>
                                <span style={{ flex: 0.7 }} className="font-family-Montserrat-Regular font-size-9px font-color-7E7E7E">
                                    Registros por página
                                </span>
                                <Dropdown
                                    fluid
                                    style={{ flex: 0.3 }}
                                    className="select-registros-adminconvocatoria no-margin"
                                    defaultValue={cantidadPáginas}
                                    options={cantidadRegistros}
                                    icon={<IconFlechareg />
                                    }
                                // onChange={(e, { value }) => setCantidadPáginas(e, value)}
                                />
                            </Col>
                        </Row>
                        <Row className="width-100">
                            <Col span={24}
                            >
                                <Table
                                    locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
                                    pagination={{ position: ["bottomRight"], itemRender: itemRenderTable, pageSize: cantidadPáginas }}
                                    dataSource={jurados}
                                    columns={columns}
                                    size="small"
                                    className="tab-pane-jurados"
                                    bordered={false}
                                />
                            </Col>
                        </Row>
                    </Row>
                </Row>
                <div style={{ width: '100%' }}>
                    <Row className="container-sticky-footer" style={{ padding: 10 }}>
                        <Col span={12}>
                            {/* <Button className="button-blanco-radius">ATRÁS</Button> */}
                        </Col>
                        <Col span={12} className="justify-content-flex-end">
                            {userPermissions && (
                                <ModalExportarDatosJurado />
                            )}
                        </Col>
                    </Row>
                </div>
            </div>
        );
    }

    const TablaDePostulados = (datos: any) => {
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

        const columns: any = [
            {
                title: "No.",
                width: 40,
                render: (datos: any, datos2: any, index: number) => {
                    return (
                        <>
                            <span>{datos.status === 'Postulado' ? index + 1 : null}</span>
                        </>
                    );
                },
                fixed: context.device === "md" ? "left" : false,
            },

            {
                title: "Nombre y apellido",
                width: 300,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.status === 'Postulado' ? datos.primer_nombre : null}{" "} {datos.status === 'Postulado' ? datos.segundo_nombre : null}{" "}
                            {datos.status === 'Postulado' ? datos.primer_apellido : null}{" "} {datos.status === 'Postulado' ? datos.segundo_apellido : null}
                        </>
                    );
                },

            },


            {
                title: "Nro documento",
                width: 140,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.status === 'Postulado' ? datos.numero_documento : null}
                        </>
                    );
                },
            },
            {
                title: "Código",
                width: 120,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.status === 'Postulado' ? datos.id_jurado : null}
                        </>
                    );
                },
            },
            {
                title: "Estado",
                width: 120,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.status === 'Postulado' ? datos.status : null}
                        </>
                    );
                },
            },
            {
                title: "Áreas",
                width: 169,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.status === 'Postulado' ? 'Areas' : null}
                            {/* {datos.status === 'Postulado'? 'Areas' + datos.categoria_linea_convocatoria[0].value: null} */}
                        </>
                    );
                },
            },
            {
                title: "Categoría",
                width: 169,
                render: (datos: any) => {
                    console.log(datos);
                    return (
                        <>
                            {datos.status === 'Postulado' ? 'Categorías' : null}
                            {/* <span>{datos.categoria_linea_convocatoria ? datos.categoria_linea_convocatoria[0].value : null}</span> */}
                        </>
                    );
                },
            },
            {
                title: () => (
                    <Row className="width-100">
                        <Col span={24} className="justify-content-center">
                            Acciones
                        </Col>
                    </Row>
                ),
                width: 90,
                fixed: context.device === "lg" ? "right" : false,
                render: (datos: any) => (
                    <>
                        {datos.status === 'Postulado' ? (
                            <Row className="width-100">
                                <Col span={24} className="justify-content-center">

                                    <ModalVerJurados1 handleObservacion={null} observacionData={null} changeState={null} buttonPostulation={null} datos={datos} userState={userPermissions} />
                                </Col>
                            </Row>
                        ) : null
                        }
                    </>
                ),
            },
        ];
        return (
            <div>
                <Row className="row-shadow" style={{ marginBottom: "16px", marginTop: "16px" }}>
                    <Row className="width-100" style={{ paddingLeft: "2%", paddingRight: "2%" }}>
                        <FiltrosComponent />
                        <Divider style={{ marginBottom: "16px", marginTop: "10px" }} />
                        <Row className="width-100">
                            <Col span={19} className="font-size-14px font-family-Montserrat-SemiBold" style={{ paddingBottom: "0%" }}>
                                Gestionar postulación de jurados
                            </Col>
                            <Col span={2} className="justify-content-center">
                                {/* Total : <span className="font-color-F28C02">{totalregistros}</span> */}
                            </Col>
                            <Col span={3} style={{ display: "flex", flexDirection: "row" }}>
                                <span style={{ flex: 0.7 }} className="font-family-Montserrat-Regular font-size-9px font-color-7E7E7E">
                                    Registros por página
                                </span>
                                <Dropdown
                                    fluid
                                    style={{ flex: 0.3 }}
                                    className="select-registros-adminconvocatoria no-margin"
                                    defaultValue={cantidadPáginas}
                                    options={cantidadRegistros}
                                    icon={<IconFlechareg />
                                    }
                                // onChange={(e, { value }) => setCantidadPáginas(e, value)}
                                />
                            </Col>
                        </Row>
                        <Row className="width-100">
                            <Col span={24}
                            >
                                <Table
                                    locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
                                    pagination={{ position: ["bottomRight"], itemRender: itemRenderTable, pageSize: cantidadPáginas }}
                                    dataSource={jurados}
                                    columns={columns}
                                    size="small"
                                    className="tab-pane-jurados"
                                    bordered={false}
                                />
                            </Col>
                        </Row>
                    </Row>
                </Row>
            </div>
        );
    }
    const panes = [
        {
            menuItem: "Banco de jurados",
            key: "1",
            pane: (
                <Tab.Pane key="1" attached={false} style={{ border: "none", backgroundColor: '#f0f2f5', padding: '0' }} className="tab-pane-jurados">
                    <TablaDeJurados />
                </Tab.Pane>
            ),
        },
        {
            menuItem: "Postulados",
            key: "2",
            pane: (
                <Tab.Pane key="2" attached={false} style={{ border: "none", backgroundColor: '#f0f2f5', padding: '0' }} className="tab-pane-jurados">
                    {" "}
                    <TablaDePostulados />
                </Tab.Pane>
            ),
        }
    ]
    const Tabs = () => (
        <Tab
            panes={panes}
            menu={{ secondary: true, pointing: true }}
            renderActiveOnly={false}
        />
    );
    return (
        <React.Fragment>
            {/* Componente de breadcrumb */}
            <Grid className="no-margin">
                <Grid.Column className="background-color-6DA3FC no-margin no-padding-top no-padding-bottom" style={{ padding: "4px 0" }}>
                    <Breadcrumb style={{ paddingLeft: "4%" }}>
                        <Breadcrumb.Section>
                            <Icon name="home" className="font-color-FFFFFF" size="small" />
                        </Breadcrumb.Section>
                        <Breadcrumb.Divider className="font-color-FFFFFF font-size-8px">
                            /
                        </Breadcrumb.Divider>
                        <Breadcrumb.Section className="font-family-Montserrat-Regular font-color-FFFFFF font-size-8px">
                            Jurados
                        </Breadcrumb.Section>
                        <Breadcrumb.Divider className="font-color-FFFFFF font-size-8px">
                            /
                        </Breadcrumb.Divider>
                        <Breadcrumb.Section className="font-family-Montserrat-Regular font-color-FFFFFF font-size-8px">
                            Postulaciones de jurados
                        </Breadcrumb.Section>
                    </Breadcrumb>
                </Grid.Column>
            </Grid>
            {/* Header */}
            <Grid style={{ backgroundColor: '#fff' }} className="no-margin">
                <Grid.Column>
                    <Header as="h3" style={{ padding: "0 10px", display: 'flex' }}>
                        Gestionar postulación de jurados
                        <div style={{ padding: '0 10px' }}>
                            <Checkbox onChange={() => setUserPermissions(!userPermissions)}>
                                {userPermissions ? <span>Administrador</span> : <span>Evaluador</span>}
                            </Checkbox>
                        </div>
                    </Header>
                </Grid.Column>
            </Grid >
            <Tabs />
        </React.Fragment >
    );
};