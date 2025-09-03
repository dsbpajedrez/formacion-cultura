import React, { useEffect, useState } from 'react'
import { BaseLocationService } from '../api/base/baseApiLocation'
import LocationService from '../api/Location/api-location-DANE'
import { DeparamentosModels, CiudadesModels } from '../models/LocationsModels/locationsUABU.model'

export const useLocations = () => {
    
    const [departamentos, setDepartamentos] = useState<Array<DeparamentosModels>>([]);
    const [ciudades, setCiudades] = useState<Array<CiudadesModels>>([]);
    const [comunas, serComunas] = useState<Array<CiudadesModels>>([]);
    const [barrios, setBarrios] = useState<Array<CiudadesModels>>([]);
    // const [experiencias, setExperiencias] = useState<Array<ExperienciaProfesionalModel>>([]);


    const obtenerDepartamentos = async() => {
        const departamentos = await LocationService.obtenerDepartamentos()
        //console.log(departamentos)
        return setDepartamentos(departamentos)
    }

    const obtenerCiudades = async(id_departamento: number) => {
        const ciudades = await LocationService.obtenerCiudades(id_departamento)
        return setCiudades(ciudades)
    }

    const obtenerComunas = async() => {
        const comunas = await LocationService.obtenerComunas()
        return serComunas(comunas)
    }

    const obtenerBarrios = async(id_comuna: any) => {
        const barrios = await LocationService.obtenerBarrios(id_comuna)
        return setBarrios(barrios)
    }

    return {
        obtenerDepartamentos,
        departamentos,
        obtenerCiudades,
        ciudades,
        obtenerComunas,
        comunas,
        obtenerBarrios,
        barrios,
    }


}