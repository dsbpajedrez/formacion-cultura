import { Modal, Form, Col, Row, Input, DatePicker } from "antd"
import moment from "moment";
import { useState } from "react";
import locale from 'antd/es/date-picker/locale/es_ES';

type ModalExportarProps = {
    openModal: boolean,
    setOpenModal: Function,
}
export const ModalExportar = ({ openModal, setOpenModal }: ModalExportarProps) => {

    const [filtroFechas, setFiltroFechas] = useState<FiltroFecha>(initialValues);

    const fields = [
        { name: 'desde', value: filtroFechas.desde },
        { name: 'desde_dia', value: filtroFechas.desde_dia },
        { name: 'desde_mes', value: filtroFechas.desde_mes },
        { name: 'desde_año', value: filtroFechas.desde_año },
        { name: 'hasta', value: filtroFechas.hasta },
        { name: 'hasta_dia', value: filtroFechas.hasta_dia },
        { name: 'hasta_mes', value: filtroFechas.hasta_mes },
        { name: 'hasta_año', value: filtroFechas.hasta_año },
    ];

    const [openDatePickerDesde, setOpenDatePickerDesde] = useState(false);
    const obtenerFechaDatePickerDesde = (fecha: any) => {
        setOpenDatePickerDesde(false);
        return setFiltroFechas({
            ...filtroFechas,
            desde_dia: moment(fecha).format("DD"),
            desde_mes: moment(fecha).format("MM"),
            desde_año: moment(fecha).format("YYYY"),
            desde: moment(fecha).format("YYYY-MM-DD"),
        });
    };

    const [openDatePickerHasta, setOpenDatePickerHasta] = useState(false);
    const obtenerFechaDatePickerHasta = (fecha: any) => {
        setOpenDatePickerHasta(false);
        return setFiltroFechas({
            ...filtroFechas,
            hasta_dia: moment(fecha).format("DD"),
            hasta_mes: moment(fecha).format("MM"),
            hasta_año: moment(fecha).format("YYYY"),
            hasta: moment(fecha).format("YYYY-MM-DD"),
        });
    };


    const exportarRangoFechas = () => {
        //console.log(filtroFechas)
    }

    return (
        <Modal
			className="ant-modal-close-x2"
            visible={openModal}
            onCancel={() => setOpenModal(false)}
            onOk={ exportarRangoFechas }
            okText="Exportar"
            cancelText="Cancelar"
        >
            <Form
                name="educacionFormalForm"
                size="large"
                fields={fields}
                onFinish={exportarRangoFechas}
                onFieldsChange={(_, fields: any) => {
                    let infoupdate: any = { ...filtroFechas };
                    for (var i in fields) {
                        infoupdate[fields[i].name] = fields[i].value;
                    }
                    setFiltroFechas(infoupdate);
                }}
            >
                <div className="col-12 col-md-6">
                    <span className="width-100 font-family-Montserrat-Bold font-size-12px container-span-titulos-bottom font-color-707070">
                        Desde
                    </span>
                    <Row gutter={[8, 0]} style={{ display: "flex", alignItems: "center" }}>
                        <Col span={6}>
                            <Form.Item className="no-margin" name="desde_dia" rules={[{ required: true, message: "" }]}>
                                <Input min="1" max="31" maxLength={2} value={filtroFechas.desde_dia} />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item className="no-margin" name="desde_mes" rules={[{ required: true, message: "" }]}>
                                <Input min="1" max="12" maxLength={2} value={filtroFechas.desde_mes} />
                            </Form.Item>
                        </Col>
                        <Col span={9}>
                            <Form.Item className="no-margin" name="desde_año" rules={[{ required: true, message: "" }]}>
                                <Input maxLength={4} value={filtroFechas.desde_año} />
                            </Form.Item>
                        </Col>
                        <Col span={1}>
                            <DatePicker
                                className="font-size-20px font-color-1FAEEF"
                                clearIcon={false}
                                onClick={() => setOpenDatePickerDesde(true)}
                                bordered={false}
                                open={openDatePickerDesde}
                                onChange={obtenerFechaDatePickerDesde}
                                locale={locale}
                            />
                        </Col>
                    </Row>
                </div>
                <div className="col-12 col-md-6">
                    <span className="width-100 font-family-Montserrat-Bold font-size-12px container-span-titulos-bottom font-color-707070">
                        Hasta
                    </span>
                    <Row gutter={[8, 0]} style={{ display: "flex", alignItems: "center" }}>
                        <Col span={6}>
                            <Form.Item className="no-margin" name="hasta_dia" rules={[{ required: true, message: "" }]}>
                                <Input min="1" max="31" maxLength={2} value={filtroFechas.hasta_dia} />
                            </Form.Item>
                        </Col>
                        <Col span={6}>
                            <Form.Item className="no-margin" name="hasta_mes" rules={[{ required: true, message: "" }]}>
                                <Input min="1" max="12" maxLength={2} value={filtroFechas.hasta_mes} />
                            </Form.Item>
                        </Col>
                        <Col span={9}>
                            <Form.Item className="no-margin" name="hasta_año" rules={[{ required: true, message: "" }]}>
                                <Input maxLength={4} value={filtroFechas.hasta_año} />
                            </Form.Item>
                        </Col>
                        <Col span={1}>
                            <DatePicker
                                className="font-size-20px font-color-1FAEEF"
                                clearIcon={false}
                                onClick={() => setOpenDatePickerHasta(true)}
                                bordered={false}
                                open={openDatePickerHasta}
                                onChange={obtenerFechaDatePickerHasta}
                                locale={locale}
                            />
                        </Col>
                    </Row>
                </div>
            </Form>
        </Modal>
    )
}


interface FiltroFecha {
    desde: string;
    desde_dia: string;
    desde_mes: string;
    desde_año: string;
    hasta: string;
    hasta_dia: string;
    hasta_mes: string;
    hasta_año: string;
}

const initialValues = {
    desde: '',
    desde_dia: '',
    desde_mes: '',
    desde_año: '',
    hasta: '',
    hasta_dia: '',
    hasta_mes: '',
    hasta_año: '',
}