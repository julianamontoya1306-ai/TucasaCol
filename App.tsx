import React, { useState } from 'react';
import { Home, Calculator, BookOpen, MessageSquareText, Menu, X } from 'lucide-react';
import { AppSection } from './types';
import Hero from './components/Hero';
import Simulator from './components/Simulator';
import Guide from './components/Guide';
import Advisor from './components/Advisor';

function App() {
  const [currentSection, setCurrentSection] = useState<AppSection>(AppSection.HOME);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigate = (section: AppSection) => {
    setCurrentSection(section);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navItems = [
    { label: 'Inicio', id: AppSection.HOME, icon: Home },
    { label: 'Guía de Compra', id: AppSection.GUIDE, icon: BookOpen },
    { label: 'Simulador', id: AppSection.SIMULATOR, icon: Calculator },
    { label: 'Asesor IA', id: AppSection.ADVISOR, icon: MessageSquareText },
  ];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <div 
                className="flex-shrink-0 flex items-center gap-2 cursor-pointer"
                onClick={() => navigate(AppSection.HOME)}
              >
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <Home className="text-white w-5 h-5" />
                </div>
                <span className="font-bold text-xl text-slate-800 tracking-tight">TuCasa<span className="text-blue-600">Col</span></span>
              </div>
              <div className="hidden sm:ml-10 sm:flex sm:space-x-8">
                {navItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigate(item.id)}
                    className={`${
                      currentSection === item.id
                        ? 'border-blue-500 text-slate-900'
                        : 'border-transparent text-slate-500 hover:border-slate-300 hover:text-slate-700'
                    } inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors h-16`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="-mr-2 flex items-center sm:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="inline-flex items-center justify-center p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-slate-100 bg-white absolute w-full shadow-lg">
            <div className="pt-2 pb-3 space-y-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => navigate(item.id)}
                  className={`${
                    currentSection === item.id
                      ? 'bg-blue-50 border-blue-500 text-blue-700'
                      : 'border-transparent text-slate-600 hover:bg-slate-50 hover:border-slate-300 hover:text-slate-800'
                  } block pl-3 pr-4 py-2 border-l-4 text-base font-medium w-full text-left flex items-center gap-2`}
                >
                  <item.icon className="w-4 h-4" />
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {currentSection === AppSection.HOME && <Hero onNavigate={navigate} />}
          
          {currentSection === AppSection.SIMULATOR && (
            <div className="animate-fade-in">
               <div className="mb-6">
                <h1 className="text-3xl font-bold text-slate-900">Simulador de Crédito Hipotecario</h1>
                <p className="text-slate-600 mt-2">Calcula la viabilidad de tu inversión según tus ingresos y gastos actuales.</p>
               </div>
               <Simulator />
            </div>
          )}
          
          {currentSection === AppSection.GUIDE && (
             <div className="animate-fade-in">
               <Guide />
             </div>
          )}
          
          {currentSection === AppSection.ADVISOR && (
            <div className="max-w-3xl mx-auto animate-fade-in">
              <div className="mb-6 text-center">
                <h1 className="text-3xl font-bold text-slate-900">Asesoría Personalizada</h1>
                <p className="text-slate-600 mt-2">Utiliza nuestra Inteligencia Artificial para resolver dudas específicas sobre la vivienda en Colombia.</p>
              </div>
              <Advisor />
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 md:flex md:items-center md:justify-between lg:px-8">
          <div className="mt-8 md:mt-0 md:order-1">
            <p className="text-center text-xs text-slate-400">
              &copy; 2024 TuCasaCol. Todos los derechos reservados. 
              Los resultados de las simulaciones son aproximados e informativos, no constituyen una oferta formal de crédito.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;