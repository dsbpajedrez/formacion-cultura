import { BasePostService } from "../base/baseApiPostulaciones";

export class PostulacionesService extends BasePostService {
  async crearPostulacion(values: any) {
    try {
      const { data } = await this.axiosClient.post(`/`, values);
      return data;
    } catch (error) {
      throw new Error(`An unhandled exception in crearPostulacion with stack: ${error}`);
    }
  }
  async consultarPostulaciones() {
    try {
      let { data } = await this.axiosClient.get(`/`);
      return data;
    } catch (error) {
      throw new Error(`An unhandled exception in consultarPostulaciones with stack: ${error}`);
    }
  }
  async consultarPostulacionesParticipante(id_participante: string) {
    try {
      let { data } = await this.axiosClient.get(`/${id_participante}`);
      return data;
    } catch (error) {
      throw new Error(`An unhandled exception in consultarPostulaciones with stack: ${error}`);
    }
  }
  async guardarDocumentos(id_postulacion: number, documentos: any, tipo: string) {
    try {
      let { data } = await this.axiosClient.post(`/guardarDocumentos/${id_postulacion}`, { documentos, tipo  });
      return data;
    } catch (error) {
      throw new Error(`An unhandled exception in consultarPostulaciones with stack: ${error}`);
    }
  }
}

export default new PostulacionesService();