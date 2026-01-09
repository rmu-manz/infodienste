import React from 'react';
import { Building2, Laptop } from 'lucide-react';
import { FormData } from '../types';
import { Checkbox, Input, Radio, SectionHeader, InfoBox } from '../components/ui';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
}

export const WiEReG: React.FC<Props> = ({ data, update }) => {
  const text = useText();
  const t = text.serviceDetails.wiereg;
  const ts = text.serviceDetails.software;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* WiEReG Section */}
      <section>
        <SectionHeader title={t.title} badge="NEU" icon={Building2} />
        
        <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
            <Checkbox 
              label={text.serviceSelection.products.wiereg.title} 
              checked={data.wiereg} 
              onChange={(e) => update({ wiereg: e.target.checked })} 
            />

            {data.wiereg && (
                <div className="mt-6 space-y-6">
                    <InfoBox type="warning">
                        {t.warning}
                    </InfoBox>

                    <div>
                        <h3 className="font-semibold text-gray-900 mb-3">{t.personSection}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                            <Input label={t.labels.titel} value={data.wieregTitel} onChange={e => update({wieregTitel: e.target.value})} className="md:col-span-1" />
                            <Input label={t.labels.vorname} required value={data.wieregVorname} onChange={e => update({wieregVorname: e.target.value})} className="md:col-span-2" />
                            <Input label={t.labels.nachname} required value={data.wieregNachname} onChange={e => update({wieregNachname: e.target.value})} className="md:col-span-3" />
                            <Input label={t.labels.email} type="email" required value={data.wieregEmail} onChange={e => update({wieregEmail: e.target.value})} className="md:col-span-6" />
                        </div>
                    </div>

                    <div className="border-t border-gray-100 pt-4">
                        <h3 className="font-semibold text-gray-900 mb-3">{t.typeSection}</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {/* Natural Person */}
                            <div className={`p-4 rounded-md border ${data.wieregPersonType === 'natural' ? 'border-manz-red bg-red-50/50' : 'border-gray-200'}`}>
                                <Radio 
                                    name="personType" 
                                    label={t.natural} 
                                    checked={data.wieregPersonType === 'natural'}
                                    onChange={() => update({ wieregPersonType: 'natural' })}
                                    className="font-bold mb-4"
                                />
                                {data.wieregPersonType === 'natural' && (
                                    <div className="space-y-3">
                                        <Input 
                                            label={t.labels.ordnungsnr} 
                                            placeholder="z.B. R123456"
                                            value={data.wieregOrdnungsnummer}
                                            onChange={e => update({wieregOrdnungsnummer: e.target.value})}
                                        />
                                        <p className="text-xs text-manz-red font-medium">{t.proofId}</p>
                                    </div>
                                )}
                            </div>

                            {/* Legal Person */}
                            <div className={`p-4 rounded-md border ${data.wieregPersonType === 'legal' ? 'border-manz-red bg-red-50/50' : 'border-gray-200'}`}>
                                <Radio 
                                    name="personType" 
                                    label={t.legal} 
                                    checked={data.wieregPersonType === 'legal'}
                                    onChange={() => update({ wieregPersonType: 'legal' })}
                                    className="font-bold mb-4"
                                />
                                {data.wieregPersonType === 'legal' && (
                                    <div className="space-y-3">
                                        <Input 
                                            label={t.labels.firma} 
                                            value={data.wieregFirma}
                                            onChange={e => update({wieregFirma: e.target.value})}
                                        />
                                        <Input 
                                            label={t.labels.fn} 
                                            value={data.wieregFirmenbuchNr}
                                            onChange={e => update({wieregFirmenbuchNr: e.target.value})}
                                        />
                                        <p className="text-xs text-manz-red font-medium">{t.proofCompany}</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
      </section>

      {/* Software 3rd Party */}
      <section>
          <SectionHeader title={ts.title} icon={Laptop} />
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200 flex flex-col md:flex-row gap-6">
             <Radio 
                name="software"
                label={ts.medix}
                checked={data.software === 'medix'}
                onChange={() => update({ software: 'medix' })}
             />
             <div className="flex items-center gap-3 flex-1">
                <Radio 
                    name="software"
                    label={ts.other}
                    checked={data.software === 'other'}
                    onChange={() => update({ software: 'other' })}
                />
                <input 
                    type="text" 
                    disabled={data.software !== 'other'}
                    placeholder={ts.placeholder}
                    className="flex-1 border-b border-gray-300 bg-transparent py-1 px-2 text-sm focus:border-manz-red focus:outline-none disabled:text-gray-400"
                    value={data.softwareOtherName}
                    onChange={(e) => update({ softwareOtherName: e.target.value })}
                />
             </div>
          </div>
      </section>
    </div>
  );
};