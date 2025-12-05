import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { SimulationResult } from '../types';
import { AlertCircle, CheckCircle2, XCircle } from 'lucide-react';

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

const Simulator: React.FC = () => {
  const [income, setIncome] = useState<number>(3000000);
  const [expenses, setExpenses] = useState<number>(1000000);
  const [loanAmount, setLoanAmount] = useState<number>(100000000);
  const [termYears, setTermYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(16.0); // Annual Effective
  const [result, setResult] = useState<SimulationResult | null>(null);

  useEffect(() => {
    calculateLoan();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [income, expenses, loanAmount, termYears, interestRate]);

  const calculateLoan = () => {
    // Monthly interest rate from Effective Annual Rate
    const monthlyRate = Math.pow(1 + interestRate / 100, 1 / 12) - 1;
    const numberOfPayments = termYears * 12;

    // PMT formula
    const monthlyPayment =
      (loanAmount * monthlyRate) / (1 - Math.pow(1 + monthlyRate, -numberOfPayments));

    const totalPayment = monthlyPayment * numberOfPayments;
    const totalInterest = totalPayment - loanAmount;

    // Debt to Income
    const availableIncome = income - expenses; // Basic net check
    // Usually banks allow up to 30-40% of GROSS income for housing. 
    // We will use a conservative 30% of gross income as the limit for the installment.
    
    const debtToIncomeRatio = (monthlyPayment / income) * 100;
    
    // Viability rules (Simplified for Colombia context)
    // 30% rule for VIS/NO VIS usually applies to the installment vs income.
    let riskLevel: 'Bajo' | 'Medio' | 'Alto' = 'Bajo';
    if (debtToIncomeRatio > 30 && debtToIncomeRatio <= 40) riskLevel = 'Medio';
    if (debtToIncomeRatio > 40) riskLevel = 'Alto';

    const isViable = riskLevel !== 'Alto' && (income - expenses > monthlyPayment);

    // Max loan calculation based on 30% capacity
    const maxMonthlyCapacity = income * 0.30;
    const maxLoan = maxMonthlyCapacity * ((1 - Math.pow(1 + monthlyRate, -numberOfPayments)) / monthlyRate);

    setResult({
      monthlyPayment,
      totalInterest,
      totalPayment,
      debtToIncomeRatio,
      isViable,
      maxLoanAmount: maxLoan,
      riskLevel
    });
  };

  const chartData = result ? [
    { name: 'Capital', value: loanAmount },
    { name: 'Intereses', value: result.totalInterest },
  ] : [];

  const COLORS = ['#3b82f6', '#94a3b8'];

  return (
    <div className="bg-white py-12 px-4 sm:px-6 lg:px-8 rounded-lg shadow-sm border border-slate-200">
      <div className="md:grid md:grid-cols-2 md:gap-12">
        {/* Input Section */}
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-6 flex items-center gap-2">
            <span className="bg-blue-100 text-blue-600 p-2 rounded-lg">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 3.659c0 3.074-1.8 5.5-4 5.5s-4-2.426-4-5.5C7 6.164 15 2 15 2m0 0V0m0 2l-1 2" />
              </svg>
            </span>
            Datos Financieros
          </h2>

          <div>
            <label className="block text-sm font-medium text-slate-700">Ingresos Mensuales (COP)</label>
            <input
              type="range"
              min="1300000"
              max="20000000"
              step="100000"
              value={income}
              onChange={(e) => setIncome(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer mt-2 accent-blue-600"
            />
            <div className="mt-1 flex justify-between">
              <span className="text-xs text-slate-500">$1.3M</span>
              <input 
                type="number" 
                value={income} 
                onChange={(e) => setIncome(Number(e.target.value))}
                className="text-right font-bold text-blue-600 border-none bg-transparent focus:ring-0 p-0 w-32" 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Gastos Mensuales (COP)</label>
            <input
              type="range"
              min="0"
              max={income}
              step="50000"
              value={expenses}
              onChange={(e) => setExpenses(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer mt-2 accent-blue-600"
            />
             <div className="mt-1 text-right font-bold text-slate-600">{formatCurrency(expenses)}</div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700">Monto del Préstamo (COP)</label>
            <input
              type="range"
              min="50000000"
              max="1000000000"
              step="1000000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer mt-2 accent-blue-600"
            />
            <div className="mt-1 text-right font-bold text-slate-600">{formatCurrency(loanAmount)}</div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Plazo (Años)</label>
              <select
                value={termYears}
                onChange={(e) => setTermYears(Number(e.target.value))}
                className="mt-1 block w-full rounded-md border-slate-300 py-2 pl-3 pr-10 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm bg-slate-50"
              >
                {[5, 10, 15, 20, 25, 30].map(y => (
                  <option key={y} value={y}>{y} años</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Tasa E.A. (%)</label>
              <input
                type="number"
                step="0.1"
                value={interestRate}
                onChange={(e) => setInterestRate(Number(e.target.value))}
                className="mt-1 block w-full rounded-md border-slate-300 py-2 pl-3 pr-3 text-base focus:border-blue-500 focus:outline-none focus:ring-blue-500 sm:text-sm bg-slate-50 border"
              />
            </div>
          </div>
        </div>

        {/* Results Section */}
        <div className="mt-10 md:mt-0 bg-slate-50 p-6 rounded-xl border border-slate-200">
          <h2 className="text-xl font-semibold text-slate-900 mb-4">Análisis de Crédito</h2>
          
          {result && (
            <div className="space-y-6">
              <div className={`p-4 rounded-lg border-l-4 ${result.riskLevel === 'Bajo' ? 'bg-green-50 border-green-500' : result.riskLevel === 'Medio' ? 'bg-yellow-50 border-yellow-500' : 'bg-red-50 border-red-500'}`}>
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    {result.riskLevel === 'Bajo' ? <CheckCircle2 className="h-5 w-5 text-green-600" /> : 
                     result.riskLevel === 'Medio' ? <AlertCircle className="h-5 w-5 text-yellow-600" /> : 
                     <XCircle className="h-5 w-5 text-red-600" />}
                  </div>
                  <div className="ml-3">
                    <h3 className={`text-sm font-medium ${result.riskLevel === 'Bajo' ? 'text-green-800' : result.riskLevel === 'Medio' ? 'text-yellow-800' : 'text-red-800'}`}>
                      Probabilidad: {result.riskLevel === 'Bajo' ? 'Alta' : result.riskLevel === 'Medio' ? 'Media' : 'Baja'}
                    </h3>
                    <div className="mt-2 text-sm text-slate-700">
                      <p>
                        Tu cuota estimada representa el <strong>{result.debtToIncomeRatio.toFixed(1)}%</strong> de tus ingresos.
                        {result.riskLevel === 'Bajo' ? ' Estás en un rango saludable.' : ' Podrías tener dificultades para la aprobación.'}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-slate-500">Cuota Mensual Estimada</p>
                  <p className="text-xl font-bold text-slate-900">{formatCurrency(result.monthlyPayment)}</p>
                  <p className="text-xs text-slate-400 mt-1">*Seguros no incluidos</p>
                </div>
                <div className="bg-white p-4 rounded-lg shadow-sm">
                  <p className="text-sm text-slate-500">Cupo Máximo Sugerido</p>
                  <p className="text-xl font-bold text-blue-600">{formatCurrency(result.maxLoanAmount)}</p>
                </div>
              </div>

              <div className="h-64 w-full">
                <p className="text-center text-sm font-medium text-slate-500 mb-2">Capital vs Intereses (Total)</p>
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      fill="#8884d8"
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip formatter={(value: number) => formatCurrency(value)} />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="text-xs text-slate-400 mt-4 text-center">
                *Esta es una simulación con fines educativos. Las tasas y condiciones reales dependen de la entidad financiera y tu perfil crediticio.
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Simulator;