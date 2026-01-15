
import React from 'react';
import { Database, ShieldAlert, Home, FileText, BookOpen, Scale, Search, UserCheck, Building2 } from 'lucide-react';
import { FormData } from '../types';
import { SectionHeader } from '../components/ui/SectionHeader';
import { ServiceCard } from '../components/ui/ServiceCard';
import { InfoBox } from '../components/ui/InfoBox';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
  errors?: Record<string, string>;
}

export const ServiceSelection: React.FC<Props> = ({ data, update, errors }) => {
  const text = useText();
  const t = text.serviceSelection;

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-bottom-6 duration-700">
      {errors?.products && (
          <div className="animate-in fade-in slide-in-from-top-4">
              <InfoBox type="error">
                  {errors.products}
              </InfoBox>
          </div>
      )}

      <section>
        <SectionHeader title={t.productsTitle} icon={Database} subtitle="Wählen Sie eine oder mehrere Datenbanken." />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <ServiceCard 
                title={t.products.fb.title}
                description={t.products.fb.desc}
                icon={BookOpen}
                checked={data.fb}
                onChange={(c) => update({ fb: c })}
            />
            
            <ServiceCard 
                title={t.products.gb.title}
                description={t.products.gb.desc}
                icon={Home}
                checked={data.gb}
                onChange={(c) => update({ gb: c })}
            />

            <ServiceCard 
                title={t.products.wiereg.title}
                description={t.products.wiereg.desc}
                icon={Building2}
                checked={data.wiereg}
                onChange={(c) => update({ wiereg: c })}
                badge={t.products.wiereg.badge}
            />

            <ServiceCard 
                title={t.products.exda.title}
                description={t.products.exda.desc}
                icon={Scale}
                checked={data.exda}
                onChange={(c) => update({ exda: c })}
            />

            <ServiceCard 
                title={t.products.eae.title}
                description={t.products.eae.desc}
                icon={Scale}
                checked={data.eae}
                onChange={(c) => update({ eae: c })}
            />

            <ServiceCard 
                title={t.products.zmr.title}
                description={t.products.zmr.desc}
                icon={UserCheck}
                checked={data.zmr}
                onChange={(c) => update({ zmr: c })}
            />
            
            <ServiceCard 
                title={t.products.kv.title}
                description={t.products.kv.desc}
                icon={FileText}
                checked={!!data.kvSystem}
                onChange={(c) => update({ kvSystem: c ? 'variant1' : null })}
            />

            <ServiceCard 
                title={t.products.immonet.title}
                description={t.products.immonet.desc}
                icon={Home}
                checked={data.immonet}
                onChange={(c) => update({ immonet: c })}
            />
        </div>
      </section>

      <section className="bg-manz-bg p-8 rounded-[2.5rem] border border-manz-stroke/30">
        <SectionHeader title={t.bonitaetTitle} icon={ShieldAlert} />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
             <ServiceCard 
                title={t.products.ksv.title}
                description={t.products.ksv.desc}
                icon={Search}
                checked={data.ksv}
                onChange={(c) => update({ ksv: c })}
            />
            <ServiceCard 
                title={t.products.crif.title}
                description={t.products.crif.desc}
                icon={Search}
                checked={data.crif}
                onChange={(c) => update({ crif: c })}
            />
            <ServiceCard 
                title={t.products.compliance.title}
                description={t.products.compliance.desc}
                icon={ShieldAlert}
                checked={data.compliance}
                onChange={(c) => update({ compliance: c })}
                badge={t.products.compliance.badge}
            />
        </div>
      </section>
    </div>
  );
};
