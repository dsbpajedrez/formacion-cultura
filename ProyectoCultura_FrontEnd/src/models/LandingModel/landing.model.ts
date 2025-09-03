export interface LandingModelState {
  todaslasconvocatorias: Array<any>;
  convocatoriasslice: Array<object>;
  convocatoriasfiltradas: Array<object>;
  cantidad: number;
  incremento: number;
  perfil: Array<number>;
  area: Array<string>;
  linea_estrategicas: Array<any>;
  linea_estrategica: string;
  categoria_linea_convocatoria: string;
  categoria_linea_convocatorias: Array<any>;
  palabra_clave: string;
  buscarconvocatorias: Buscarconvocatoria;
  entidad: Array<object>;
  anios: Array<string | number>
}

export interface tipoparticipanteModel {
  text: string;
}

export interface areaModel {
  text: string;
}

interface Buscarconvocatoria {
  perfil_participante: string;
  area: string;
  linea_convocatoria: string;
  categoria_linea_convocatoria: string;
  buscar_palabra_clave: string;
  tipo_convocatoria: string;
  anio: Array<string | number>;
  entidad: string;
}
