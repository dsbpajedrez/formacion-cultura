import React, { useEffect, useState } from "react";
// import { useHistory } from "react-router-dom";
import { useNavigate } from "react-router";
import { useDispatch, useSelector } from "react-redux";
// import { edicionConvocatoria } from "../../../../redux/actions/convocatoriaAction";
import axios from "axios";

// Ant Desing
import {
  Row,
  Col,
  Typography,
  Divider,
  Form,
  Input,
  Select,
  Radio,
  Button,
  InputNumber,
  Switch,
} from "antd";
import { useFormConvocatoria } from "./Hooks/useFormConvocatoria";
import { useOptionsSelect } from "./Hooks/useOptionsSelect";
import { edicionConvocatoria } from "../../../../redux/actions/convocatoriaAction";
import { BreadCrumbAdmin } from "../../../../components/Administrador/Breadcrumb/Breadcrumb";
import { HomeFilled } from "@ant-design/icons";

// Ant Controllers
const { Title, Paragraph, Text } = Typography;
const { TextArea } = Input;
const { Option } = Select;

export const InfoConvocatoria = () => {
  const {
    getLineaConvocatorias,
    lineaConvocatorias,
    categoriasLC,
    isDisabledCategorias,
    isEconomico,
    isBolsaConcursable,
    handleConvocatoriaSubmit,
    getConvocatoria,
    convocatoria,
    handleInputChange,
    setConvocatoria,
    errores_style,
    isDisabledForm,
    setIsDisabledForm,
    handleSelectChange,
    cargarConvocatoria,
  } = useFormConvocatoria();

  const {
    entidades,
    participaciones,
    ciclo,
    lineasEstrategicas,
    areas,
    coberturas,
    modalidadesEstimulo,
    tipoModalidades,
  } = useOptionsSelect();

  const history = useNavigate();
  const dispatch = useDispatch();
  const { idConvocatoria } = useSelector((state) => state.convocatoria);
  const { editarConvocatoria } = useSelector((state) => state.edicion);
  const { user } = useSelector((state) => state);

  useEffect(() => {
    let mounted = true;
    if (mounted) {
      // if(editarConvocatoria) {
      getConvocatoria(idConvocatoria, user, editarConvocatoria);
      // }
      getLineaConvocatorias();
      cargarConvocatoria();
    }
    return () => {
      mounted = false;
    };
  }, [dispatch]);

  // routes
  const routes = [{ nombre: "Crear convocatoria" }];

  return (
    <React.Fragment>
      <Row className="width-100">
        <Col span={24}>
          <BreadCrumbAdmin routes={routes} />
        </Col>
      </Row>
      <Row className="row-shadow" style={{ backgroundColor: "#FFF" }}>
        <Col span={24}>
          <Row className="width-100">
            <Col
              span={12}
              className="font-size-14px font-family-Montserrat-Bold"
            >
              Información General -{" "}
              <span className="font-size-10px font-family-Montserrat-Regular font-color-DB2828">
                Todos los campos son obligatorios
              </span>
            </Col>
            <Col
              span={12}
              className="font-size-10px font-color-707070 font-family-Montserrat-Regular justify-content-flex-end"
            >
              Código convocatoria {idConvocatoria}
            </Col>
          </Row>
        </Col>
        <Divider style={{ marginTop: "0px" }} />
        <Col span={24}>
          <Form
            layout="vertical"
            size="large"
            onFinish={handleConvocatoriaSubmit}
          >
            <Row gutter={[16, 16]}>
              <Col span={6}>
                <Form.Item label="Nombre convocatoria">
                  <Input
                    name="nombre_convocatoria"
                    value={convocatoria.nombre_convocatoria}
                    onChange={handleInputChange}
                  />
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="Línea convocatoria">
                  <Select
                    placeholder="Seleccionar..."
                    value={convocatoria.linea_convocatoria}
                    onChange={(value) =>
                      handleSelectChange(value, "linea_convocatoria")
                    }
                    dropdownClassName="testWrap"
                  >
                    {lineaConvocatorias.map(({ id, name }) => (
                      <Option key={id} value={id}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={7}>
                <Form.Item label="Categorias Línea convocatoria">
                  <Select
                    mode="multiple"
                    placeholder="Seleccionar..."
                    disabled={editarConvocatoria ? false : isDisabledCategorias}
                    dropdownClassName="testWrap"
                    value={convocatoria.categoria_linea_convocatoria}
                    onChange={(value) =>
                      handleSelectChange(value, "categoria_linea_convocatoria")
                    }
                  >
                    {categoriasLC.map(({ id, name }) => (
                      <Option key={id} value={id}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={5}>
                <Form.Item label="Entidad">
                  <Select
                    onChange={(value) => handleSelectChange(value, "entidad")}
                    value={convocatoria.entidad}
                  >
                    {entidades.map(({ id, name }) => (
                      <Option key={id} value={name}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="¿Quién puede participar?">
                  <Select
                    placeholder="Seleccionar..."
                    mode="multiple"
                    onChange={(value) =>
                      handleSelectChange(value, "tipo_participante")
                    }
                    value={convocatoria.tipo_participante}
                  >
                    {participaciones.map(({ id, name }) => (
                      <Option key={id} value={id}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item label="¿Seudónimos? - opcional">
                  <Radio.Group
                    name="pseudonimo"
                    value={convocatoria.pseudonimo}
                    onChange={handleInputChange}
                  >
                    <Radio value={true}>Sí</Radio>
                    <Radio value={false}>No</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Divider style={{ marginTop: "0px" }} />
              <Col span={6}>
                <Form.Item label="Ciclo">
                  <Select
                    placeholder="Seleccionar..."
                    onChange={(value) => handleSelectChange(value, "ciclo")}
                    value={convocatoria.ciclo}
                  >
                    {ciclo.map(({ id, name }) => (
                      <Option key={id} value={name}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="Línea estratégica">
                  <Select
                    placeholder="Seleccionar..."
                    onChange={(value) =>
                      handleSelectChange(value, "linea_estrategica")
                    }
                    value={convocatoria.linea_estrategica}
                  >
                    {lineasEstrategicas.map(({ id, name }) => (
                      <Option key={id} value={name}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={7}>
                <Form.Item label="Área">
                  <Select
                    placeholder="Seleccionar..."
                    mode="multiple"
                    maxTagCount="responsive"
                    onChange={(value) => handleSelectChange(value, "area")}
                    value={convocatoria.area}
                  >
                    {areas.map(({ id, name }) => (
                      <Option key={id} value={name}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={5}>
                <Form.Item label="Cobertura">
                  <Select
                    placeholder="Seleccionar..."
                    onChange={(value) => handleSelectChange(value, "cobertura")}
                    value={convocatoria.cobertura}
                  >
                    {coberturas.map(({ id, name }) => (
                      <Option key={id} value={name}>
                        {name}
                      </Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>
              <Col span={6}>
                <Form.Item label="¿En convenio? - opcional">
                  <Radio.Group
                    name="esconvenio"
                    value={convocatoria.esconvenio}
                    onChange={handleInputChange}
                  >
                    <Radio value={true}>Sí</Radio>
                    <Radio value={false}>No</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Col span={7}>
                <Form.Item label="¿Participa menor de edad? - opcional">
                  <Radio.Group
                    name="menor_edad"
                    onChange={handleInputChange}
                    value={convocatoria.menor_edad}
                  >
                    <Radio value={true}>Sí</Radio>
                    <Radio value={false}>No</Radio>
                  </Radio.Group>
                </Form.Item>
              </Col>
              <Divider style={{ marginTop: "0px" }} />

              <Col span="24">
                <Row>
                  <Col span={24} style={{ maxWidth: "24%" }}>
                    <Form.Item label="Modalidad de estímulo - opcional">
                      <Select
                        placeholder="Seleccionar..."
                        onChange={(value) =>
                          handleSelectChange(value, "modalidad")
                        }
                        value={convocatoria.modalidad}
                      >
                        {modalidadesEstimulo.map(({ id, name }) => (
                          <Option key={id} value={name}>
                            {name}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                </Row>
              </Col>
              <Col span="24">
                <Row gutter={[16, 16]}>
                  <Col
                    span={`${isEconomico ? 8 : 24}`}
                    style={{ maxWidth: isEconomico ? "25%" : "24%" }}
                  >
                    <Form.Item label="Tipo de estímulo">
                      <Select
                        placeholder="Seleccionar..."
                        onChange={(value) =>
                          handleSelectChange(value, "tipo_estimulo")
                        }
                        value={convocatoria.tipo_estimulo}
                      >
                        {tipoModalidades.map(({ id, name }) => (
                          <Option key={id} value={name}>
                            {name}
                          </Option>
                        ))}
                      </Select>
                    </Form.Item>
                  </Col>
                  {isEconomico && (
                    <>
                      <Col span={6}>
                        <Form.Item label="Valor total de recursos">
                          <InputNumber
                            controls={false}
                            formatter={(value) =>
                              `$ ${value}`.replace(/\B(?=(\d{3})+(?!\d))/g, ",")
                            }
                            parser={(value) => value.replace(/\$\s?|(,*)/g, "")}
                            style={{ width: "55%" }}
                            min={0}
                            value={convocatoria.valor_total_entg}
                            onChange={(value) =>
                              handleSelectChange(value, "valor_total_entg")
                            }
                          />
                        </Form.Item>
                      </Col>
                      <Col span={6}>
                        <Form.Item label="Bolsa Concursable">
                          <Switch
                            checked={convocatoria.bolsa_concursable}
                            onChange={(value) =>
                              handleSelectChange(value, "bolsa_concursable")
                            }
                          />
                        </Form.Item>
                      </Col>
                      {isBolsaConcursable && (
                        <Col span={6}>
                          <Form.Item label="Número de estímulos">
                            <InputNumber
                              min={0}
                              value={convocatoria.num_estimulos}
                              onChange={(value) =>
                                handleSelectChange(value, "num_estimulos")
                              }
                            />
                          </Form.Item>
                        </Col>
                      )}
                    </>
                  )}
                </Row>
              </Col>
              <Divider style={{ marginTop: "0px" }} />
              <Col span={12}>
                <Form.Item
                  label="Objeto" /* rules={[{ required: true, message: "" }]} */
                >
                  <TextArea
                    value={convocatoria.objetivo}
                    name="objetivo"
                    onChange={handleInputChange}
                    rows={4}
                    showCount
                    maxLength={250}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Descripción corta" /* rules={[{ required: true, message: "" }]} */
                >
                  <TextArea
                    value={convocatoria.descripcion_corta}
                    name="descripcion_corta"
                    onChange={handleInputChange}
                    rows={4}
                    showCount
                    maxLength={250}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="¿Quién no puede participar?"

                  // rules={[{ required: true, message: "" }]}
                >
                  <TextArea
                    value={convocatoria.noparticipa}
                    name="noparticipa"
                    onChange={handleInputChange}
                    rows={4}
                    showCount
                    maxLength={250}
                  />
                </Form.Item>
              </Col>
              <Col span={12}>
                <Form.Item
                  label="Perfíl participante"

                  // rules={[{ required: true, message: "" }]}
                >
                  <TextArea
                    value={convocatoria.perfil_participante}
                    name="perfil_participante"
                    onChange={handleInputChange}
                    rows={4}
                    showCount
                    maxLength={250}
                  />
                </Form.Item>
              </Col>
              <Col span={24}>
                <Row justify="end">
                  <Col>
                    <Button
                      className="button-azul-radius"
                      type="default"
                      htmlType="submit"
                      disabled={isDisabledForm}
                    >
                      Guardar y continuar
                    </Button>
                  </Col>
                </Row>
              </Col>
            </Row>
          </Form>
        </Col>
      </Row>
    </React.Fragment>
  );
};
