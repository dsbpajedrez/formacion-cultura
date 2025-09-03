import { LeftOutlined, RightOutlined } from "@ant-design/icons";
import { Col, Empty, Row, Table } from "antd";
import { Dropdown, Icon } from "semantic-ui-react";
import { ReactComponent as IconFlechareg } from "../../../assets/flecha_reg.svg";

export const ProyectosEvaluar = () => {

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


    return (
        <div>
            <div className="row">
                <span className="font-family-Montserrat-SemiBold">
                    A continuación se listarán los proyectos que se le asignaron.
                </span>{" "}
                Recuerde que debe completar todas las evaluaciones asignadas para poder enviarlas.
            </div>
            <div className="row-shadow" style={{ marginBottom: "16px", marginTop: "16px" }}>
			<div className="row">
               <div className="col-12 col-md-6 pb-2 font-size-14px font-family-Montserrat-SemiBold">
                  Gestionar postulación de proyectos
               </div>
               <div className="col-12 col-md-6 pb-2">
                  <div className="row g-2">
                     <div className="col-10 col-md-10  col-xl-10 col-xxl-11 d-flex justify-content-end align-content-center">
                        <span className="pe-4 col d-flex justify-content-md-end">
                        Total : <span className="font-color-F28C02">12</span>
                        </span>  
                        <span className="d-flex flex-nowrap pt-1 justify-content-end font-family-Montserrat-Regular font-size-9px font-color-7E7E7E">
                        Registros por página
                        </span>
                     </div>
                     <div className="col-2 col-md-2 col-xl-2 col-xxl-1 justify-content-between">
                        <Dropdown
                        fluid
                        className="select-registros-adminconvocatoria no-margin"
                        defaultValue={10}
                        // options={cantidadRegistros}
                        icon={<IconFlechareg/>
                    }
                        // onChange={(e, { value }) => cambiarCantidadPaginas(e, value)}
                        />
                     </div>
                  </div>
               </div>
            </div>
			
			
		
                <div className="row justify-content-center">
                    <div className="col-12">
                        <Table
                            style={{ borderTop: "1px solid #C4C4C4" }}
                            locale={{ emptyText: <Empty description="No se han diligenciados datos para está sección" style={{ padding: "50px" }} /> }}
                            // pagination={{ position: ["bottomRight"], itemRender: itemRenderTable, pageSize: cantidadpáginas }}
                            columns={[]}
                            dataSource={[]}
                            scroll={{ x: 1500, y: 300 }}
                            size="small"
                            rowClassName="sizeTable table-row"
                            className="table-ant-design-modify"
                            bordered={false}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
