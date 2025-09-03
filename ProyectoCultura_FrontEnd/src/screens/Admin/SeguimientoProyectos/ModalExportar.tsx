import { Button, Col, Divider, Modal, Row, Select, Form } from 'antd'
import Checkbox from 'antd/lib/checkbox/Checkbox';



type ModalExportarProps = {
    openModal: boolean,
    setOpenModal: Function
}

export const ModalExportar = ({ openModal, setOpenModal }: ModalExportarProps) => {

    const onCancel = () => {
        setOpenModal(!openModal);
    }

    return (
        <Modal
            visible={openModal}
            onCancel={onCancel}
            width={1013}
            title={
                <div className='font-family-Montserrat-Semibold font-size-14px font-color-000000CC '>Exportar datos</div>
            }
            footer={
                <>
                    <Row justify='end'>
                        {/* <Col> */}
                            <Button className="button-gray-ghost">Cancelar</Button>
                            <Button className="button-azul-radius">Descargar</Button>
                        {/* </Col> */}
                    </Row>
                </>
            }
        >
            {/* <Divider style={{ marginBottom: "16px", marginTop: "10px" }} /> */}
            <Row>
                <Col span={24}>
                    <span className="width-100 font-family-Montserrat-Bold font-size-12px container-span-titulos-bottom font-color-707070">
                        Proyectos
                    </span>
                    <Form.Item>
                        <Select placeholder="Seleccionar...">
                            <Select.Option value="Proyectos Beneficiarios">Proyectos Beneficiarios</Select.Option>
                            <Select.Option value="Proyectos no Beneficiarios">Proyectos no Beneficiarios</Select.Option>
                        </Select>
                    </Form.Item>
                </Col>
                <Col span={24}>
                    <span className="width-100 font-family-Montserrat-Bold font-size-12px container-span-titulos-bottom font-color-707070">
                        Seleccionar formatos
                    </span>
                    <Form.Item>
                        <Checkbox>.PDF</Checkbox>
                        <Checkbox>.XLS</Checkbox>
                    </Form.Item>
                </Col>
            </Row>
        </Modal>
    )
}
