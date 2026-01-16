
import React, { useState, useEffect } from 'react';
import { initialFormData, FormData } from '../types';
import { validateStep as performValidation } from '../validation/validateForm';
import { useText } from './useText';

const STORAGE_KEY = 'manz_order_draft';

export const useOrderForm = () => {
  const text = useText();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialFormData;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    if (isSubmitted) return;
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 800);
    return () => clearTimeout(timer);
  }, [formData, isSubmitted]);

  const updateFormData = (fields: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
    if (Object.keys(errors).length > 0) {
      const newErrors = { ...errors };
      Object.keys(fields).forEach(key => delete newErrors[key]);
      setErrors(newErrors);
    }
  };

  const validate = (step: number) => {
    const newErrors = performValidation(step, formData, text);
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = (stepsCount: number) => {
    if (validate(currentStep)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep(prev => Math.min(prev + 1, stepsCount));
    }
  };

  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const reset = () => {
    setFormData({
      ...initialFormData,
      date: new Date().toISOString().split('T')[0]
    });
    setCurrentStep(1);
    setErrors({});
    setIsSubmitted(false);
    localStorage.removeItem(STORAGE_KEY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Fixed React namespace error by adding React import at the top
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate(currentStep)) {
      if (!formData.signature) {
        setErrors({ signature: 'Bitte unterschreiben Sie das Formular für die elektronische Übermittlung.' });
        const signatureElement = document.querySelector('canvas');
        if (signatureElement) signatureElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }
      setIsSubmitted(true);
      localStorage.removeItem(STORAGE_KEY);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return {
    currentStep,
    setCurrentStep,
    formData,
    updateFormData,
    errors,
    isSubmitted,
    saveStatus,
    nextStep,
    prevStep,
    reset,
    submit,
  };
};
