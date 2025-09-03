export interface Departamentos {
  id: number;
  nombre: string;
}

export interface Comunas {
  id: number;
  nombre: string;
}

export interface Municipio {
  id: number;
  nombre: string;
  departamento_id: number;
}

export interface Pais {
  id: number;
  prefijo: string;
  nombre: string;
}