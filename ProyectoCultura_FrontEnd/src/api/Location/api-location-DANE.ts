import { BaseLocationService } from "../base/baseApiLocation";

export class LocationService extends BaseLocationService {

    async obtenerPaises() {
    try {
      const { data } = await this.axiosClient.get(`/lists?father=1&name=states`);
      return data.results;
    } catch (error) {
      throw new Error(`An unhandled exception in postConvocatoria with stack: ${error}`);
    }
  }
    async obtenerDepartamentos() {
    try {
      const { data } = await this.axiosClient.get(`/lists?father=1&name=states`);
      return data.results;
    } catch (error) {
      throw new Error(`An unhandled exception in postConvocatoria with stack: ${error}`);
    }
  }

  async obtenerCiudades(id_departamento: number) {
    try {
      let { data } = await this.axiosClient.get(`/lists?father=${id_departamento}&name=cities`);
      return data.results;
    } catch (error) {
      throw new Error(`An unhandled exception in obtenerCiudades with stack: ${error}`);
    }
  }


  async obtenerComunas() {
    try {
      let { data } = await this.axiosClient.get(`/lists?father=1&name=communes`);
      return data.results;
    } catch (error) {
      throw new Error(`An unhandled exception in obtenerCiudades with stack: ${error}`);
    }
  }

  async obtenerBarrios(id_comuna: number) {
    try {
      let { data } = await this.axiosClient.get(`/lists?father=${id_comuna}&name=neighborhoods`);
      return data.results;
    } catch (error) {
      throw new Error(`An unhandled exception in obtenerBarrios with stack: ${error}`);
    }
  }

 
}

export default new LocationService();
 

