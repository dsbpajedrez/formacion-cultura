import React, { useRef, useState } from 'react';

import { Col, Form, Input, Radio, Row, Select, DatePicker, Button } from 'antd';
import moment from 'moment';

const { Option } = Select;


type FormEducacionProps = {
    eduacionesFormales: any,
    setEduacionesFormales: any
}


export const FormEducacion = ({ eduacionesFormales, setEduacionesFormales }: FormEducacionProps) => {

    const formRef = useRef<any>()
    const [anexo, setAnexo] = useState({
        type: "",
        nameFile: "",
    });
    


    const onFinish = (values: any) => {
        if(anexo.type == "diploma"){
            values.anexo = anexo.nameFile;
        }
        if(anexo.type == "certificado"){
            values.anexo = anexo.nameFile;
        }
        setEduacionesFormales((prevState: any) => [...prevState, values]);
        resetForm();
    }

    const handleFileChange = (files : any, type: string) => {
        if(files.length !== 0){
            setAnexo({
                type,
                nameFile: files[0].name
            });
        }
    }


    const [isGraduado, setIsGraduado] = useState(false);
    const [noGraduado, setNoGraduado] = useState(false);
    const handleGraduadoChange = ({ target }: any) => {
        if (target.value) {
            setIsGraduado(true);
            setNoGraduado(false);
        } else {
            setIsGraduado(false);
            setNoGraduado(true);
        }
    }

    const resetForm = () => {
        formRef.current.resetFields();
        setIsGraduado(false);
        setNoGraduado(false);
    }

    return (
        <Form layout="vertical" onFinish={onFinish} ref={formRef}>
            <div className="row mt-4">
                <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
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
                </div>
                <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
                    <Form.Item
                        label="Título"
                        name="titulo"
                        rules={[{ required: true, message: 'Campo requerido' }]}
                    >
                        <Input />
                    </Form.Item>
                </div>
                <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
                    <Form.Item
                        label="Institución educativa"
                        name="institucion_educativa"
                        rules={[{ required: true, message: 'Campo requerido' }]}
                    >
                        <Input />
                    </Form.Item>
                </div>
                <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
                    <Form.Item
                        label="Ciudad"
                        name="ciudad"
                        rules={[{ required: true, message: 'Campo requerido' }]}
                    >
                        <Input />
                    </Form.Item>
                </div>
                <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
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
                </div>
                {isGraduado &&
                    <>
                        <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
                            <Form.Item
                                label="Fecha de graduación"
                                name="fecha_graduacion"
                                rules={[{ required: true, message: 'Campo requerido' }]}
                            >
                                <Input type="date" />
                            </Form.Item>
                        </div>
                        <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
                            <Form.Item
                                label="Diploma o certificado"
                                // name="anexo"
                                // rules={[{ required: true, message: 'Campo requerido' }]}
                            >
                                <Input type="file" onChange={(e) => {
                                    handleFileChange(e.target.files, 'diploma');
                                    e.target.value = ""
                                }} />
                            </Form.Item>
                        </div>
                    </>
                }
                {noGraduado &&
                    <>
                        <div className="col-12 col-md-6 col-lg-4 col-xxl-3 mt-4">
                            <Form.Item
                                label="Certificados de estudios"
                                // name="anexo"
                                // rules={[{ required: true, message: 'Campo requerido' }]}
                            >
                                <Input  type="file" onChange={(e) => {
                                    handleFileChange(e.target.files, 'certificado');
                                    e.target.value = ""
                                }} />
                            </Form.Item>
                        </div>
                    </>
                }
            </div>
            <div className="row d-flex justify-content-end">
                <div className="col">
                    <Button type="link" onClick={resetForm}>Limpiar Campos</Button>
                </div>
                <div className="col">
                    <Button type="ghost" htmlType="submit">Agregar</Button>
                </div>
            </div>
        </Form>
    )
}
