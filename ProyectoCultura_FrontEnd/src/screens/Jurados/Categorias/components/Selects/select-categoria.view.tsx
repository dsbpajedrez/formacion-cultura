import React, { useEffect} from 'react';
import { Col, Form, Row, Select } from 'antd';
import { Area } from '../../../../../models/JuradosModel/jurados.model';
import { UseVerConvocatorias } from "../../../../../hooks/UseVerConvocatorias";
const { Option } = Select;

type SelectCategoriaProps = {
    areas: Area[],
    handleConocimientoChange: any,
    handleAreaPrincipalChange: any
    areaPrincipal: any,
    conocimiento: any,
}


export const SelectCategoria = ({ areas, handleConocimientoChange, handleAreaPrincipalChange, areaPrincipal, conocimiento }: SelectCategoriaProps) => {

  const {
    getConvocatoriaPersistente,
    convocatoriaPersitente: convocatoria,
  } = UseVerConvocatorias();

  useEffect(() => {
    getConvocatoriaPersistente();
  }, []);

    return (
        <Form layout="vertical">
            <div className="row">
                <div className="col-12 col-md-6">
                    <Form.Item label="Tipo de conocimiento" className='no-margin'>
                        <Select placeholder="Seleccionar..." onChange={handleConocimientoChange} value={conocimiento}>
                            <Option value={1}>Experto con título de educación formal</Option>
                            <Option value={2}>Experto sin título de educación formal</Option>
                        </Select>
                    </Form.Item>
                </div>
                <div className="col-12 col-md-6">
                    <Form.Item label="Área principal de conocimiento">
                        {
                          !(convocatoria.nombre_convocatoria.includes('Altavoz')) && (
                            <Select
                                placeholder="Seleccionar..."
                                showSearch
                                filterOption={(input, option: any) =>
                                    option.children.toLowerCase().indexOf(input.toLowerCase()) >= 0
                                }
                                onChange={handleAreaPrincipalChange}
                                value={areaPrincipal}
                            >
                                {areas.map(({ id_area, nombre_area }) =>
                                  <Option key={id_area} value={id_area}>
                                      {nombre_area}
                                  </Option>
                                )}
                            </Select>
                          )
                        }
                        {
                          convocatoria.nombre_convocatoria.includes('Altavoz') && (
                            <Select
                                placeholder="Seleccionar..."
                                value={areaPrincipal}
                                onChange={handleAreaPrincipalChange}
                            >
                                {areas.map(({ id_area, nombre_area }) =>
                                  (nombre_area.includes('Altavoz')) && (
                                    <Option key={id_area} value={id_area}>
                                        {nombre_area}
                                    </Option>
                                  )
                                )}
                            </Select>
                          )
                        }
                    </Form.Item>
                </div>
            </div>
        </Form>
    )
}
