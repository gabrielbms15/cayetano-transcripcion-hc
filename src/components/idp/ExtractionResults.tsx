import React from 'react';
import { ExtractedData, IdentityDocumentData, InvoiceData, InsurancePolicyData, SchemaType } from '@/types/idp';
import ResultsHeader from './ResultsHeader';

interface ExtractionResultsProps {
    data: ExtractedData;
    type: SchemaType;
    viewMode: 'form' | 'json';
    onToggleView: (mode: 'form' | 'json') => void;
    isProcessing: boolean;
}

export default function ExtractionResults({ data, type, viewMode, onToggleView, isProcessing }: ExtractionResultsProps) {
    const renderInvoiceForm = (invoiceData: InvoiceData) => {
        const items = Array.isArray(invoiceData.detalles)
            ? invoiceData.detalles
            : [invoiceData.detalles];

        const currency = Array.isArray(invoiceData.detalles)
            ? (invoiceData.detalles[0])?.moneda || ''
            : invoiceData.detalles?.moneda || '';

        return (
            <div className="space-y-8">
                {/* GENERAL INFO */}
                <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">RUC Emisor</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.emisor?.ruc || ''} placeholder="20470005727" readOnly />
                        </div>
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Razón Social Emisor</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.emisor?.razon_social || ''} readOnly />
                        </div>
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800 col-span-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Dirección Emisor</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.emisor?.direccion || ''} readOnly />
                        </div>

                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">RUC Cliente</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.cliente?.ruc || ''} placeholder="20100041953" readOnly />
                        </div>
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Razón Social Cliente</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.cliente?.razon_social || ''} readOnly />
                        </div>
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800 col-span-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Dirección Cliente</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.cliente?.direccion || ''} readOnly />
                        </div>
                    </div>
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Fecha Emisión</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.factura?.fecha_emision || ''} placeholder="DD/MM/AAAA" readOnly />
                        </div>
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Número Factura</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={invoiceData.factura?.numero_factura || ''} placeholder="E001-4268" readOnly />
                        </div>
                        <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                            <label className="text-[10px] font-bold text-slate-400 uppercase">Moneda</label>
                            <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={currency} placeholder="DOLAR AMERICANO" readOnly />
                        </div>
                    </div>
                </div>

                {/* LINE ITEMS */}
                <div className="space-y-4 mb-20">
                    <div className="flex items-center gap-2">
                        <span className="material-symbols-outlined text-slate-400 text-lg">list</span>
                        <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Detalle Items</h3>
                    </div>
                    <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#2a2d33]">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-slate-400 dark:bg-slate-800/50 text-[10px] uppercase font-bold text-slate-400">
                                <tr>
                                    <th className="px-4 py-3 text-total-dark">Cant.</th>
                                    <th className="px-4 py-3 text-total-dark">Unidad</th>
                                    <th className="px-4 py-3 text-total-dark">Descripción</th>
                                    <th className="px-4 py-3 text-right text-total-dark">Valor Unit.</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                {items.length > 0 ? items.map((item, index) => (
                                    <tr key={index}>
                                        <td className="px-4 py-3">{item.Cantidad}</td>
                                        <td className="px-4 py-3">{item["Unidad Medida"]}</td>
                                        <td className="px-4 py-3 font-medium">{item["Descripción"]}</td>
                                        <td className="px-4 py-3 text-right font-bold">{item["Valor Unitario"]}</td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td className="px-4 py-3 text-center text-slate-400" colSpan={4}>No items available</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        );
    };

    const renderIdentityForm = (identityData: IdentityDocumentData) => (
        <div className="space-y-8">
            <div className="space-y-4">
                {/* Personal Information */}
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-lg">person</span>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Información Personal</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800 col-span-1">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">DNI</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-lg font-bold text-primary p-0" type="text" value={identityData.numero_dni || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800 col-span-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Nombres</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.nombres || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Apellido Paterno</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.apellido_paterno || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Apellido Materno</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.apellido_materno || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">F. Nacimiento</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.fecha_nacimiento || ''} readOnly />
                    </div>
                </div>

                <div className="grid grid-cols-4 gap-4">
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Estado Civil</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.estado_civil || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Sexo</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.sexo || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">F. Emisión</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.fecha_emision || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">F. Caducidad</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.fecha_caducidad || ''} readOnly />
                    </div>
                </div>

                {/* Address Information */}
                <div className="flex items-center gap-2 mt-6">
                    <span className="material-symbols-outlined text-slate-400 text-lg">home_pin</span>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Dirección</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Departamento</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.departamento || ''} placeholder="-" readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Provincia</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.provincia || ''} placeholder="-" readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Distrito</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.distrito || ''} placeholder="-" readOnly />
                    </div>
                </div>
                <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                    <label className="text-[10px] font-bold text-slate-400 uppercase">Dirección Completa</label>
                    <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={identityData.direccion || ''} placeholder="-" readOnly />
                </div>
            </div>
        </div>
    );

    const renderInsuranceForm = (insuranceData: InsurancePolicyData) => (
        <div className="space-y-8">
            <div className="space-y-4">
                <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-slate-400 text-lg">policy</span>
                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Póliza: {insuranceData.tipo_seguro}</h3>
                </div>
                {/* Common Fields */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Compañía Aseguradora</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.compania_aseguradora || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Número de Póliza</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-lg font-bold text-primary p-0" type="text" value={insuranceData.numero_poliza || ''} readOnly />
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Asegurado</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.asegurado_nombre || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Documento Asegurado</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.documento_asegurado || ''} readOnly />
                    </div>
                </div>
                <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Fecha Inicio</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.fecha_inicio || ''} readOnly />
                    </div>
                    <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Fecha Fin</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.fecha_fin || ''} readOnly />
                    </div>
                    <div className="bg-slate-900 text-white p-4 rounded-xl border border-slate-800">
                        <label className="text-[10px] font-bold text-slate-400 uppercase">Precio</label>
                        <input className="w-full border-none focus:ring-0 bg-transparent text-xl font-bold p-0 text-primary" type="text" value={insuranceData.precio || ''} readOnly />
                    </div>
                </div>

                {/* Specific Fields: Vehicular */}
                {insuranceData.tipo_seguro?.toLowerCase().includes("vehicular") && (
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-lg">directions_car</span>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Detalle Vehicular</h3>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Tipo Seguro Vehicular</label>
                                <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.tipo_seguro_vehicular || '-'} readOnly />
                            </div>
                            <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Placa</label>
                                <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.vehiculo_placa || '-'} readOnly />
                            </div>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Marca / Modelo</label>
                                <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.vehiculo_marca_modelo || '-'} readOnly />
                            </div>
                            <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Año</label>
                                <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.vehiculo_ano || '-'} readOnly />
                            </div>
                            <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                <label className="text-[10px] font-bold text-slate-400 uppercase">Uso</label>
                                <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.vehiculo_uso || '-'} readOnly />
                            </div>
                        </div>
                    </div>
                )}

                {/* Specific Fields: Vida Ley, SCTR, Salud */}
                {/* These share some fields like suma_asegurada, numero_asegurados, tasa */}
                {(insuranceData.tipo_seguro?.toLowerCase().includes("vida") || insuranceData.tipo_seguro?.toLowerCase().includes("salud") || insuranceData.tipo_seguro?.toLowerCase().includes("sctr")) && (
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-lg">medical_services</span>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Detalle {insuranceData.tipo_seguro}</h3>
                        </div>
                        <div className="grid grid-cols-3 gap-4">
                            {insuranceData.suma_asegurada !== undefined && (
                                <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Suma Asegurada</label>
                                    <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.suma_asegurada || ''} readOnly />
                                </div>
                            )}
                            {insuranceData.numero_asegurados !== undefined && (
                                <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">N° Asegurados</label>
                                    <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.numero_asegurados || ''} readOnly />
                                </div>
                            )}
                            {insuranceData.tasa !== undefined && (
                                <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Tasa</label>
                                    <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.tasa || ''} readOnly />
                                </div>
                            )}
                            {insuranceData.cobertura_sctr !== undefined && (
                                <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Cobertura SCTR</label>
                                    <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.cobertura_sctr || ''} readOnly />
                                </div>
                            )}
                            {insuranceData.planilla_total !== undefined && (
                                <div className="bg-white dark:bg-[#2a2d33] p-4 rounded-xl border border-slate-200 dark:border-slate-800">
                                    <label className="text-[10px] font-bold text-slate-400 uppercase">Planilla Total</label>
                                    <input className="w-full border-none focus:ring-0 bg-transparent text-sm font-medium p-0" type="text" value={insuranceData.planilla_total || ''} readOnly />
                                </div>
                            )}
                        </div>
                    </div>
                )}

                {/* Specific Fields: Salud List */}
                {insuranceData.lista_asegurados && insuranceData.lista_asegurados.length > 0 && (
                    <div className="mt-6 space-y-4">
                        <div className="flex items-center gap-2">
                            <span className="material-symbols-outlined text-slate-400 text-lg">groups</span>
                            <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest">Lista de Asegurados</h3>
                        </div>
                        <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#2a2d33]">
                            <table className="w-full text-left text-sm">
                                <thead className="bg-slate-400 dark:bg-slate-800/50 text-[10px] uppercase font-bold text-slate-400">
                                    <tr>
                                        <th className="px-4 py-3">Nombre</th>
                                        <th className="px-4 py-3">DNI</th>
                                        <th className="px-4 py-3">Parentesco</th>
                                        <th className="px-4 py-3 text-right">Edad</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                    {insuranceData.lista_asegurados.map((person, index) => (
                                        <tr key={index}>
                                            <td className="px-4 py-3 font-medium">{person.nombre_completo}</td>
                                            <td className="px-4 py-3">{person.dni}</td>
                                            <td className="px-4 py-3">{person.parentesco}</td>
                                            <td className="px-4 py-3 text-right">{person.edad}</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                )}

            </div>
        </div>
    );

    return (
        <section className="flex-1 flex flex-col min-h-0 bg-slate-50 dark:bg-[#1a1c21] border-r border-slate-200 dark:border-slate-800">
            <ResultsHeader viewMode={viewMode} onToggleView={onToggleView} />

            <div className="flex-1 overflow-y-auto p-8 no-scrollbar flex flex-col">
                <div className="max-w-2xl mx-auto w-full flex flex-col gap-8 flex-1">

                    {viewMode === 'form' ? (
                        <div className="flex-1 flex flex-col">
                            {data && (
                                <div className="flex items-center gap-2 mb-8">
                                    <h3 className="text-sm font-bold text-slate-400 uppercase tracking-widest pl-1">General Information</h3>
                                    {isProcessing && <span className="text-xs text-primary animate-pulse">Extracting data...</span>}
                                </div>
                            )}
                            {type === 'invoice' && data && renderInvoiceForm(data as InvoiceData)}
                            {type === 'invoice' && !data && (
                                <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-500">
                                    Sube una factura para ver los datos extraidos.
                                </div>
                            )}

                            {type === 'identity' && data && renderIdentityForm(data as IdentityDocumentData)}
                            {type === 'identity' && !data && (
                                <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-500">
                                    Sube un documento de identidad para ver los datos extraidos.
                                </div>
                            )}

                            {type === 'insurance' && data && renderInsuranceForm(data as InsurancePolicyData)}
                            {type === 'insurance' && !data && (
                                <div className="flex-1 flex items-center justify-center p-8 text-center text-slate-500">
                                    Sube una poliza de seguro para ver los datos extraidos.
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="bg-total-dark/85 rounded-xl p-6 overflow-auto max-h-[600px] mb-20">
                            <pre className="text-xs text-accent-blue font-mono whitespace-pre-wrap">
                                {data ? JSON.stringify(data, null, 2) : 'No data available'}
                            </pre>
                        </div>
                    )}
                </div>
            </div>
        </section>
    );
}
