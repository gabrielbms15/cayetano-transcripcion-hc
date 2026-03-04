export type SchemaType = 'invoice' | 'identity' | 'insurance';

export interface InvoiceData {
    factura: {
        numero_factura: string;
        fecha_emision: string;
    };
    emisor: {
        razon_social: string;
        direccion: string;
        ruc: string;
    };
    cliente: {
        razon_social: string;
        ruc: string;
        direccion: string;
    };
    detalles: {
        moneda: string;
        Cantidad: string;
        "Unidad Medida": string;
        "Descripción": string;
        "Valor Unitario": string;
    } | Array<{
        moneda?: string;
        Cantidad: string;
        "Unidad Medida": string;
        "Descripción": string;
        "Valor Unitario": string;
    }>;
}

export interface IdentityDocumentData {
    numero_dni: string;
    apellido_paterno: string;
    apellido_materno: string;
    nombres: string;
    fecha_nacimiento: string;
    fecha_emision: string;
    fecha_caducidad: string;
    sexo: string;
    estado_civil: string;
    // Fields not returned by API yet but needed for UI
    departamento?: string;
    provincia?: string;
    distrito?: string;
    direccion?: string;
}

export interface InsurancePolicyData {
    // Common fields
    compania_aseguradora: string;
    tipo_seguro: string;
    numero_poliza: string;
    asegurado_nombre: string;
    documento_asegurado: string;
    fecha_inicio: string;
    fecha_fin: string;
    precio: number | string;

    // Vehicular
    tipo_seguro_vehicular?: string;
    vehiculo_marca_modelo?: string;
    vehiculo_placa?: string;
    vehiculo_ano?: string;
    vehiculo_uso?: string;

    // Vida Ley
    suma_asegurada?: number | string;
    numero_asegurados?: number;
    tasa?: number | string;

    // Salud
    lista_asegurados?: Array<{
        nombre_completo: string;
        dni: string;
        parentesco: string;
        edad: number | string;
    }>;

    // SCTR
    cobertura_sctr?: string;
    planilla_total?: number | string;
}

export type ExtractedData = InvoiceData | IdentityDocumentData | InsurancePolicyData | null;
