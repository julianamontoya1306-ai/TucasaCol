import React from 'react';
import { PiggyBank, Building2, FileText, Key, ScrollText } from 'lucide-react';

const Guide: React.FC = () => {
  const steps = [
    {
      title: '1. Diagnóstico Financiero y Ahorro',
      icon: <PiggyBank className="w-8 h-8 text-blue-600" />,
      content: 'Define tu presupuesto real. Se recomienda tener ahorrado al menos el 30% del valor de la vivienda para la cuota inicial. Comienza un Ahorro Programado o utiliza tus Cesantías.',
      details: ['Revisa reportes en Datacrédito', 'Abre cuenta de ahorro programado', 'Calcula subsidios disponibles (Mi Casa Ya)']
    },
    {
      title: '2. Búsqueda y Separación',
      icon: <Building2 className="w-8 h-8 text-blue-600" />,
      content: 'Busca proyectos VIS (Vivienda de Interés Social) o No VIS. Al elegir, firmarás un encargo fiduciario y pagarás la separación (aprox. $2-$5 millones).',
      details: ['Visita salas de ventas', 'Verifica la constructora', 'Firma hoja de negociación']
    },
    {
      title: '3. Aprobación del Crédito',
      icon: <FileText className="w-8 h-8 text-blue-600" />,
      content: 'Solicita el crédito hipotecario o leasing habitacional al banco. Necesitarás demostrar ingresos y estabilidad laboral.',
      details: ['Carta laboral', 'Extractos bancarios', 'Declaración de renta']
    },
    {
      title: '4. Legalización y Escrituración',
      icon: <ScrollText className="w-8 h-8 text-blue-600" />,
      content: 'Una vez el proyecto esté listo, se realiza el avalúo, estudio de títulos y firma de escrituras en notaría.',
      details: ['Gastos notariales (50% comprador)', 'Impuestos de registro', 'Derechos de registro']
    },
    {
      title: '5. Entrega de Vivienda',
      icon: <Key className="w-8 h-8 text-blue-600" />,
      content: 'Recibes las llaves. Realiza una inspección detallada del inmueble para garantías.',
      details: ['Acta de entrega', 'Manual de propietario', 'Activación de servicios públicos']
    }
  ];

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <h2 className="text-3xl font-bold text-slate-900 mb-8 text-center">Ruta para Comprar Vivienda</h2>
      
      <div className="space-y-12">
        {steps.map((step, idx) => (
          <div key={idx} className="relative flex gap-6 sm:gap-10">
            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 border-2 border-blue-100 shadow-sm z-10">
                {step.icon}
              </div>
              {idx !== steps.length - 1 && (
                <div className="w-0.5 h-full bg-slate-200 mt-4"></div>
              )}
            </div>
            
            <div className="flex-1 pt-2 pb-12">
              <h3 className="text-xl font-bold text-slate-900 mb-2">{step.title}</h3>
              <p className="text-slate-600 mb-4">{step.content}</p>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                <h4 className="text-sm font-semibold text-slate-800 mb-2 uppercase tracking-wide">Tareas Clave:</h4>
                <ul className="list-disc list-inside space-y-1">
                  {step.details.map((detail, dIdx) => (
                    <li key={dIdx} className="text-sm text-slate-600">{detail}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Guide;