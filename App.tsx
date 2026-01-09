import React, { useState, useEffect } from 'react';
import { initialFormData, FormData } from './types';
import { ServiceSelection } from './steps/ServiceSelection';
import { ServiceDetails } from './steps/ServiceDetails';
import { CustomerData } from './steps/CustomerData';
import { PaymentLegal } from './steps/PaymentLegal';
import { Summary } from './steps/Summary';
import { Button } from './components/ui';
import { ArrowRight, ArrowLeft, Send, CheckCircle2, ShieldCheck, Save } from 'lucide-react';
import { useText } from './hooks/useText';

const STORAGE_KEY = 'manz_order_draft';

export default function App() {
  const text = useText();
  const t = text.app;
  const tNav = t.steps;

  const STEPS = [
    { id: 1, title: tNav["1"].title, subtitle: tNav["1"].subtitle },
    { id: 2, title: tNav["2"].title, subtitle: tNav["2"].subtitle },
    { id: 3, title: tNav["3"].title, subtitle: tNav["3"].subtitle },
    { id: 4, title: tNav["4"].title, subtitle: tNav["4"].subtitle },
    { id: 5, title: tNav["5"].title, subtitle: tNav["5"].subtitle },
  ];

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialFormData;
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  // Persistence logic
  useEffect(() => {
    setSaveStatus('saving');
    const timer = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(formData));
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus('idle'), 2000);
    }, 800);
    return () => clearTimeout(timer);
  }, [formData]);

  const updateFormData = (fields: Partial<FormData>) => {
    setFormData(prev => ({ ...prev, ...fields }));
    // Clear errors for fields that are being updated
    if (Object.keys(errors).length > 0) {
      const newErrors = { ...errors };
      Object.keys(fields).forEach(key => delete newErrors[key]);
      setErrors(newErrors);
    }
  };

  const resetForm = () => {
    // Reset to initial state
    setFormData({
        ...initialFormData,
        date: new Date().toISOString().split('T')[0] // Ensure fresh date
    });
    setCurrentStep(1);
    setErrors({});
    setIsSubmitted(false);
    localStorage.removeItem(STORAGE_KEY);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validateStep = (step: number) => {
    const newErrors: Record<string, string> = {};
    const requiredMsg = 'Dieses Feld ist erforderlich';
    const uploadMsg = 'Nachweis erforderlich (PDF, JPG, PNG)';

    if (step === 2) {
      if (formData.wiereg) {
        if (!formData.wieregVorname) newErrors.wieregVorname = requiredMsg;
        if (!formData.wieregNachname) newErrors.wieregNachname = requiredMsg;
        if (!formData.wieregEmail) newErrors.wieregEmail = requiredMsg;
        if (!formData.wieregUpload) newErrors.wieregUpload = uploadMsg;
      }
      if (formData.zmr && !formData.zmrUpload) newErrors.zmrUpload = uploadMsg;
      if (formData.ksv && !formData.ksvUpload) newErrors.ksvUpload = uploadMsg;
      if (formData.crif && !formData.crifUpload) newErrors.crifUpload = uploadMsg;
    }

    if (step === 3) {
      if (['firma', 'andere'].includes(formData.customerType)) {
          if (!formData.firma) newErrors.firma = requiredMsg;
      }
      if (!formData.vorname) newErrors.vorname = requiredMsg;
      if (!formData.nachname) newErrors.nachname = requiredMsg;
      if (!formData.strasse) newErrors.strasse = requiredMsg;
      if (!formData.hausnr) newErrors.hausnr = requiredMsg;
      if (!formData.plz) newErrors.plz = requiredMsg;
      if (!formData.ort) newErrors.ort = requiredMsg;
      if (!formData.email) newErrors.email = requiredMsg;
    }

    if (step === 4) {
      if (formData.eRechnung && !formData.eRechnungEmail) newErrors.eRechnungEmail = requiredMsg;
      if (!formData.sepaAccountHolder) newErrors.sepaAccountHolder = requiredMsg;
      if (!formData.sepaIban) newErrors.sepaIban = requiredMsg;
      if (!formData.sepaBic) newErrors.sepaBic = requiredMsg;
      if (!formData.location) newErrors.location = requiredMsg;
      if (!formData.date) newErrors.date = requiredMsg;
      
      // Signature check removed from here. 
      // It is now validated in handleSubmit (Step 5)
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const nextStep = () => {
    if (validateStep(currentStep)) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setCurrentStep(prev => Math.min(prev + 1, STEPS.length));
    }
  };

  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentStep(prev => Math.max(prev - 1, 1));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateStep(currentStep)) {
      // Final Validation including Signature
      if (!formData.signature) {
        setErrors({ signature: 'Bitte unterschreiben Sie das Formular für die elektronische Übermittlung.' });
        // Scroll to signature pad if needed, or just let error show
        const signatureElement = document.querySelector('canvas');
        if (signatureElement) signatureElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      localStorage.removeItem(STORAGE_KEY);
      setIsSubmitted(true);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4 animate-in fade-in zoom-in duration-500">
        <div className="bg-white p-12 rounded-2xl shadow-2xl max-w-lg w-full text-center border border-gray-100">
          <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-8 ring-8 ring-green-50/50">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tight">{t.success.title}</h1>
          <p className="text-gray-600 mb-10 leading-relaxed">
            {t.success.message} <strong>{formData.email}</strong> {t.success.sentTo}
          </p>
          <Button onClick={resetForm} variant="secondary" className="w-full">
            {t.success.button}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-gray-900 bg-[#f9fafb] print:bg-white">
      {/* Top Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm backdrop-blur-md bg-white/90 print:hidden">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-4">
             <div className="text-manz-red font-black text-3xl tracking-tighter">{t.title}</div>
             <div className="h-8 w-px bg-gray-200"></div>
             <div className="flex flex-col">
                <span className="text-xs font-black text-gray-400 uppercase tracking-widest">{t.subTitle}</span>
                <span className="text-sm font-bold text-gray-800">{t.productTitle}</span>
             </div>
          </div>
          
          <div className="flex items-center gap-6">
              <div className="hidden md:flex items-center gap-2 text-[10px] font-bold text-green-600 bg-green-50 px-3 py-1.5 rounded-full border border-green-100">
                  <ShieldCheck className="w-3.5 h-3.5" /> {t.secure}
              </div>
              <div className={`text-[10px] font-bold transition-all flex items-center gap-1.5 ${saveStatus === 'saved' ? 'text-green-500' : 'text-gray-300'}`}>
                  <Save className={`w-3 h-3 ${saveStatus === 'saving' ? 'animate-pulse' : ''}`} />
                  {saveStatus === 'saving' ? t.saving : saveStatus === 'saved' ? t.saved : t.draft}
              </div>
          </div>
        </div>
      </header>

      {/* Responsive Multi-Step Progress */}
      <nav className="bg-white border-b border-gray-200 py-6 overflow-x-auto no-scrollbar print:hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex items-center justify-between min-w-[600px] md:min-w-0">
             {STEPS.map((step, idx) => {
               const isActive = step.id === currentStep;
               const isCompleted = step.id < currentStep;
               
               return (
                 <React.Fragment key={step.id}>
                    <button 
                        onClick={() => step.id < currentStep && setCurrentStep(step.id)}
                        disabled={step.id >= currentStep}
                        className={`group relative flex flex-col items-center flex-1 transition-all ${step.id < currentStep ? 'cursor-pointer' : 'cursor-default'}`}
                    >
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-black transition-all duration-500 z-10 ${
                            isActive ? 'bg-manz-red text-white shadow-[0_8px_20px_-4px_rgba(210,35,42,0.4)] scale-110' : 
                            isCompleted ? 'bg-gray-900 text-white' : 'bg-gray-50 text-gray-300 border-2 border-gray-200'
                        }`}>
                            {isCompleted ? <CheckCircle2 className="w-5 h-5" /> : step.id}
                        </div>
                        <div className="mt-3 text-center">
                            <span className={`block text-[10px] font-black uppercase tracking-widest ${isActive ? 'text-manz-red' : 'text-gray-400'}`}>
                                {step.subtitle}
                            </span>
                            <span className={`block text-xs font-bold whitespace-nowrap ${isActive ? 'text-gray-900' : 'text-gray-400'}`}>
                                {step.title}
                            </span>
                        </div>
                    </button>
                    {idx < STEPS.length - 1 && (
                        <div className={`h-0.5 flex-1 mx-2 rounded-full transition-colors duration-1000 ${isCompleted ? 'bg-gray-900' : 'bg-gray-200'}`}></div>
                    )}
                 </React.Fragment>
               );
             })}
          </div>
        </div>
      </nav>

      {/* Layout Content Grid */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-12 flex flex-col lg:flex-row gap-12 print:p-0 print:m-0 print:w-full print:max-w-none print:block">
        <div className="flex-1 w-full">
            <form onSubmit={handleSubmit} className="mb-12 print:mb-0">
                {currentStep === 1 && <ServiceSelection data={formData} update={updateFormData} />}
                {currentStep === 2 && <ServiceDetails data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 3 && <CustomerData data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 4 && <PaymentLegal data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 5 && <Summary data={formData} update={updateFormData} errors={errors} />}
            </form>
        </div>

        {/* Desktop Sticky Sidebar Summary */}
        <aside className="hidden lg:block w-80 shrink-0 print:hidden">
            <div className="sticky top-28 bg-white rounded-2xl border border-gray-200 p-6 shadow-sm">
                <h3 className="text-xs font-black text-gray-400 uppercase tracking-widest mb-4">{t.sidebar.title}</h3>
                <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                        <span className="text-gray-500">{t.sidebar.products}</span>
                        <span className="font-bold text-manz-red">
                            {[
                                formData.fb, 
                                formData.gb, 
                                formData.wiereg, 
                                formData.exda, 
                                formData.zmr, 
                                formData.kvSystem, 
                                formData.immonet, 
                                formData.ksv, 
                                formData.crif, 
                                formData.compliance
                            ].filter(Boolean).length} {t.sidebar.selected}
                        </span>
                    </div>
                    {formData.software && (
                        <div className="text-xs p-2 bg-gray-50 rounded border border-gray-100">
                            <span className="text-gray-400 block mb-1">{t.sidebar.software}</span>
                            <span className="font-bold text-gray-700">{formData.software === 'medix' ? 'medix' : formData.softwareOtherName || t.sidebar.other}</span>
                        </div>
                    )}
                    <div className="pt-4 border-t border-gray-100">
                        <div className="text-[10px] text-gray-400 font-medium mb-4 leading-tight">
                            {t.sidebar.feeNote}
                        </div>
                        <Button variant="ghost" className="w-full text-xs" onClick={() => { if(confirm(t.sidebar.confirmReset)) { resetForm(); }}}>
                             {t.sidebar.reset}
                        </Button>
                    </div>
                </div>
            </div>
        </aside>
      </main>

      {/* Dynamic Footer Navigation */}
      <footer className="sticky bottom-0 bg-white/80 backdrop-blur-xl border-t border-gray-200 p-5 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)] z-40 print:hidden">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={currentStep === 1}
            className={`transition-all ${currentStep === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <ArrowLeft className="w-4 h-4" /> {t.footer.back}
          </Button>

          <div className="hidden sm:flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-manz-red animate-pulse"></span>
              <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                {t.footer.step} {currentStep} {t.footer.of} {STEPS.length}: {STEPS[currentStep-1].title}
              </span>
          </div>

          {currentStep < STEPS.length ? (
            <Button onClick={nextStep} className="px-10">
              {t.footer.next} <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="bg-green-600 hover:bg-green-700 px-10 shadow-green-200 shadow-xl">
              {t.footer.submit} <Send className="w-4 h-4" />
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}