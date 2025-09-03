import React, { useState } from "react";
// models
import { PostulacionModel } from "../../../models/PostulacionesModel/postulacion.model";
// styled components
import { Col, Row, Modal, Table, Button, Empty } from "antd";
// hooks
import { useGestionarPostulaciones } from "../../../hooks/useGestionarPostulaciones";
import { useMisPostulaciones } from "../../../hooks/useMisPostulaciones";
// icons
import { EyeOutlined, LeftOutlined, RightOutlined } from "@ant-design/icons";
import { ModalVisualizarDocumentos } from "../../../components/Generales/ModalVisualizarDocumentos";
// components
import { ModalAceptar } from "./ModalAceptar";

interface IProps {
  postulacion: PostulacionModel;
  postulaciones: Array<PostulacionModel>;
}

export const CardsPostulaciones: React.FC<IProps> = (props: IProps) => {
  // guardar documentos tecnicos
  // const { guardarArchivosAdministrativos } = useDocumentosAdministrativos();
  // const { guardarArchivosTecnicos } = useDocumentosTecnicos();
  const { descargarArchivo } = useGestionarPostulaciones();
  const { guardarArchivosAdministrativos, setPostulacionState } = useMisPostulaciones();
  // modal
  const [modal, setModal] = useState<boolean>(false);
  const [modaldocumento, setModalDocumento] = useState<boolean>(false);
  const [documento, setDocumento] = useState<string>("");
  const [aceptarmodaldocumento, setAceptarModalDocumento] = useState<boolean>(false);
  const [indexdocumento, setIndexDocumento] = useState<number>(0);
  const [tipodocumento, setTipodocumento] = useState<string>("");
  const [nombredocumento, setNombreDocumento] = useState<string>("");
  const [evento, setEvento] = useState<any>({});
  const [datosdocumento, setDatosDocumento] = useState<any>({});
  const AceptarModalDocumento = () => {
    props.postulacion.documentos_administrativos[indexdocumento].checksubsanable = false;
    props.postulacion.documentos_administrativos[indexdocumento].checksubsanado = true;
    props.postulacion.documentos_administrativos[indexdocumento].url_participante = nombredocumento;
    guardarArchivosAdministrativos(datosdocumento, evento, indexdocumento, props.postulaciones);
    return setAceptarModalDocumento(false);
  };
  const CancelarModalDocumento = () => {
    setAceptarModalDocumento(false);
    var inputs: HTMLElement = document.getElementsByClassName("inputs-ref")[indexdocumento] as HTMLElement;
    inputs.click();
    return setIndexDocumento(indexdocumento);
  };
  const AceptarModal = () => {
    return setModal(false);
  };
  // pagination postulaciones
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
  // colores estados
  const coloresestados = {
    Subsanar: "#f5973d",
    Subsanado: "#f28c02",
    Rechazado: "#db2828",
    Aceptado: "#00904C",
    "Sin verificar": "black",
  };
  //   columnas modal
  // const columnasDocumentaciontecnicaModal = [
  //   {
  //     title: "Nombre documentos",
  //     width: 30,
  //     dataIndex: "url_participante",
  //     key: "url_participante",
  //   },
  //   {
  //     title: "Tipo de documento",
  //     width: 30,
  //     render: (datos: any) => (
  //       <>
  //         <div className="row">
  //           <div className="col-12">{datos.descripcion}</div>
  //           <div className="col-12">
  //             <Button
  //               className="button-azul-ghost no-margin"
  //               onClick={() => {
  //                 setDocumento(datos.url_participante);
  //                 setModalDocumento(true);
  //               }}
  //             >
  //               VER
  //             </Button>
  //             <Button className="button-azul-ghost no-margin" onClick={() => descargarArchivo(datos.url_participante)}>
  //               DESCARGAR
  //             </Button>
  //           </div>
  //         </div>
  //       </>
  //     ),
  //   },
  // ];
  const columnasDocumentacionadministrativaModal = [
    {
      title: "Tipo de documento",
      width: 100,
      dataIndex: "descripcion",
      key: "descripcion",
    },
    {
      title: "Nombre documentos",
      width: 200,
      dataIndex: "url_participante",
      key: "url_participante",
    },
    {
      title: (
        <div className="row">
          <div className="col-4 justify-content-center">
            Acciones
          </div>
          <div className="col-4 justify-content-center font-size-10px font-color-707070">
            Subsanar
          </div>
          <div className="col-4 justify-content-center font-size-10px font-color-707070">
            Ver
          </div>
        </div>
      ),
      width: 30,
      render: (datos: any, record: any, index: any) => {
        console.log(datos, "estos son los documentos");
        if (datos.checkaceptar)
          return (
            <>
              <div className="row">
                <div className="col-6">
                  <label className="inputs-ref justify-content-center" style={{ color: coloresestados["Aceptado"] }}>
                    Aceptado
                  </label>
                </div>
                <div className="col-6 justify-content-center">
                  <EyeOutlined
                    onClick={() => {
                      setDocumento(datos.url_participante);
                      setModalDocumento(true);
                    }}
                  />
                  <input className="inputs-ref-subsanable-mis-postulaciones" type="file" hidden />
                </div>
              </div>
            </>
          );
        if (datos.checksubsanable)
          return (
            <>
              <div className="row">
                <div className="col-6 justify-content-center">
                  <Button
                    className="button-azul-ghost font-size-10px no-margin"
                    style={{ color: coloresestados["Subsanar"] }}
                    onClick={() => {
                      var inputs: HTMLElement = document.getElementsByClassName(
                        "inputs-ref-subsanable-mis-postulaciones"
                      )[index] as HTMLElement;
                      inputs.click();
                      return setIndexDocumento(index);
                    }}
                  >
                    SUBSANAR
                  </Button>
                  <input
                    className="inputs-ref-subsanable-mis-postulaciones"
                    type="file"
                    hidden
                    onChange={(e) => {
                      if (e.target.files!.length > 0) {
                        // props.postulacion.documentos_administrativos[index].checksubsanable = false;
                        // props.postulacion.documentos_administrativos[index].checksubsanado = true;
                        const { name } = e.target.files![0];
                        // props.postulacion.documentos_administrativos[index].url_participante = name;
                        setTipodocumento(datos.descripcion);
                        setNombreDocumento(name);
                        setDatosDocumento(datos);
                        setEvento(e);
                        return setAceptarModalDocumento(true);
                        // guardarArchivosAdministrativos(datos, e, index, props.postulaciones);
                      }
                      e.target.value = ""
                    }}
                  />
                </div>
                <div className="col-6 justify-content-center">
                  {datos.url_participante === "" ? (
                    <EyeOutlined />
                  ) : (
                    <EyeOutlined
                      onClick={() => {
                        setDocumento(datos.url_participante);
                        setModalDocumento(true);
                      }}
                    />
                  )}
                </div>
              </div>
            </>
          );
        if (datos.checkcancelar)
          return (
            <>
              <div className="row">
                <div className="col-6">
                  <label className="inputs-ref justify-content-center" style={{ color: coloresestados["Rechazado"] }}>
                    Rechazado
                  </label>
                </div>
                <div className="col-6 justify-content-center">
                  <EyeOutlined
                    onClick={() => {
                      setDocumento(datos.url_participante);
                      setModalDocumento(true);
                    }}
                  />
                  <input className="inputs-ref-subsanable-mis-postulaciones" type="file" hidden />
                </div>
              </div>
            </>
          );
        if (datos.checksubsanado)
          return (
            <>
              <div className="row">
                <div className="col-6">
                  <label className="inputs-ref justify-content-center" style={{ color: coloresestados["Subsanado"] }}>
                    Subsanado
                  </label>
                </div>
                <div className="justify-content-center">
                  <EyeOutlined
                    onClick={() => {
                      setDocumento(datos.url_participante);
                      setModalDocumento(true);
                    }}
                  />
                  <input className="inputs-ref-subsanable-mis-postulaciones" type="file" hidden />
                </div>
              </div>
            </>
          );
        if (!datos.checksubsanado && !datos.checkcancelar && !datos.checksubsanable && !datos.checkaceptar) {
          return (
            <>
              <div className="row">
                <div className="col-6">
                  <label
                    className="inputs-ref justify-content-center"
                    style={{ color: coloresestados["Sin verificar"] }}
                  >
                    Sin verificar
                  </label>
                </div>
                <div className="col-6 justify-content-center">
                  <EyeOutlined
                    onClick={() => {
                      setDocumento(datos.url_participante);
                      setModalDocumento(true);
                    }}
                  />
                </div>
              </div>
            </>
          );
        }
      },
    },
  ];
  return (
    <div>
      <div
        className="row card-convocatorias-participante"
        onClick={() => {
          setModal(true);
          return setPostulacionState(props.postulacion);
        }}
      >
        <div className="col-12">
          <div className="row title-card-convocatorias-participante">
            <div
              className="col-12 font-family-Montserrat-Bold justify-content-flex-end font-size-14px"
              
              style={{ padding: "6%" }}
            >
              Estado: {props.postulacion.estado}
            </div>
            <div
              className="col-12 font-family-Montserrat-Bold font-size-20px font-weight-600"
              style={{ paddingBottom: "8%", lineHeight: "normal" }}
              
            >
              {props.postulacion.nombre_convocatoria}
            </div>
          </div>
          <div className="container">
            <div className="row" style={{paddingBottom: "2%" }}>
              <div className="col-12 font-family-Montserrat-Regular font-size-13px font-weight-normal">
                <span className="font-family-Montserrat-SemiBold">Categorias:</span>{" "}
                {props.postulacion.categoria_linea_convocatoria !== null
                  ? props.postulacion.categoria_linea_convocatoria.map((data: any, index: number) => {
                      if (props.postulacion.categoria_linea_convocatoria.length - 1 === index) {
                        return ` ${data.text}`;
                      }
                      return `${data.text}, `;
                    })
                  : null}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Modal
        title={`Propuesta - ${props.postulacion.id_postulacion}`}
        style={{ top: 20 }}
        visible={modal}
        onCancel={AceptarModal}
        // okText={"Aceptar"}
        closable={false}
        closeIcon=""
        width={window.innerWidth * 0.6}
        footer={[
          <Button className="button-gray-ghost" onClick={AceptarModal}>
            CERRAR
          </Button>,
        ]}
        cancelButtonProps={{ style: { display: "none" } }}
        // okButtonProps={{
        //   style: { backgrounddivor: "#1faeef", borderRadius: "11px" },
        // }}
      >
        <div className="row">
          <div className="col-12 font-family-Montserrat-Regular font-size-13px">
            {props.postulacion.nombre_propuesta}
          </div>
          <div className="col-12 font-family-Montserrat-Regular font-size-13px">
            <span className="font-family-Montserrat-SemiBold">Categoria:</span>{" "}
            {props.postulacion.categoria_linea_convocatoria !== null
              ? props.postulacion.categoria_linea_convocatoria.map((data: any, index: number) => {
                  if (props.postulacion.categoria_linea_convocatoria.length - 1 === index) {
                    return ` ${data.text}`;
                  }
                  return `${data.text}, `;
                })
              : null}
          </div>
          <div className="col-12 font-family-Montserrat-Regular font-size-13px">
            {props.postulacion.tipo_participante === "1"
              ? "Persona Natural"
              : props.postulacion.tipo_participante === "2"
              ? "Persona Juridica"
              : props.postulacion.tipo_participante === "3"
              ? "Grupo Conformado"
              : null}
          </div>
          {/* <div className="col-12 font-family-Montserrat-Regular font-size-13px">
            <label className="font-family-Montserrat-SemiBold">Documentos Técnicos</label>
            <Table
              size="small"
              className="table-ant-design-modify"
              columns={columnasDocumentaciontecnicaModal}
              locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
              pagination={{
                position: ["bottomRight"],
                itemRender: itemRenderTable,
                pageSize: 5,
                hideOnSinglePage: true,
              }}
              dataSource={props.postulacion.documentos_tecnicos}
            />
          </div> */}
          <div className="col-12 font-family-Montserrat-Regular font-size-13px">
            <label className="font-family-Montserrat-SemiBold">Documentos Administrativos</label>
            <Table
              size="small"
              className="table-ant-design-modify"
              columns={columnasDocumentacionadministrativaModal}
              locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
              pagination={{
                position: ["bottomRight"],
                itemRender: itemRenderTable,
                pageSize: 5,
                hideOnSinglePage: true,
              }}
              dataSource={props.postulacion.documentos_administrativos}
            />
          </div>
        </div>
      </Modal>
      <ModalVisualizarDocumentos
        visualizar={modaldocumento}
        state={{ documento: documento }}
        setVisualizar={setModalDocumento}
        tipo="participante"
      />
      <ModalAceptar
        modal={aceptarmodaldocumento}
        AceptarModal={AceptarModalDocumento}
        CancelarArchivo={CancelarModalDocumento}
        CancelarModal={() => setAceptarModalDocumento(false)}
        TipoDocumento={tipodocumento}
        NombreArchivo={nombredocumento}
      />
    </div>
  );
};
