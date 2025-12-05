import React from 'react';
import { Home, Calculator, MessageSquareText, CheckCircle } from 'lucide-react';
import { AppSection } from '../types';

interface HeroProps {
  onNavigate: (section: AppSection) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <div className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-6 pb-24 pt-10 sm:pb-32 lg:flex lg:px-8 lg:py-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 lg:pt-8">
          <div className="mt-24 sm:mt-32 lg:mt-16">
            <a href="#" className="inline-flex space-x-6">
              <span className="rounded-full bg-blue-600/10 px-3 py-1 text-sm font-semibold leading-6 text-blue-600 ring-1 ring-inset ring-blue-600/10">
                Novedad
              </span>
              <span className="inline-flex items-center space-x-2 text-sm font-medium leading-6 text-gray-600">
                <span>Subsidios 2025 actualizados</span>
              </span>
            </a>
          </div>
          <h1 className="mt-10 text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
            Tu sueño de tener casa propia en Colombia
          </h1>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Descubre el paso a paso, simula tu crédito y recibe asesoría inteligente para comprar vivienda VIS o No VIS. Todo en un solo lugar.
          </p>
          <div className="mt-10 flex items-center gap-x-6">
            <button
              onClick={() => onNavigate(AppSection.SIMULATOR)}
              className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            >
              Simular Crédito
            </button>
            <button
              onClick={() => onNavigate(AppSection.GUIDE)}
              className="text-sm font-semibold leading-6 text-gray-900 flex items-center gap-1"
            >
              Ver Guía <span aria-hidden="true">→</span>
            </button>
          </div>
        </div>
        <div className="mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mt-0 lg:mr-0 lg:max-w-none lg:flex-none xl:ml-32">
          <div className="max-w-3xl flex-none sm:max-w-5xl lg:max-w-none">
            <div className="-m-2 rounded-xl bg-gray-900/5 p-2 ring-1 ring-inset ring-gray-900/10 lg:-m-4 lg:rounded-2xl lg:p-4">
              <img
                src="https://picsum.photos/1200/800?grayscale"
                alt="App screenshot"
                className="w-[76rem] rounded-md shadow-2xl ring-1 ring-gray-900/10 opacity-90"
              />
            </div>
          </div>
        </div>
      </div>
      
      {/* Feature section */}
      <div className="mx-auto mt-8 max-w-7xl px-6 lg:px-8 pb-20">
        <div className="mx-auto max-w-2xl lg:text-center">
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Todo lo que necesitas saber
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <Calculator className="h-5 w-5 flex-none text-blue-600" />
                Simulador Financiero
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Calcula cuotas mensuales estimadas y tu capacidad de endeudamiento basada en ingresos reales.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <CheckCircle className="h-5 w-5 flex-none text-blue-600" />
                Guía Paso a Paso
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Desde el ahorro programado hasta la entrega de llaves. Entiende los trámites notariales y bancarios.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <MessageSquareText className="h-5 w-5 flex-none text-blue-600" />
                Asesor IA
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Resuelve dudas sobre Mi Casa Ya, tasas de interés y términos legales con nuestro asistente inteligente.</p>
              </dd>
            </div>
          </dl>
        </div>
      </div>
    </div>
  );
};

export default Hero;