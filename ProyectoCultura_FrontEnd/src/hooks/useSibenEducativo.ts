import React, { useState } from 'react';

interface LooseObject {
    [key: string]: any
}


export const useSibenEducativo = () => {

    const [diabledForm, setDiabledForm] = useState(true);
    const [obligatorios, setObligatorios] = useState<LooseObject>({
        tiene_sisben: false,
        parte_listado_censal: false,
        nivel_educativo_id: false,
        area_id: false,
        tipoingresos: false,
        principal_actividad_id: false,
        tiempo_actividad_principal: false,
        desarrolla_actividad: false,
        tipo_contrato: false,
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

    const [isSisben, setIsSisben] = useState(false);
    const [isListadoCensal, setIsListadoCensal] = useState(false);
    const [isRegimen, setIsRegimen] = useState(false);
    const [isOtraArea, setIsOtraArea] = useState(false);
    const [isActividadCual, setIsActividadCual] = useState(false);
    const [isDesarrollaActividad, setIsDesarrollaActividad] = useState(false);
    const [isOtraActividadActual, setIsOtraActividadActual] = useState(false);

    const handleSelectChange = (value: any, name: string)  => {
        
        if( name == "tiene_sisben"){
            if(value == "Si") {
                setIsSisben(true);
                setIsRegimen(false);
            } else {
                setIsSisben(false);
                setIsRegimen(true);
            }
        }

        if( name == "parte_listado_censal"){
            if ( value == "Si"){
                setIsListadoCensal(true);
            } else {
                setIsListadoCensal(false);
            }
        }

        if( name == "area_id"){
            if ( value == "Otra") {
                setIsOtraArea(true);
            } else {
                setIsOtraArea(false); setIsActividadCual(true);
            }
        }

        if( name == "principal_actividad_id"){
            if(value == "Otra"){
                setIsActividadCual(true);
            } else {
                setIsActividadCual(false);
            }
        }

        if( name == "desarrolla_actividad"){
            if(value == "Si"){
                setIsDesarrollaActividad(true);
            } else {
                setIsDesarrollaActividad(false);
            }
        }

        if( name == "actividadacual") {
            if( value == "Otra"){
                setIsOtraActividadActual(true);
            } else {
                setIsOtraActividadActual(false);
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


   

    return {
        diabledForm,
        handleInputChange,
        handleSelectChange,
        isSisben,
        isListadoCensal,
        isRegimen,
        isOtraArea,
        isActividadCual,
        isDesarrollaActividad,
        isOtraActividadActual
    }
}
