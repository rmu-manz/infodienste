
import React from 'react';
import { User, UserCog } from 'lucide-react';
import { FormData } from '../types';
import { Input, Radio, SectionHeader, Checkbox } from '../components/ui';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
  errors?: Record<string, string>;
}

export const CustomerData: React.FC<Props> = ({ data, update, errors = {} as Record<string, string> }) => {
  const text = useText();
  const t = text.customerData;
  const l = t.labels;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* Customer Data */}
      <section>
        <SectionHeader title={t.title} icon={User} subtitle={t.subtitle} />
        
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            
            {/* Type Selection */}
            <div className="flex flex-wrap gap-4 mb-6">
                {[t.types.firma, t.types.andere, t.types.frau, t.types.herr, t.types.neutral, t.types.keine].map((label) => {
                    // Mapping logic remains to map label back to internal value or we could just use index if we change data model, 
                    // but keeping it compatible with existing data model:
                    let value = 'firma';
                    if (label === t.types.andere) value = 'andere';
                    else if (label === t.types.frau) value = 'frau';
                    else if (label === t.types.herr) value = 'herr';
                    else if (label === t.types.neutral) value = 'neutral';
                    else if (label === t.types.keine) value = 'keine';

                    const isSelected = data.customerType === value;
                    
                    return (
                        <label key={label} className={`flex items-center gap-2 px-3 py-2 rounded border cursor-pointer transition-colors ${isSelected ? 'bg-manz-red/10 border-manz-red text-manz-red' : 'border-gray-200 hover:bg-gray-50'}`}>
                            <input 
                                type="radio" 
                                name="customerType" 
                                className="accent-manz-red"
                                checked={isSelected}
                                onChange={() => update({ customerType: value as any })}
                            />
                            <span className="text-sm font-medium">{label}</span>
                        </label>
                    );
                })}
            </div>

            {/* Fields Grid */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                {/* Organization Fields */}
                {(data.customerType === 'firma' || data.customerType === 'andere') && (
                    <>
                        <Input label={l.firma} required value={data.firma} onChange={e => update({firma: e.target.value})} error={errors.firma} className="md:col-span-12" />
                        <Input label={l.uid} value={data.uid} onChange={e => update({uid: e.target.value})} className="md:col-span-4" />
                        <Input label={l.fn} value={data.fn} onChange={e => update({fn: e.target.value})} className="md:col-span-4" />
                        <Input label={l.gewerbe} className="md:col-span-4" />
                    </>
                )}

                {/* Personal Fields */}
                <Input label={l.titel} value={data.titel} onChange={e => update({titel: e.target.value})} className="md:col-span-2" />
                <Input label={l.vorname} required value={data.vorname} onChange={e => update({vorname: e.target.value})} error={errors.vorname} className="md:col-span-5" />
                <Input label={l.nachname} required value={data.nachname} onChange={e => update({nachname: e.target.value})} error={errors.nachname} className="md:col-span-5" />

                <Input label={l.strasse} required value={data.strasse} onChange={e => update({strasse: e.target.value})} error={errors.strasse} className="md:col-span-6" />
                <Input label={l.hausnr} required value={data.hausnr} onChange={e => update({hausnr: e.target.value})} error={errors.hausnr} className="md:col-span-2" />
                <Input label={l.stiege} value={data.stiege} onChange={e => update({stiege: e.target.value})} className="md:col-span-2" />
                <Input label={l.tuer} value={data.tuer} onChange={e => update({tuer: e.target.value})} className="md:col-span-2" />

                <Input label={l.plz} required value={data.plz} onChange={e => update({plz: e.target.value})} error={errors.plz} className="md:col-span-3" />
                <Input label={l.ort} required value={data.ort} onChange={e => update({ort: e.target.value})} error={errors.ort} className="md:col-span-9" />

                {/* Birthday for private persons */}
                {!['firma', 'andere'].includes(data.customerType) && (
                    <Input label={l.gebDatum} type="date" value={data.gebDatum} onChange={e => update({gebDatum: e.target.value})} className="md:col-span-12" />
                )}

                <Input label={l.email} type="email" required value={data.email} onChange={e => update({email: e.target.value})} error={errors.email} className="md:col-span-6" />
                <Input label={l.website} value={data.website} onChange={e => update({website: e.target.value})} className="md:col-span-6" />
                
                <Input label={l.telefon} value={data.telefon} onChange={e => update({telefon: e.target.value})} subLabel={l.telSub} className="md:col-span-6" />
                <Input label={l.fax} value={data.fax} onChange={e => update({fax: e.target.value})} className="md:col-span-6" />
            </div>
        </div>
      </section>

      {/* Admin Data */}
      <section>
        <SectionHeader title={t.admin.title} icon={UserCog} subtitle={t.admin.subtitle} />
        
        <div className="bg-gray-50 p-6 rounded-lg border border-gray-200">
            <Checkbox 
                label={t.admin.sameAs}
                checked={data.adminSameAsCustomer}
                onChange={e => update({adminSameAsCustomer: e.target.checked})}
                className="font-semibold mb-6"
            />

            {!data.adminSameAsCustomer && (
                <div className="animate-in fade-in">
                    <div className="flex gap-4 mb-4">
                        <Radio name="adminGender" label={t.admin.gender.frau} checked={data.adminGender === 'frau'} onChange={() => update({adminGender: 'frau'})} />
                        <Radio name="adminGender" label={t.admin.gender.herr} checked={data.adminGender === 'herr'} onChange={() => update({adminGender: 'herr'})} />
                        <Radio name="adminGender" label={t.admin.gender.neutral} checked={data.adminGender === 'neutral'} onChange={() => update({adminGender: 'neutral'})} />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <Input label={l.titel} value={data.adminTitel} onChange={e => update({adminTitel: e.target.value})} className="md:col-span-2" />
                        <Input label={l.vorname} value={data.adminVorname} onChange={e => update({adminVorname: e.target.value})} className="md:col-span-5" />
                        <Input label={l.nachname} value={data.adminNachname} onChange={e => update({adminNachname: e.target.value})} className="md:col-span-5" />
                        <Input label={l.telefon} value={data.adminTel} onChange={e => update({adminTel: e.target.value})} className="md:col-span-6" />
                        <Input label={l.email} type="email" value={data.adminEmail} onChange={e => update({adminEmail: e.target.value})} className="md:col-span-6" />
                    </div>
                </div>
            )}
        </div>
      </section>
    </div>
  );
};