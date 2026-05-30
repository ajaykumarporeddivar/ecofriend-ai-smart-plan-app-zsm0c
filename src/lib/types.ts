import type React from 'react';

export type DemoUser = {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: string;
  status: 'active' | 'inactive';
  lastLogin: string;
};

export type Plant = {
  id: string;
  name: string;
  type: string; // e.g., "Indoor", "Outdoor", "Vegetable", "Flower"
  species: string;
  imageUrl: string;
  lastWatered: string;
  healthStatus: 'healthy' | 'stressed' | 'diseased';
  location: 'balcony' | 'indoor' | 'terrace' | 'garden' | 'farm';
  growthStage: 'seedling' | 'vegetative' | 'flowering' | 'fruiting' | 'mature';
  ownerId: string;
};

export type PlantDisease = {
  id: string;
  name: string;
  symptoms: string[];
  causes: string;
  organicTreatments: string[];
  chemicalTreatments: string[];
  prevention: string[];
};

export type PlantDiagnosis = {
  id: string;
  plantId: string;
  timestamp: string;
  detectedDiseaseId: string | null; // null if healthy
  confidenceScore: number;
  imageUrl: string;
  severity: 'mild' | 'moderate' | 'severe' | 'healthy';
  notes?: string;
};

export type PlantRecommendation = {
  id: string;
  plantId: string;
  reason: string;
  climateMatch: number; // 0-100%
  difficulty: 'easy' | 'medium' | 'hard';
  waterRequirements: 'low' | 'moderate' | 'high';
  sunlight: 'low' | 'medium' | 'high';
  spaceType: 'balcony' | 'terrace' | 'indoor' | 'outdoor' | 'garden' | 'farm';
};

export type PlantActivity = {
  id: string;
  plantId: string;
  type: 'watering' | 'fertilizing' | 'pruning' | 'diagnosis' | 'planting';
  timestamp: string;
  notes?: string;
};

export type RecentActivityItem = {
  id: string;
  description: string;
  timestamp: string;
  type: 'plant_care' | 'diagnosis' | 'recommendation' | 'update';
};

export type StatsData = {
  totalPlants: number;
  healthyPlants: number;
  diseasedPlants: number;
  recommendationsGiven: number;
  diagnosesRun: number;
};

export type ChartData = {
  labels: string[];
  datasets: {
    label: string;
    data: number[];
    borderColor: string;
    backgroundColor: string;
  }[];
};

export type NavItem = {
  icon: React.ReactNode;
  label: string;
  href: string;
};

// UI Component Types (for src/components/ui.tsx)
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface CardHeaderProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface CardTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}
export interface CardContentProps extends React.HTMLAttributes<HTMLDivElement> {}
export interface CardFooterProps extends React.HTMLAttributes<HTMLDivElement> {}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'outline' | 'ghost' | 'destructive' | 'secondary' | 'success' | 'warning' | 'error';
  size?: 'default' | 'sm' | 'lg' | 'icon';
  asChild?: boolean;
}

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  type?: string;
}

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'secondary' | 'outline' | 'destructive' | 'success' | 'warning' | 'error';
}

export interface StatCardProps {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  className?: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  children: React.ReactNode;
}

export interface SelectItemProps extends React.OptionHTMLAttributes<HTMLOptionElement> {
  value: string;
  children: React.ReactNode;
}

export interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
}

export interface SwitchProps extends React.InputHTMLAttributes<HTMLInputElement> {
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  label?: string;
}