import { useState } from "react";

interface LooseObject {
    [key: string]: any
}


export const useLocalidad = () => {
    const [diabledForm, setDiabledForm] = useState(true);
    const [obligatorios, setObligatorios] = useState<LooseObject>({
        area: false,
        localidad: false,
        direccion_ubicacion: false,
        tiempo_residencia: false,
        con_quien_reside: false,
        dependencia_economica: false,
        posee_discapacidad_fisica: false,
        // tipo_discapacidad: false,
        email: false,
        celular: false,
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

    const [isOtroReside, setIsOtroReside] = useState(false);
    const [isDiscapacidad, setIsDiscapacidad] = useState(false);
    const [isTipoDiscapacidad, setIsTipoDiscapacidad] = useState(false);
    const handleSelectChange = (value: any, name: string) => {

        if(name == "tipo_discapacidad"){
            if(value == "Otra"){
                setIsTipoDiscapacidad(true);
            } else {
                setIsTipoDiscapacidad(false);
            }
        }

        if(name == 'con_quien_reside'){
            if( value == "Otro"){
                setIsOtroReside(true)
            } else {
                setIsOtroReside(false)
            }
        }

        if(name == 'posee_discapacidad_fisica') {
            if( value == 'Si'){
                setIsDiscapacidad(true);
            } else {
                setIsDiscapacidad(false);
            }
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
        handleDateChange,
        isOtroReside,
        isDiscapacidad
    }
}
