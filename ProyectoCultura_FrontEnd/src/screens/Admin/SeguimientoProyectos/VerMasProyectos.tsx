import { ConsoleSqlOutlined } from "@ant-design/icons";
import { Button, Menu, Modal, Row, Col, Image, List } from "antd";
import { useEffect, useState } from "react";
import apiMaestras from "../../../api/Maestras/api-maestras";
import apiParticipantes from "../../../api/Participantes/api-participantes";
import apiDocumentos from "../../../api/Documentos/api-documentos";
import EscudoAlcaldiaBlanco from "../../../assets/landing/medellin.png";
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Content } from "antd/lib/layout/layout";
import './style.scss'
const { SubMenu } = Menu;



type VerMasProyectosProps = {
    openModal: boolean,
    setOpenModal: Function,
    datos: any
}

export const VerMasProyectos = ({ openModal, setOpenModal, datos }: VerMasProyectosProps) => {

    const [juradosCriterios, setJuradosCriterios] = useState([])
    const [firmaJurado, setFotoJurado] = useState<any>()

    const onCancel = () => {
        setOpenModal(!openModal)
    }

    const numerosEnPalabras: string[] = [
      'Cero', 'Uno', 'Dos', 'Tres', 'Cuatro', 'Cinco', 'Seis', 'Siete', 'Ocho', 'Nueve',
      'Diez', 'Once', 'Doce', 'Trece', 'Catorce', 'Quince', 'Dieciséis', 'Diecisiete', 'Dieciocho', 'Diecinueve',
      'Veinte', 'Veintiuno', 'Veintidós', 'Veintitrés', 'Veinticuatro', 'Veinticinco', 'Veintiséis', 'Veintisiete', 'Veintiocho', 'Veintinueve',
      'Treinta', 'Treinta y uno', 'Treinta y dos', 'Treinta y tres', 'Treinta y cuatro', 'Treinta y cinco', 'Treinta y seis', 'Treinta y siete', 'Treinta y ocho', 'Treinta y nueve',
      'Cuarenta', 'Cuarenta y uno', 'Cuarenta y dos', 'Cuarenta y tres', 'Cuarenta y cuatro', 'Cuarenta y cinco', 'Cuarenta y seis', 'Cuarenta y siete', 'Cuarenta y ocho', 'Cuarenta y nueve',
      'Cincuenta', 'Cincuenta y uno', 'Cincuenta y dos', 'Cincuenta y tres', 'Cincuenta y cuatro', 'Cincuenta y cinco', 'Cincuenta y seis', 'Cincuenta y siete', 'Cincuenta y ocho', 'Cincuenta y nueve',
      'Sesenta', 'Sesenta y uno', 'Sesenta y dos', 'Sesenta y tres', 'Sesenta y cuatro', 'Sesenta y cinco', 'Sesenta y seis', 'Sesenta y siete', 'Sesenta y ocho', 'Sesenta y nueve',
      'Setenta', 'Setenta y uno', 'Setenta y dos', 'Setenta y tres', 'Setenta y cuatro', 'Setenta y cinco', 'Setenta y seis', 'Setenta y siete', 'Setenta y ocho', 'Setenta y nueve',
      'Ochenta', 'Ochenta y uno', 'Ochenta y dos', 'Ochenta y tres', 'Ochenta y cuatro', 'Ochenta y cinco', 'Ochenta y seis', 'Ochenta y siete', 'Ochenta y ocho', 'Ochenta y nueve',
      'Noventa', 'Noventa y uno', 'Noventa y dos', 'Noventa y tres', 'Noventa y cuatro', 'Noventa y cinco', 'Noventa y seis', 'Noventa y siete', 'Noventa y ocho', 'Noventa y nueve'
    ];

    const obtenerLetras = (num: number) => {
      if (num >= 0 && num <= 99) {
        return numerosEnPalabras[num];
      } else {
        return 'Sin dato';
      }
    }

    const imprimir = () => {
      const modalContent = document.getElementById('modal_custom')
      if (modalContent) {
        html2canvas(modalContent).then(canvas => {
          const imgData = canvas.toDataURL('image/png') // Convierte el canvas a datos de imagen
          const pdf = new jsPDF('p', 'mm', 'a4');
          pdf.addImage(imgData, 'PNG', 0, 0, 210, 297) // Agrega la imagen al documento PDF (tamaño A4)
          pdf.save('Evaluación de Proyecto.pdf') // Descarga el documento como 'documento.pdf'
        })
      }
    }

    const obtenerJuradosCriterios = async() => {
      const { data } = await apiParticipantes.obtenerJuradosCriterios(datos.id_postulacion)
      if (data.firma !== null) {
        const firma = await apiDocumentos.consultarArchivo(data[0].path_foto);
        if (firma && firma.data) {
            const reader = new FileReader();
            reader.readAsDataURL(firma.data);
            reader.onloadend = function () {
                const base64String = reader.result;
                setFotoJurado(base64String);
            }
        }
      }
      setJuradosCriterios(data)
    }

    const sumatoriaTotal = juradosCriterios.reduce((total, j) => {
        return total + j.criterios.reduce((criterioTotal, c) => criterioTotal + c.nota, 0)/juradosCriterios.length;
      }, 0);

    useEffect(() => {
      obtenerJuradosCriterios()
    }, [])

    // const [lineaConvocatoria, setLineaConvocatoria] = useState<any>({})
    // const obtenerLineaConvocatoria = async() => {
    //     try {
    //         // const { data } = await apiMaestras.obtenerLineaConvocatoria();
    //         // console.log(data)
    //         // const lineaConvocatoria = data.find((x: any) => x.id == datos.linea_convocatoria);

    //         // setLineaConvocatoria(lineaConvocatoria)
    //     } catch (error) {
    //         console.log(error)
    //     }
    // }

    // useEffect(() => {
    //     obtenerLineaConvocatoria()

    // })

    return (
      <div>
        <Modal
            className="ant-modal-close-x2"
            maskStyle={{
                backgroundColor: "rgba(6, 100, 144 ,0.8)",
              }}
            title={
                <div className="w-100 font-family-Monserrat-SemiBold font-size-14px">
                Detalles de evaluación
            </div>
            }
            visible={openModal}
            onCancel={onCancel}
            width={1612}
            footer={
              <div className="row">
                <div style={{display: 'flex', justifyContent: 'flex-end'}}>
                  <Button className="form_bg_btn button-blanco-radius" onClick={imprimir}>
                      Imprimir
                  </Button>
                  <Button className="button-blanco-radius" onClick={onCancel}>
                      Cerrar
                  </Button>
                </div>
              </div>
            }
        >
            <div id="modal_custom" className="font-size-16px">
              <div className="container-fluid border bg-light p-4">
                <div className="row">
                  <Image src={EscudoAlcaldiaBlanco} style={{ maxWidth: "20%"}} preview={false} />
                  <br />
                  <br />
                  <span className="md-title-text text-center">
                    <br />
                    SECRETARÍA DE CULTURA CIUDADANA
                  </span>
                  <br />
                  <span className="md-title-text text-center">
                    CONVOCATORIA DE FOMENTO Y ESTÍMULOS PARA EL ARTE Y LA CULTURA
                  </span>
                  <span className="md-title-text text-center">
                    2023
                  </span>
                </div>
                <br />
                <br />
                <div className="row" style={{display: 'flex', justifyContent: 'center', alignItems: 'center'}}>
                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="row">
                      <div className="col-md-12 font-family-Monserrat-SemiBold font-size-14px font-color-6C6868">
                        Nombre
                      </div>
                      <div className="font-family-Work-Sans font-size-14px font-color-4B4B4B">
                        {datos.nombre_propuesta}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="row">
                      <div className="col-md-12 font-family-Monserrat-SemiBold font-size-14px font-color-6C6868">
                          Código
                      </div>
                      <div className="font-family-Work-Sans font-size-14px font-color-4B4B4B">
                          {datos.radicado}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="row">
                      <div className="col-md-12 font-family-Monserrat-SemiBold font-size-14px font-color-6C6868">
                        Línea
                      </div>
                      <div className="font-family-Work-Sans font-size-14px font-color-4B4B4B">
                        {datos.linea_convocatoria}
                      </div>
                    </div>
                  </div>

                  <div className="col-12 col-md-6 col-lg-3">
                    <div className="row">
                      <div className="col-md-12 font-family-Monserrat-SemiBold font-size-14px font-color-6C6868">
                          Categoría
                      </div>
                      <div className="font-family-Work-Sans font-size-14px font-color-4B4B4B">
                          {datos.categoria_linea_convocatoria}
                      </div>
                    </div>
                  </div>

                </div>
              </div>
              <div className="container-fluid" style={{ marginTop: "10px", background: "white", padding: 20, borderRadius: "15px" }}>
                <Content className="category_mdl_box">
                  <Content className="category_head">
                    <span className="col-12 md-title-text">
                      Evaluación de jurados:
                    </span>
                  </Content>
                  <Content className="cat_listing">
                    <hr />
                    {juradosCriterios.map((j: any, idx: number) => {
                      const sumatoriaNotas = j.criterios.reduce((total: number, c: any) => total + c.nota, 0);
                      console.log('juradosCriterios =========', juradosCriterios)
                      return (
                        <List
                          style={{ paddingTop: "5px", paddingBottom: "5px", }}
                          itemLayout="horizontal"
                          dataSource={j.criterios}
                          header={
                            <div>
                              <List.Item style={{ background: '#ae3e97' }}>
                                <List.Item.Meta
                                  className="list_cat"
                                  title={
                                    <span className="cat_list_title font-family-Montserrat-Regular" style={{ padding:"10px", color:"white"}}>
                                      Jurado: 
                                      <span style={{ fontWeight: 'bold' }}> {`${j.primer_nombre} ${j.segundo_nombre ? j.segundo_nombre : ''} ${j.primer_apellido} ${j.segundo_apellido ? j.segundo_apellido : ''}`}</span>
                                    </span>}
                                />
                              </List.Item>
                            </div>
                          }
                          footer={
                            <div>
                              <List.Item style={{ background: '#faad1424' }}>
                                <List.Item.Meta
                                  className="list_cat"
                                  title={<span className="cat_list_title font-family-Montserrat-Regular" style={{ padding:"10px"}}>Puntaje total:</span>}
                                  description={<span className="cat_list_title font-family-Montserrat-Regular" style={{ padding:"10px"}}>Puntaje total en letras: <span style={{ fontWeight: 'bold'}}>{obtenerLetras(sumatoriaNotas)}</span></span>}
                                />
                                <div style={{ padding:"10px", fontWeight: 'bold', color: "orange" }}>{sumatoriaNotas}</div>
                              </List.Item>
                              {/*<div className="row">
                                {firmaJurado ?
                                  <Image src={firmaJurado} style={{ maxWidth: "50%"}} preview={false} /> : "SIN FIRMA"
                                }
                              </div>
                              */}
                            </div>
                          }
                          renderItem={(item: any, index: number) => (
                            <List.Item key={index} style={{ background: index % 2 === 0 ? '#f0f0f0' : 'white' }}>
                              <List.Item.Meta
                                className="list_cat"
                                title={<span className="cat_list_title font-family-Montserrat-Regular">{item.nombre}</span>}
                                description={<span className="cat_list_title font-family-Montserrat-Regular" style={{fontWeight: 'bold'}}>{item.observaciones}</span>}
                              />
                              <div style={{ padding:"10px", fontWeight: 'bold' }}>{item.nota}</div>
                            </List.Item>
                          )}
                        />
                      );
                    })}
                    <hr />
                    <div className="font-family-Montserrat-Bold font-size-14px" style={{ marginLeft: '80%' }}>
                      Puntaje promedio: {sumatoriaTotal}
                    </div>
                  </Content>
                </Content>
              </div>
            </div>
        </Modal>
      </div>
    )
}
