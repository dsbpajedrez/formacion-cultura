import { Modal, Button } from "antd";

interface IProps {
  visualizar: boolean;
  setVisualizar: any;
}

export const ModalVisualizarAviso: React.FC<IProps> = (props: IProps) => {

  const onCancel = () => {
    props.setVisualizar(false)
  }

  return (
    <Modal
      className="ant-modal-close-x2"
      maskStyle={{
        backgroundColor: "rgba(6, 100, 144 ,0.71)",
      }}
      visible={props.visualizar}
      onCancel={onCancel}
      width={800}
      footer={[
        <Button key="B_CERRAR_1" className="button-gray-ghost m-0" onClick={onCancel}>
          Cerrar
        </Button>,
      ]}
      cancelButtonProps={{ style: { display: "none" } }}
    >
      <div style={{ textAlign: 'center', fontSize: '1.2em' }}>
        <p style={{ fontSize: '1.5em', fontWeight: 'bold' }}>
          ¡Ya está abierta la Convocatoria para Jurados Altavoz!
        </p>
        <br />
        <p>
          Descarga los lineamientos, haz las observaciones que consideres y a partir del <strong style={{ fontSize: '1.5em', fontWeight: 'bold' }}>viernes 15 de marzo</strong>, sube la documentación e inscríbete.
        </p>
        <br />
        <p>
          ¡Nuestro festival espera por ti!
        </p>
      </div>
    </Modal>
  );
};
