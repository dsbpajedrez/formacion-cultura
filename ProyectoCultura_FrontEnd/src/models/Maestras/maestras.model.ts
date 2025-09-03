export interface LineaConvocatoria {
    id?: number;
    nombre: string;
    fecha_actualizacion?: string;
    fecha_creacion?: string;
}

export interface Categorias {
    id?: number;
    nombre: string;
    linea_convocatoria_id?: number;
    fecha_actualizacion?: string;
    fecha_creacion?: string;
}

export interface Categoria {
    nombre: string;
}

export interface ActividadCronograma {
    id: number,
    nombre: string,
    fecha_creacion: string,
    fecha_actualizacion: string
}

export interface DocumentoAdministrativo {
    id: number,
    documento: string,
    tipo_participante?: string,
    tipo_participante_id?: number,
    fecha_creacion?: string,
    fecha_actualizacion?: string
    nombre?: string
}

export interface PostDocumentoAdministrativo {
    nombre: string,
    tipo_participante_id: any,
}


export interface DocumentoTecnico {
    id?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}

export interface Entidad {
    id?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}

export interface Ciclo {
    id?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}

export interface Area {
    id?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}


export interface LineaEstrategica {
    id?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}


export interface AreaCategoria {
    id_area?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}

export interface CategoriaArea {
    id?: number;
    nombre: string;
    area_id: number;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}

export interface Criterios {
    id?: number;
    nombre: string;
    fecha_creacion?: string;
    fecha_actualizacion?: string;
}