import React from 'react';
import { CreditCard, Mail, Lock } from 'lucide-react';
import { FormData } from '../types';
import { Input, Radio, SectionHeader, Checkbox } from '../components/ui';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
  errors?: Record<string, string>;
}

export const PaymentLegal: React.FC<Props> = ({ data, update, errors = {} as Record<string, string> }) => {
  const text = useText();
  const t = text.paymentLegal;

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      
      {/* E-Rechnung */}
      <section>
        <SectionHeader title={t.erechnung.title} icon={Mail} />
        <div className="bg-white p-6 rounded-lg border border-gray-200">
            <p className="mb-4 font-medium text-gray-900">{t.erechnung.text}</p>
            <div className="flex gap-6 mb-4">
                <Radio name="erechnung" label={t.erechnung.yes} checked={data.eRechnung} onChange={() => update({eRechnung: true})} />
                <Radio name="erechnung" label={t.erechnung.no} checked={!data.eRechnung} onChange={() => update({eRechnung: false})} />
            </div>
            {data.eRechnung && (
                <Input 
                    label={t.erechnung.email}
                    placeholder="rechnung@firma.at"
                    subLabel={t.erechnung.emailSub}
                    value={data.eRechnungEmail}
                    onChange={e => update({eRechnungEmail: e.target.value})}
                    required
                    error={errors.eRechnungEmail}
                />
            )}
        </div>
      </section>

      {/* SEPA */}
      <section>
        <SectionHeader title={t.sepa.title} icon={CreditCard} />
        <div className="bg-white p-6 rounded-lg border border-gray-200">
            <h3 className="font-bold text-gray-900 mb-2">{t.sepa.auth}</h3>
            
            <div className="flex flex-col md:flex-row gap-6 mb-6">
                <Radio 
                    name="sepaType" 
                    label={t.sepa.printOnline}
                    checked={data.sepaType === 'print_online'} 
                    onChange={() => update({sepaType: 'print_online'})} 
                />
                 <Radio 
                    name="sepaType" 
                    label={t.sepa.onlineOnly}
                    checked={data.sepaType === 'online_only'} 
                    onChange={() => update({sepaType: 'online_only'})} 
                />
            </div>

            <div className="bg-gray-50 p-4 rounded text-sm text-gray-600 mb-6 text-justify leading-relaxed border border-gray-200">
                {t.sepa.legalText}
                <br /><br />
                <span className="italic">{t.sepa.creditorId}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Input label={t.sepa.holder} required value={data.sepaAccountHolder} onChange={e => update({sepaAccountHolder: e.target.value})} error={errors.sepaAccountHolder} />
                <Input label={t.sepa.ref} placeholder={t.sepa.refPlace} value={data.sepaRef} onChange={e => update({sepaRef: e.target.value})} />
                <Input label={t.sepa.iban} required value={data.sepaIban} onChange={e => update({sepaIban: e.target.value})} error={errors.sepaIban} className="md:col-span-2" />
                <Input label={t.sepa.bic} required value={data.sepaBic} onChange={e => update({sepaBic: e.target.value})} error={errors.sepaBic} />
            </div>
        </div>
      </section>

      {/* Privacy */}
      <section>
        <SectionHeader title={t.privacy.title} icon={Lock} />
        <div className="bg-white p-6 rounded-lg border border-gray-200 space-y-6">
            
            {/* Legal Texts */}
            <div className="space-y-3 text-sm text-gray-600 border-b border-gray-100 pb-6">
                <p>{t.privacy.agb}</p>
                <p>{t.privacy.wertsicherung}</p>
                <p>{t.privacy.datenschutz}</p>
            </div>

            {/* Newsletter */}
            <Checkbox 
                label={t.privacy.newsletter}
                checked={data.newsletter}
                onChange={e => update({newsletter: e.target.checked})}
            />

            {/* Location & Date */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                 <Input label={t.privacy.ort} required value={data.location} onChange={e => update({location: e.target.value})} error={errors.location} />
                 <Input label={t.privacy.datum} required type="date" value={data.date} onChange={e => update({date: e.target.value})} error={errors.date} />
            </div>
        </div>
      </section>
    </div>
  );
};