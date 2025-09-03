import React, { useEffect, useRef, useState } from 'react';
import { Modal, Form, Row, Col, Select, Input, Radio, Button, DatePicker } from 'antd';
import moment from 'moment';

const { Option } = Select;


type ModalEditProps = {
    datosSelected: any,
    openModal: any,
    setOpenModal: any,
    setDatosSelected: any
    indexDatosSelected: any,
    eduacionesFormales: any
    setEduacionesFormales: any
}
export const ModalEdit = ({ datosSelected, openModal, setOpenModal, setDatosSelected, indexDatosSelected, eduacionesFormales, setEduacionesFormales }: ModalEditProps) => {

    const [anexo, setAnexo] = useState({
        type: "",
        nameFile: "",
    });

    const [fecha_graduacion, setFecha_graduacion] = useState('');
    const formRef = useRef<any>();


    const handleGraduadoChange = ({ target }: any) => {
        if (target.value) {
            setDatosSelected({
                ...datosSelected,
                graduado: true,
                anexo: ''
            })
        } else {
            setDatosSelected({
                ...datosSelected,
                graduado: false,
                anexo: ''
            })
        }
    }

    useEffect(() => {
        let mounted = true;
        if (mounted) {
            setAnexo({
                ...anexo,
                nameFile: datosSelected.anexo
            })

            if (datosSelected.fecha_graduacion) {
                setFecha_graduacion(datosSelected.fecha_graduacion)
            }
        }
        return () => {
            mounted = false;
        }
    }, [])


    const handleFileChange = (files: any, type: string) => {
        setAnexo({
            type,
            nameFile: files[0].name
        });
    }

    const eliminarArchivo = () => {
        setDatosSelected({
            ...datosSelected,
            anexo: ''
        })
    }

    const onFinish = (values: any) => {
        values.anexo = datosSelected.anexo;
        values.fecha_graduacion = fecha_graduacion
        // 
        if (anexo.type == "diploma") {
            values.anexo = anexo.nameFile;
        }
        if (anexo.type == "certificado") {
            values.anexo = anexo.nameFile;
        }

        let arrayUpdate = eduacionesFormales.map((x: any, idx: number) => {
            if (idx === indexDatosSelected) {
                return {
                    ...values
                }
            }
            return x
        })
        setEduacionesFormales(arrayUpdate);
        setOpenModal(false);
    }

    const resetForm = () => {
        console.log('gola')
        formRef.current.resetFields();
    }

    return (
        <Modal
            width={1000}
            maskStyle={{
                backgroundColor: "rgba(6, 100, 144 ,0.8)",
              }}
            visible={openModal}
            onCancel={() => setOpenModal(false)}
            cancelButtonProps={{ style: { display: 'none' } }}
            // onOk={null}
            footer={null}
            
        >
            <Form ref={formRef} layout="vertical" initialValues={datosSelected} onFinish={onFinish}>
                <Row gutter={[24, 24]}>
                    <Col span={6}>
                        <Form.Item
                            label="Nivel de educación"
                            name="nivel_educacion"
                            rules={[{ required: true, message: 'Campo requerido' }]}
                        >
                            <Select placeholder="Seleccionar">
                                <Option value="Técnica">Técnica</Option>
                                <Option value="Tecnología">Tecnología</Option>
                                <Option value="Profesional">Profesional</Option>
                                <Option value="Maestría">Maestría</Option>
                            </Select>
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item
                            label="Título"
                            name="titulo"
                            rules={[{ required: true, message: 'Campo requerido' }]}
                        >
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item
                            label="Institución educativa"
                            name="institucion_educativa"
                            rules={[{ required: true, message: 'Campo requerido' }]}
                        >
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col span={6}>
                        <Form.Item
                            label="Ciudad"
                            name="ciudad"
                            rules={[{ required: true, message: 'Campo requerido' }]}
                        >
                            <Input />
                        </Form.Item>
                    </Col>
                    <Col span={8}>
                        <Form.Item
                            label="¿Graduado?"
                            name="graduado"
                            rules={[{ required: true, message: 'Campo requerido' }]}
                        >
                            <Radio.Group onChange={handleGraduadoChange}>
                                <Radio value={true}>Sí</Radio>
                                <Radio value={false}>No</Radio>
                            </Radio.Group>
                        </Form.Item>
                    </Col>
                    {datosSelected.graduado &&
                        <>
                            <Col span={8}>
                                <Form.Item
                                    label="Fecha de graduación"

                                >
                                    <Input type="date" value={datosSelected.fecha_graduacion} onChange={({ target }) => setFecha_graduacion(target.value)} />
                                </Form.Item>
                            </Col>
                            <Col span={8}>
                                <Form.Item
                                    label="Diploma o certificado"
                                >
                                    {datosSelected.anexo !== '' ?
                                        (
                                            <Input onChange={({ target }) => handleFileChange(target.files, 'diploma')} value={datosSelected.anexo} suffix={<small style={{ cursor: 'pointer' }} onClick={eliminarArchivo}>Eliminar</small>} />
                                        )
                                        :
                                        (
                                            <Input type="file" onChange={(e) => {
                                                handleFileChange(e.target.files, 'diploma');
                                                e.target.value = ""
                                            }} />
                                        )
                                    }
                                </Form.Item>
                            </Col>
                        </>
                    }
                    {!datosSelected.graduado &&

                        // <div>no soy graduado</div>
                        <>
                            <Col span={8}>
                                <Form.Item
                                    label="Certificados de estudios"
                                >
                                    {datosSelected.anexo !== '' ?
                                        (
                                            <Input onChange={({ target }) => handleFileChange(target.files, 'certificado')} value={datosSelected.anexo} suffix={<small style={{ cursor: 'pointer' }} onClick={eliminarArchivo}>Eliminar</small>} />
                                        )
                                        :
                                        (
                                            <Input type="file" onChange={(e) => {
                                                handleFileChange(e.target.files, 'certificado');
                                                e.target.value = ""
                                            }} />

                                        )
                                    }
                                </Form.Item>
                            </Col>
                        </>
                    }
                </Row>
                <Row justify="end">
                    <Col>
                        <Button type="link" onClick={resetForm}>Limpiar Campos</Button>
                    </Col>
                    <Col>
                        <Button type="ghost" htmlType="submit">Agregar</Button>
                    </Col>
                </Row>
            </Form>
        </Modal>
    )
}
