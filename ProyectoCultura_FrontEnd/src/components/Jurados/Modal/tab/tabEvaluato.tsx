import { useEffect, useState } from "react";
import { Header } from "semantic-ui-react";
import { Radio } from "antd";
import { IModalProps } from "../../InterfaceProp";
import axios from "axios";

const TabEvaluato =({datos,userState, changeState, handleObservacion, observacionData}: IModalProps)=> {
    const [statusJurado, setStatusJurado] = useState<any>(datos.status);

    const handleJuradoPostulado = () => {
        setStatusJurado("Postulado")
    }
    const handleRequisitosCumplidos = ({target}: any) => setCheck(target.value.includes('si'))
    
    const [ifCheck, setCheck] = useState({
        checked: true || false
    }) 
   const handleChange = ( e: any) =>{
        setCheck({
            checked: e.target.value

        })
        changeState(ifCheck)
    } 

        return (
            <>
                
                    <>
                        <Header size="small">
                            {/* Comentarios evaluador de jurados {datos.first_name}{" "}
                            {datos.middle_name} {datos.first_surname} {datos.second_surname} */}
                        </Header>
                       
                    </>
        
                    <>
                        <div className="form">
                        <div style={{display: 'flex', width: '100%', justifyContent:'center'}} className="descripcion-del-jurado">
                            
                           <textarea value={observacionData ? observacionData : ""} onChange={e => handleObservacion(e.target.value)} style={{width: '100%', height:'200px'}} />
                        </div>
                        {!userState && (
                            <>
                            <div>
                                ¿Cumple con los requisitos para ser jurado?
                            </div>
                            <div style={{ display: "flex" }}>
                              
                             
                                <span>Si</span>
                            
                               <Radio 
                               type="Radio"
                               value={false}
                               checked={ifCheck.checked === false}
                               onChange={handleChange}/>
                             
                              <span>No</span>
                                 <Radio 
                               type="Radio"
                               value={true}
                               checked={ifCheck.checked == true}
                               onChange={handleChange}/>
                                

                            </div>
                            </>
                        )}
                        </div>
                    </>
            </>
        );
    };

export default TabEvaluato