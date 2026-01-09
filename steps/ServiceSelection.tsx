import React from 'react';
import { Database, ShieldAlert, Home, FileText, LayoutList, BookOpen, Scale, Search, UserCheck, Building2 } from 'lucide-react';
import { FormData } from '../types';
import { SectionHeader, ServiceCard } from '../components/ui';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
}

export const ServiceSelection: React.FC<Props> = ({ data, update }) => {
  const text = useText();
  const t = text.serviceSelection;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Intro */}
      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 text-sm text-gray-600 flex gap-3">
        <div className="bg-white p-2 rounded-full h-fit border border-gray-100 shadow-sm">
             <LayoutList className="w-5 h-5 text-manz-red" />
        </div>
        <div>
            <p className="mb-1 font-medium text-gray-900">{t.intro.main}</p>
            <p>{t.intro.cost} <span className="font-bold">{t.intro.price}</span> {t.intro.vat}</p>
        </div>
      </div>

      {/* Grid Selection */}
      <section>
        <SectionHeader title={t.productsTitle} icon={Database} />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* MANZ Specific */}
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

      {/* Additional Legal Checks */}
      <section>
        <SectionHeader title={t.bonitaetTitle} icon={ShieldAlert} />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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