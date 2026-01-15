
import React from 'react';
import { ServiceSelection } from './steps/ServiceSelection';
import { ServiceDetails } from './steps/ServiceDetails';
import { CustomerData } from './steps/CustomerData';
import { PaymentLegal } from './steps/PaymentLegal';
import { Summary } from './steps/Summary';
import { Button } from './components/ui/Button';
import { ArrowRight, ArrowLeft, Send, CheckCircle2, ShieldCheck, Save } from 'lucide-react';
import { useText } from './hooks/useText';
import { useOrderForm } from './hooks/useOrderForm';

export default function App() {
  const text = useText();
  const { 
    currentStep, setCurrentStep, formData, updateFormData, 
    errors, isSubmitted, saveStatus, nextStep, prevStep, reset, submit 
  } = useOrderForm();
  
  const t = text.app;
  const tNav = t.steps;

  const STEPS = [
    { id: 1, title: tNav["1"].title, subtitle: tNav["1"].subtitle },
    { id: 2, title: tNav["2"].title, subtitle: tNav["2"].subtitle },
    { id: 3, title: tNav["3"].title, subtitle: tNav["3"].subtitle },
    { id: 4, title: tNav["4"].title, subtitle: tNav["4"].subtitle },
    { id: 5, title: tNav["5"].title, subtitle: tNav["5"].subtitle },
  ];

  const resetForm = () => {
    if (confirm(t.sidebar.confirmReset)) {
      reset();
    }
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-manz-bg flex items-center justify-center p-6 animate-in fade-in zoom-in duration-700">
        <div className="bg-white p-16 rounded-3xl shadow-2xl max-w-xl w-full text-center border border-manz-stroke/30">
          <div className="w-28 h-28 bg-manz-success-light rounded-full flex items-center justify-center mx-auto mb-10 ring-8 ring-manz-success-light/50">
            <CheckCircle2 className="w-14 h-14 text-manz-success" />
          </div>
          <h1 className="text-4xl font-black text-manz-secondary mb-6 tracking-tight uppercase">{t.success.title}</h1>
          <p className="text-manz-text-basic mb-12 text-lg font-medium leading-relaxed">
            {t.success.message} <strong className="text-manz-red">{formData.email}</strong> {t.success.sentTo}
          </p>
          <Button onClick={reset} variant="secondary" className="w-full py-5 rounded-2xl">
            {t.success.button}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col font-sans text-manz-text-basic bg-manz-bg print:bg-white selection:bg-manz-red/10 selection:text-manz-red">
      <header className="bg-white/80 backdrop-blur-xl border-b border-manz-stroke/30 sticky top-0 z-50 h-24 flex items-center print:hidden">
        <div className="max-w-7xl mx-auto w-full px-8 flex items-center justify-between">
          <div className="flex items-center gap-6">
             <div className="flex flex-col">
                <div className="text-manz-red font-[900] text-3xl tracking-tighter leading-none">{t.title}</div>
                <div className="text-[10px] font-black text-manz-text-light uppercase tracking-[0.3em] mt-1 ml-0.5">infoDienste</div>
             </div>
             <div className="h-10 w-px bg-manz-stroke/50 hidden sm:block"></div>
             <div className="hidden sm:flex flex-col">
                <span className="text-[10px] font-black text-manz-text-light uppercase tracking-widest">{t.subTitle}</span>
                <h1 className="text-sm font-extrabold text-manz-secondary">{t.productTitle}</h1>
             </div>
          </div>
          
          <div className="flex items-center gap-8">
              <div className={`hidden md:flex items-center gap-2.5 text-[10px] font-black uppercase tracking-widest transition-all ${saveStatus === 'saved' ? 'text-manz-success' : 'text-manz-text-light'}`}>
                  <Save className={`w-4 h-4 ${saveStatus === 'saving' ? 'animate-pulse' : ''}`} />
                  {saveStatus === 'saving' ? t.saving : saveStatus === 'saved' ? t.saved : t.draft}
              </div>
              <div className="flex items-center gap-3 text-[10px] font-black text-manz-success bg-manz-success-light/50 px-5 py-2.5 rounded-full border border-manz-success/10 shadow-sm uppercase tracking-widest">
                  <ShieldCheck className="w-4 h-4" /> {t.secure}
              </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-6xl mx-auto px-8 py-12 print:p-0 print:m-0 print:w-full print:max-w-none">
        <div className="w-full">
            <div className="mb-14 print:hidden px-4">
                <div className="flex items-center justify-between w-full">
                    {STEPS.map((step, idx) => {
                        const isActive = step.id === currentStep;
                        const isCompleted = step.id < currentStep;
                        return (
                            <React.Fragment key={step.id}>
                                <button 
                                    onClick={() => isCompleted && setCurrentStep(step.id)}
                                    className={`flex items-center gap-3 transition-all flex-shrink-0 group ${isCompleted ? 'cursor-pointer' : 'cursor-default'}`}
                                >
                                    <div className={`w-11 h-11 md:w-12 md:h-12 rounded-2xl flex items-center justify-center text-sm font-black transition-all duration-500 border-2 ${
                                        isActive ? 'bg-manz-red border-manz-red text-white shadow-xl shadow-manz-red/20 scale-105' : 
                                        isCompleted ? 'bg-manz-secondary border-manz-secondary text-white' : 'bg-white border-manz-stroke text-manz-text-light'
                                    }`}>
                                        {isCompleted ? <CheckCircle2 className="w-5 h-5 md:w-6 md:h-6" /> : step.id}
                                    </div>
                                    <div className="hidden sm:block min-w-0">
                                        <div className={`text-[9px] font-black uppercase tracking-widest leading-none mb-1.5 whitespace-nowrap ${isActive ? 'text-manz-red' : 'text-manz-text-light'}`}>{step.subtitle}</div>
                                        <div className={`text-[11px] md:text-xs font-extrabold leading-none whitespace-nowrap ${isActive ? 'text-manz-secondary' : 'text-manz-text-light'}`}>{step.title}</div>
                                    </div>
                                </button>
                                {idx < STEPS.length - 1 && (
                                    <div className={`h-1 flex-1 min-w-[1.5rem] mx-3 md:mx-6 rounded-full transition-all duration-1000 ${isCompleted ? 'bg-manz-secondary' : 'bg-manz-stroke/30'}`}></div>
                                )}
                            </React.Fragment>
                        );
                    })}
                </div>
            </div>

            <form onSubmit={submit} className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-manz-secondary/5 border border-manz-stroke/10 print:p-0 print:shadow-none print:border-none">
                {currentStep === 1 && <ServiceSelection data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 2 && <ServiceDetails data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 3 && <CustomerData data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 4 && <PaymentLegal data={formData} update={updateFormData} errors={errors} />}
                {currentStep === 5 && <Summary data={formData} update={updateFormData} errors={errors} />}
                
                {currentStep === 1 && (
                  <div className="mt-16 pt-8 border-t border-manz-stroke/20 flex justify-center print:hidden">
                    <button 
                        type="button" 
                        onClick={resetForm}
                        className="text-[10px] font-black text-manz-text-light hover:text-manz-red uppercase tracking-widest transition-colors"
                    >
                      {t.sidebar.reset}
                    </button>
                  </div>
                )}
            </form>
        </div>
      </main>

      <footer className="sticky bottom-0 bg-white/80 backdrop-blur-2xl border-t border-manz-stroke/30 py-6 px-8 z-50 print:hidden shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)]">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button 
            variant="outline" 
            onClick={prevStep} 
            disabled={currentStep === 1}
            className={`px-10 rounded-2xl ${currentStep === 1 ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}
          >
            <ArrowLeft className="w-5 h-5" /> {t.footer.back}
          </Button>

          <div className="hidden sm:flex flex-col items-center">
              <span className="text-[10px] font-black uppercase tracking-[0.4em] text-manz-text-light mb-1">
                {t.footer.step} {currentStep} / {STEPS.length}
              </span>
              <div className="w-40 h-1.5 bg-manz-stroke/30 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-manz-secondary transition-all duration-700 ease-out"
                    style={{ width: `${(currentStep / STEPS.length) * 100}%` }}
                  ></div>
              </div>
          </div>

          {currentStep < STEPS.length ? (
            <Button onClick={() => nextStep(STEPS.length)} variant="secondary" className="px-12 py-4 rounded-2xl">
              {t.footer.next} <ArrowRight className="w-5 h-5" />
            </Button>
          ) : (
            <Button onClick={submit} className="px-12 py-4 rounded-2xl bg-manz-red">
              {t.footer.submit} <Send className="w-5 h-5" />
            </Button>
          )}
        </div>
      </footer>
    </div>
  );
}
