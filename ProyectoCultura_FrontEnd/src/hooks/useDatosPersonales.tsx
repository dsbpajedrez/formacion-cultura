import { useState } from "react";

interface LooseObject {
    [key: string]: any
}

export const useDatosPersonales = () => {

    const [diabledForm, setDiabledForm] = useState(true);
    const [obligatorios, setObligatorios] = useState<LooseObject>({
        tipo_agente: false,
        primer_nombre: false,
        primer_apellido: false,
        numero_documento: false,
        fecha_expedicion: false,
        fecha_nacimiento: false,
        sexo: false,
        departamento_nacimiento: false,
        municipio_nacimiento: false,
        departamento_residencia: false,
        municipio_residencia: false
    });

    const handleInputChange = (value: any, name: string) => {
        if (value !== '') {
            setObligatorios({
                ...obligatorios,
                [name]: true
            })
            obligatorios[name] = true;
            let array = Object.values(obligatorios);
            if (array.filter(data => data === false).length === 0) {
                setDiabledForm(false);
            }
        } else {
            setObligatorios({
                ...obligatorios,
                [name]: false
            })
            setDiabledForm(true);
        }


    }

    const handleSelectChange = (value: any, name: string) => {

        if( name == "numero_documento"){
            
        }

        if (value) {
            setObligatorios({
                ...obligatorios,
                [name]: true
            })

            obligatorios[name] = value;
            let array = Object.values(obligatorios);
            if (array.filter(data => data === false).length === 0) {
                setDiabledForm(false);
            }
        } else {
            setObligatorios({
                ...obligatorios,
                [name]: false
            })
            setDiabledForm(true);
        }


    }

    const handleDateChange = (date: any, name: string) => {
        if (date) {
            setObligatorios({
                ...obligatorios,
                [name]: true
            })
            obligatorios[name] = true;
            let array = Object.values(obligatorios);
            if (array.filter(data => data === false).length === 0) {
                setDiabledForm(false);
            }
        } else {
            setObligatorios({
                ...obligatorios,
                [name]: false
            })
            setDiabledForm(true);
        }

    }

   


    return {
        diabledForm,
        handleInputChange,
        handleSelectChange,
        handleDateChange
    }
}
