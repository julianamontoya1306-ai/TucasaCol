import React from 'react';

export interface SimulationResult {
  monthlyPayment: number;
  totalInterest: number;
  totalPayment: number;
  debtToIncomeRatio: number;
  isViable: boolean;
  maxLoanAmount: number;
  riskLevel: 'Bajo' | 'Medio' | 'Alto';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isError?: boolean;
}

export enum AppSection {
  HOME = 'HOME',
  GUIDE = 'GUIDE',
  SIMULATOR = 'SIMULATOR',
  ADVISOR = 'ADVISOR'
}

export interface HousingStep {
  title: string;
  description: string;
  icon: React.ComponentType<any>;
}