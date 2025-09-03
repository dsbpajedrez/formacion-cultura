import { Header } from "../../../components/Landing/Header/haeder.view";
import { BannerPanel } from "../../Usuario/components/BannerPanel";
import { MenuUsuario } from "../../Usuario/components/MenuUsuario";
import { Footer } from "../../../components/Landing/Footer";
import { Row, Col,  Button, Table } from "antd";

export const VerficacionFormsJurados = () => {
  const columns = [
    {
      title: 'Formulario',
      dataIndex: 'formulario',
      key: 'formulario'
    },
    {
      title: 'Estado',
      dataIndex: 'estado',
      key: 'estado',
    },
    {
      title: (
        <Row className="width-100">
          <Col span={24} className="justify-content-center">
            Acciones
          </Col>
        </Row>
      ),
      width: 100,
      render: (datos: any, datos2: any, index: number) => (
        <Row className="width-100">
          <Col span={8}>
            <Button className="button-gray-ghost">Aceptar</Button>
          </Col>
          
        </Row>
      ),
    },
  ];

  const data = [
    {
      key: '1',
      formulario: 'Datos personales',
      estado: 'Compleado',
    },
    {
      key: '2',
      formulario: 'Areas de conocimiento',
      estado: 'Compleado',
    },
    {
      key: '3',
      formulario: 'Educacion formal',
      estado: 'Compleado',
    },
    {
      key: '4',
      formulario: 'Educacion no formal',
      estado: 'Compleado',
    },
    {
      key: '5',
      formulario: 'experiencia profesional',
      estado: 'Compleado',
    },
    {
      key: '6',
      formulario: 'Experiencia como jurado',
      estado: 'Compleado',
    },
    {
      key: '7',
      formulario: 'Publicaciones',
      estado: 'Compleado',
    },
    {
      key: '8',
      formulario: 'Reconocimiento',
      estado: 'Compleado',
    }
  ];

  return (
    <div>
      <Header />
      <BannerPanel />
      <Row
        className="width-100"
        style={{ paddingLeft: "5%", paddingRight: "3%", paddingTop: "16px", paddingBottom: "5%" }}
      >
        <MenuUsuario activeItem={1} />
        <Col span={19}>
          <Row className="width-100 justify-content-center">
            <Row className="container-titulo-usuario-logeado">
              <Col className="container-title-left-landing font-family-Montserrat-Regular font-size-24px font-color-FF8900">
                <span className="font-family-Montserrat-Bold">Hoja de vida </span> Jurado
              </Col>
            </Row>
            <Row className="width-100 justify-content-center">
              <Row style={{ width: "95%", marginTop: "16px" }} className="text-left">
                <Col span={24} className="font-size-14px font-family-Montserrat-Bold">
                  Genial, estás apunto de postularte como jurado.
                </Col>
              </Row>
            </Row>
            <Row className="width-100 justify-content-center">
                <Table columns={columns} dataSource={data} />   
            </Row>
          </Row>
        </Col>
      </Row>
      <Footer />
    </div>
  );
};
