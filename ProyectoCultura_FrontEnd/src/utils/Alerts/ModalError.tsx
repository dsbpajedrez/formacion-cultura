import { Button, Modal } from 'antd';
import React, { FC } from 'react'

interface IProps {
    visualizar: boolean;
    setVisualizar: any;
    onAceptar: any;
    titlle?: string;
    description: string;
    subdescription?: string;
}

const ModalError: FC<IProps> = ({ visualizar, setVisualizar, onAceptar, titlle = "Este proceso no fue completado", description, subdescription }) => {
    return (
        <Modal
            // title=""
            visible={visualizar}
            onCancel={onAceptar}
            maskStyle={{
                background: "rgba(162, 103, 95, 0.85)",
            }}
            width={662}
            footer={[
                <div className="text-center">
                    <Button onClick={onAceptar} className="button-azul-radius" style={{ marginTop: 0, marginBottom: 0 }} htmlType="submit">
                        Aceptar
                    </Button>
                </div>
            ]}
            cancelButtonProps={{ style: { display: "none" } }}
        >
            <div className="container-fluid">
                <div className="row">
                    <div className="col-12 font-size-24px font-color-AD0808 font-family-Montserrat-SemiBold justify-content-center">
                        {titlle}
                    </div>
                    <div className="text-center col-12 font-family-Montserrat-Regular font-size-14px justify-content-center font-color-000000 mt-2">
                        {description}
                    </div>
                    <div className="text-center col-12 font-family-Montserrat-bold font-size-14px justify-content-center mt-1 font-color-000000">
                        {subdescription && subdescription}
                    </div>
                </div>
            </div>
        </Modal>
    )
}

export default ModalError;