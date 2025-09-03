
import { Input } from "antd";

interface IProps {
    texto: any;
    setTexto: any;
    alltexto: any;
    name: string;
}

export const InputNumero: React.FC<IProps> = (props: IProps) => {
    return (
        <>
            <Input
                value={props.texto}
                onChange={(e) =>
                    
                    props.setTexto({ ...props.alltexto, [props.name]: e.target.value.replace(/[^0-9]+/g, "") })
                    
                }
            />
        </>
    );
}
