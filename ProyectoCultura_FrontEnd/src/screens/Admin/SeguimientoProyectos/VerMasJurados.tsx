import { Button, Checkbox, Col, Empty, Menu, Modal, Row, Table } from "antd";
import {useContext} from "react";
import {TemplateContext} from "../../../utils/template_context";
const { SubMenu } = Menu;

type VerMasJuradosProps = {
    openModal: boolean,
    setOpenModal: Function,
    datos: any
}
export const VerMasJurados = ({ openModal, setOpenModal, datos }: VerMasJuradosProps) => {

    const context = useContext(TemplateContext);

    const onCancel = () => {
        setOpenModal(!openModal)
    }

    let data = [
        {
            nombre_proyecto: 'Nombre proyecto 1',
            nota_final: '90.1',
            estado: 'Evaluado',
            datos_proyecto: [
                {
                    nombre_proyecto: 'Nombre proyecto',
                    codigo: 'Codigo',
                    linea: 'linea',
                    categoria: 'categoria',
                    fecha: '05/25/2022',
                    nota_final: '90.1',
                    estado: 'Evaluado'
                }
            ],
            criterios: [
                {
                    nombre_criterio: 'Nombre criterio 1',
                    nota: '90.1'
                },
                {
                    nombre_criterio: 'Nombre criterio 2',
                    nota: '90.1'
                },
                {
                    nombre_criterio: 'Nombre criterio 3',
                    nota: '90.1'
                },
            ]

        },
        {
            nombre_proyecto: 'Nombre proyecto 2',
            nota_final: '90.1',
            estado: 'Evaluado',
            datos_proyecto: [
                {
                    nombre_proyecto: 'Nombre proyecto',
                    codigo: 'Codigo',
                    linea: 'linea',
                    categoria: 'categoria',
                    fecha: '05/25/2022',
                    nota_final: '90.1',
                    estado: 'Evaluado'
                }
            ],
            criterios: [
                {
                    nombre_criterio: 'Nombre criterio 1',
                    nota: '90.1'
                },
                {
                    nombre_criterio: 'Nombre criterio 2',
                    nota: '90.1'
                },
                {
                    nombre_criterio: 'Nombre criterio 3',
                    nota: '90.1'
                },
            ]

        },
        {
            nombre_proyecto: 'Nombre proyecto 3',
            nota_final: '90.1',
            estado: 'Evaluado',
            datos_proyecto: [
                {
                    nombre_proyecto: 'Nombre proyecto',
                    codigo: 'Codigo',
                    linea: 'linea',
                    categoria: 'categoria',
                    fecha: '05/25/2022',
                    nota_final: '90.1',
                    estado: 'Evaluado'
                }
            ],
            criterios: [
                {
                    nombre_criterio: 'Nombre criterio 1',
                    nota: '90.1'
                },
                {
                    nombre_criterio: 'Nombre criterio 2',
                    nota: '90.1'
                },
                {
                    nombre_criterio: 'Nombre criterio 3',
                    nota: '90.1'
                },
            ]

        },
    ]

    const columns: any = [
        {
            title: "Nombre de proyecto",
            //width: 150,
            // fixed: context.device === "md"? "left": false,
            dataIndex: "nombre_proyecto",
            key: "nombre_proyecto",
        },
        {
            title: "Código",
            //width: 150,
            key: "proyectos",
            dataIndex: "codigo"
        },
        {
            title: "Linea",
            //width: 150,
            dataIndex: "linea",
            key: "linea",
        },
        {
            title: "Categoria",
            //width: 150,
            dataIndex: "categoria",
            key: "categoria",
        },
        {
            title: "Fecha",
            //width: 150,
            dataIndex: "fecha",
            key: "fecha",
        },
        {
            title: "Nota Final",
            //width: 150,
            fixed: context.device === "lg"? "right": false,
            dataIndex: "nombre_proyecto",
            key: "nombre_proyecto",
        },
        {
            title: "Estado",
            //width: 150,
            key: "estado",
            fixed: context.device === "lg"? "right": false,
            render: (datos: any) => {
                return (
                    <>
                        <span /* style={{ color: coloresEstado[datos.estado] }} */>{datos.estado}</span>
                    </>
                );
            },
        },
        {
            title: () => (
                <Row className="width-100">
                    <Col span={24} className="justify-content-center">
                        ¿Habilitar planilla?
                    </Col>
                </Row>
            ),
            width: 90,
            fixed: context.device === "lg"? "right": false,
            render: (datos: any, record: any, idx: number) => (
                <>
                    <Row className="width-100">
                        <Col span={24} className="justify-content-center">
                            <Checkbox /* onChange={() => addProyectos(datos, idx)} */></Checkbox>
                        </Col>
                    </Row>
                </>
            ),
        },
    ]



    return (
        <Modal
            title={
                <div>
                    Lista de proyectos asignados
                </div>
            }
			className="ant-modal-close-x2"
            width={1400}
            visible={openModal}
            onCancel={onCancel}
            footer={
                <Row justify='end'>
                    {/* <Col> */}
                    <Button className="button-blanco-radius">Cerrar</Button>
                    <Button className="button-azul-radius">Guardar Cambios</Button>
                    {/* </Col> */}
                </Row>
            }
        >
            <Menu
                mode="inline"
                className="menu"
            >
                {data.map((d, idx) =>
                    <SubMenu key={idx} title={
						<div className="row">
						<div className="col-12 col-md-6 col-lg-3">
						<div className="font-family-Montserrat-Bold font-size-12px">
                                {d.nombre_proyecto}
                            </div>
						</div>
						<div className="col-12 col-md-6 col-lg-3">
						<div className="font-family-Montserrat-Bold font-size-12px">
                                {d.nombre_proyecto}
                            </div>
						</div>
						<div className="col-12 col-md-6 col-lg-3">
						<div className="font-family-Montserrat-Regular font-size-12px" style={{ marginRight: '30px' }}>
                                    Estado: <span className="font-family-Montserrat-Regular">{d.estado}</span>
                                </div>
						</div>
						<div className="col-12 col-md-6 col-lg-3">
						<div className="font-family-Montserrat-Regular font-size-12px">
                                    Nota Final: <span className="font-family-Montserrat-Regular">{d.nota_final}</span>
                                </div>
						</div>
						</div>
                     
                    }>
                        <Row>
                            <Col>
                                <Table
                                    style={{ borderTop: "1px solid #C4C4C4", padding: '20px' }}
                                    locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
                                    pagination={false}
                                    dataSource={d.datos_proyecto}
                                    columns={columns}
                                    size="small"
                                    bordered={false}

                                />
                            </Col>
                            <Col>
                                <div style={{ padding: '20px' }}>Criterios evaluados*</div>
                                <div className="container__criterios__item">
                                    {d.criterios.map((c, idx) =>
                                        <div className="criterio">
                                            <div className="criterio-content">
                                                <div className="font-family-Montserrat-Regular">
                                                    {c.nombre_criterio}
                                                </div>
                                                <div className="font-family-Montserrat-Regular">
                                                    {c.nota}
                                                </div>
                                            </div>
                                        </div>
                                    )}
                                </div>
                            </Col>
                        </Row>
                    </SubMenu>

                )}
            </Menu>

        </Modal>
    )
}
