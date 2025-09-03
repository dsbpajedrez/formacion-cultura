import React, { useEffect } from "react";
import {
    Layout,
    Row,
    Col,
    Divider,
    Form,
    Button,
    Input,Modal
} from "antd";
import { Content } from "antd/lib/layout/layout";

export default function EvaluarProyectoModalAnexos(props: any) {

    return (
      
            <div>  
            
                <Layout
                    className="mb-2 model_info"
                    style={{ borderRadius: "15px", background:'white', width: '100%', padding: 20 }}
                >
                    <Content className='model__header btm_border'>
                        <Content className='mdl_header_containt'>
                            <div className="row">
                                <div className="col-12 font-size-14px">
                                    Previsualizacion: {props.jurado.proyecto.documentos_tecnicos[0].url_documento}
                                </div>
                            </div>
                        </Content>
                    </Content>
                    <Content className="evalu__top_mdl_box">
                        <Content className="evalu_inform_header"></Content>
                            <Content className="eval_cat_form_text p-1 form_paddin" style={{marginBottom: 20}}>
                            <iframe  
                                style={{width:'100%', height:'700px'}} 
                                title='documento' 
                                src={props.jurado.proyecto.documentos_tecnicos[0].url_documento}
                            >
                            </iframe>
                            </Content>
                            <Button onClick={()=>props.setVisible(false)} >Cerrar</Button>
                    </Content>
                </Layout>
            </div>
        
    );
}
