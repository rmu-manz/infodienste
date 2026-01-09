
import React from 'react';
import { Settings2, Building2, Home, Scale, UserCheck, FileText, ShieldAlert, Laptop, Trash2 } from 'lucide-react';
import { FormData } from '../types';
import { Input, Radio, InfoBox, Checkbox, SectionHeader, Button } from '../components/ui';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
  errors?: Record<string, string>;
}

export const ServiceDetails: React.FC<Props> = ({ data, update, errors = {} as Record<string, string> }) => {
  const text = useText();
  const t = text.serviceDetails;
  
  const needsServiceConfig = 
    data.gb || 
    data.exda || 
    data.zmr || 
    data.kvSystem || 
    data.ksv || 
    data.crif || 
    data.compliance ||
    data.wiereg;

  const UploadField = ({ label, onChange, error, file }: { label: string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void, error?: string, file?: File | null }) => (
      <div className={`mt-4 p-5 rounded-xl border border-dashed transition-all ${error ? 'bg-red-50 border-red-300' : 'bg-gray-50 border-gray-100'}`}>
          <div className="flex justify-between items-center mb-3">
              <label className={`block text-xs font-black uppercase tracking-widest ${error ? 'text-red-600' : 'text-gray-500'}`}>
                  {label}
              </label>
              {error && <span className="text-[10px] font-bold text-red-600 bg-red-100 px-2 py-0.5 rounded">{error}</span>}
          </div>
          <input 
              type="file" 
              accept=".pdf,.jpg,.jpeg,.png"
              className="block w-full text-sm text-gray-500 file:mr-4 file:py-2.5 file:px-5 file:rounded-md file:border-0 file:text-xs file:font-bold file:bg-gray-800 file:text-white hover:file:bg-manz-red cursor-pointer transition-all"
              onChange={onChange}
          />
          {file && <p className="text-xs text-green-600 mt-2 font-bold flex items-center gap-1">Datei ausgewählt: {file.name}</p>}
          <p className="text-[10px] text-gray-400 mt-3 italic font-medium">{t.zmr.uploadNote}</p>
      </div>
  );

  // Helper to render text with clickable links
  const renderTextWithLinks = (text: string) => {
    const urlRegex = /(https?:\/\/[^\s]+|manz\.at\/[^\s]+)/g;
    const parts = text.split(urlRegex);
    return parts.map((part, i) => {
      if (part.match(urlRegex)) {
        const href = part.startsWith('http') ? part : `https://${part}`;
        return <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-manz-red break-all">{part}</a>;
      }
      return part;
    });
  };

  const VariantCard = ({ 
      title, 
      active, 
      onSelect, 
      monthly, monthlySub, monthlyGross,
      query, querySub, queryGross
  }: { 
      title: string, 
      active: boolean, 
      onSelect: () => void,
      monthly: string, monthlySub?: string, monthlyGross?: string,
      query: string, querySub?: string, queryGross?: string
  }) => (
      <button 
          type="button"
          onClick={onSelect}
          className={`relative p-5 rounded-xl border-2 text-left transition-all duration-200 flex flex-col h-full ${
              active 
              ? 'border-manz-red bg-red-50/20 shadow-md ring-1 ring-manz-red/20' 
              : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
          }`}
      >
          {active && <div className="absolute top-0 right-0 p-1.5 bg-manz-red text-white rounded-bl-lg rounded-tr-lg"><Settings2 className="w-3 h-3" /></div>}
          
          <h4 className={`font-black text-lg mb-4 ${active ? 'text-manz-red' : 'text-gray-900'}`}>{title}</h4>
          
          <div className="flex-1 space-y-4">
              <div>
                   <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">{t.kv.monthly}</span>
                   <p className="text-sm font-bold text-gray-900">{monthly} <span className="text-[10px] font-normal text-gray-500">{t.kv.excl}</span></p>
                   {monthlyGross && <p className="text-xs text-gray-500">{monthlyGross} {t.kv.incl}</p>}
                   {monthlySub && <p className="text-[10px] text-gray-400 italic mt-0.5">{monthlySub}</p>}
              </div>
              
              <div className="pt-3 border-t border-gray-100">
                   <span className="text-[10px] uppercase font-bold text-gray-400 tracking-wider block mb-1">{t.kv.query}</span>
                   <p className="text-sm font-bold text-gray-900">{query} <span className="text-[10px] font-normal text-gray-500">{t.kv.excl}</span></p>
                   {queryGross && <p className="text-xs text-gray-500">{queryGross} {t.kv.incl}</p>}
                   {querySub && <p className="text-[10px] text-gray-400 italic mt-0.5">{querySub}</p>}
              </div>
          </div>
      </button>
  );

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
        
        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-100 p-5 rounded-xl flex gap-4 shadow-sm">
             <div className="bg-white p-2 rounded-full h-fit shadow-sm border border-blue-100">
                <Settings2 className="w-6 h-6 text-blue-600" />
             </div>
             <div>
                 <p className="text-sm text-blue-900 font-bold">{t.intro.title}</p>
                 <p className="text-xs text-blue-700 mt-1 leading-relaxed">
                    {t.intro.text}
                 </p>
             </div>
        </div>

        <section className="space-y-8">
            {/* WiEReG Details */}
            {data.wiereg && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-red/10 shadow-sm border-l-4 border-l-manz-red overflow-hidden relative group">
                    <SectionHeader 
                        title={t.wiereg.title} 
                        icon={Building2} 
                        onReset={() => update({ wiereg: false })} 
                    />

                    <InfoBox type="warning">
                        {t.wiereg.warning}
                    </InfoBox>

                    <div className="mt-6">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">{t.wiereg.personSection}</h4>
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4 mb-6">
                            <Input label={t.wiereg.labels.titel} value={data.wieregTitel} onChange={e => update({wieregTitel: e.target.value})} className="md:col-span-1" />
                            <Input label={t.wiereg.labels.vorname} required value={data.wieregVorname} onChange={e => update({wieregVorname: e.target.value})} error={errors.wieregVorname} className="md:col-span-2" />
                            <Input label={t.wiereg.labels.nachname} required value={data.wieregNachname} onChange={e => update({wieregNachname: e.target.value})} error={errors.wieregNachname} className="md:col-span-3" />
                            <Input label={t.wiereg.labels.email} type="email" required value={data.wieregEmail} onChange={e => update({wieregEmail: e.target.value})} error={errors.wieregEmail} className="md:col-span-6" />
                        </div>

                        <div className="border-t border-gray-100 pt-6">
                            <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">{t.wiereg.typeSection}</h4>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className={`p-5 rounded-xl border-2 transition-all ${data.wieregPersonType === 'natural' ? 'border-manz-red bg-red-50/30' : 'border-gray-100 hover:bg-gray-50'}`}>
                                    <Radio 
                                        name="personType" 
                                        label={t.wiereg.natural} 
                                        checked={data.wieregPersonType === 'natural'}
                                        onChange={() => update({ wieregPersonType: 'natural' })}
                                        className="mb-4"
                                    />
                                    {data.wieregPersonType === 'natural' && (
                                        <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                                            <Input 
                                                label={t.wiereg.labels.ordnungsnr} 
                                                placeholder="z.B. R123456"
                                                value={data.wieregOrdnungsnummer}
                                                onChange={e => update({wieregOrdnungsnummer: e.target.value})}
                                                subLabel={t.wiereg.labels.ordnungsnrSub}
                                            />
                                            <p className="text-[10px] text-manz-red font-bold uppercase tracking-wider">{t.wiereg.proofId}</p>
                                        </div>
                                    )}
                                </div>

                                <div className={`p-5 rounded-xl border-2 transition-all ${data.wieregPersonType === 'legal' ? 'border-manz-red bg-red-50/30' : 'border-gray-100 hover:bg-gray-50'}`}>
                                    <Radio 
                                        name="personType" 
                                        label={t.wiereg.legal} 
                                        checked={data.wieregPersonType === 'legal'}
                                        onChange={() => update({ wieregPersonType: 'legal' })}
                                        className="mb-4"
                                    />
                                    {data.wieregPersonType === 'legal' && (
                                        <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                                            <Input 
                                                label={t.wiereg.labels.firma} 
                                                value={data.wieregFirma}
                                                onChange={e => update({wieregFirma: e.target.value})}
                                            />
                                            <Input 
                                                label={t.wiereg.labels.fn} 
                                                value={data.wieregFirmenbuchNr}
                                                onChange={e => update({wieregFirmenbuchNr: e.target.value})}
                                            />
                                            <p className="text-[10px] text-manz-red font-bold uppercase tracking-wider">{t.wiereg.proofCompany}</p>
                                        </div>
                                    )}
                                </div>
                            </div>
                            
                            <UploadField 
                                label={t.zmr.uploadLabel} 
                                onChange={(e) => update({ wieregUpload: e.target.files ? e.target.files[0] : null })}
                                error={errors.wieregUpload}
                                file={data.wieregUpload}
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Grundbuch Details */}
            {data.gb && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-gray-700">
                    <SectionHeader 
                        title={t.gb.title} 
                        icon={Home} 
                        onReset={() => update({ gb: false })} 
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div>
                            <Input 
                                label={t.gb.anschriftencodes} 
                                placeholder="z.B. A123456"
                                value={data.gbAnschriftencodes}
                                onChange={(e) => update({ gbAnschriftencodes: e.target.value })}
                            />
                            
                            <div className="mt-6 p-4 bg-gray-50 rounded-lg border border-gray-100">
                                <div className="flex justify-between items-center mb-3">
                                    <p className="text-sm font-bold text-gray-900">{t.gb.permissions}</p>
                                    {data.gbUsersType && (
                                        <button onClick={() => update({gbUsersType: null, gbUsers: ''})} className="text-[10px] text-manz-red font-bold hover:underline uppercase">{t.gb.reset}</button>
                                    )}
                                </div>
                                <div className="space-y-2">
                                    <Radio 
                                        name="gbUsers"
                                        label={t.gb.allUsers}
                                        checked={data.gbUsersType === null}
                                        onChange={() => update({ gbUsersType: null })}
                                    />
                                    <Radio 
                                        name="gbUsers"
                                        label={t.gb.specificUsers}
                                        checked={data.gbUsersType === 'specific'}
                                        onChange={() => update({ gbUsersType: 'specific' })}
                                    />
                                </div>
                                {data.gbUsersType === 'specific' && (
                                    <div className="mt-3 pl-6 animate-in fade-in">
                                        <Input 
                                        label={t.gb.specificUsersPlaceholder}
                                        value={data.gbUsers}
                                        onChange={(e) => update({ gbUsers: e.target.value })}
                                        />
                                    </div>
                                )}
                            </div>
                        </div>
                        
                        <div className="bg-gray-50 p-5 rounded-xl border border-gray-100 relative">
                            <div className="flex justify-between items-center mb-4">
                                <p className="text-sm font-black text-gray-900 uppercase tracking-wider">{t.gb.antrag}</p>
                                {data.gbAntragType && (
                                    <button 
                                        type="button" 
                                        onClick={() => update({ gbAntragType: null })}
                                        className="text-[10px] text-manz-red font-bold flex items-center gap-1 hover:underline uppercase"
                                    >
                                        <Trash2 className="w-3 h-3" /> {text.ui.resetSelection}
                                    </button>
                                )}
                            </div>
                            <p className="text-xs text-gray-500 mb-4 italic leading-relaxed">
                                {t.gb.antragSub}
                            </p>
                            <div className="space-y-4">
                                <Radio 
                                    name="gbAntrag" 
                                    label={t.gb.notar}
                                    checked={data.gbAntragType === 'notar'}
                                    onChange={() => update({ gbAntragType: 'notar' })}
                                />
                                <Radio 
                                    name="gbAntrag" 
                                    label={t.gb.ra}
                                    checked={data.gbAntragType === 'rechtsanwalt'}
                                    onChange={() => update({ gbAntragType: 'rechtsanwalt' })}
                                />
                                <Radio 
                                    name="gbAntrag" 
                                    label={t.gb.dienststelle}
                                    checked={data.gbAntragType === 'dienststelle'}
                                    onChange={() => update({ gbAntragType: 'dienststelle' })}
                                />
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Software Section */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-indigo-500 overflow-hidden group">
                <SectionHeader 
                    title={t.software.title} 
                    icon={Laptop} 
                    onReset={() => update({ software: null, softwareOtherName: '' })} 
                />
                <div className="bg-gray-50 p-6 rounded-xl border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-1">
                        <Radio 
                            name="software"
                            label={t.software.medix}
                            checked={data.software === 'medix'}
                            onChange={() => update({ software: 'medix', softwareOtherName: '' })}
                        />
                        <p className="text-xs text-gray-500 ml-6 mt-1">{t.software.medixSub}</p>
                    </div>
                    <div className="flex-1 w-full">
                        <Radio 
                            name="software"
                            label={t.software.other}
                            checked={data.software === 'other'}
                            onChange={() => update({ software: 'other' })}
                        />
                        <div className="mt-3 pl-6">
                            <input 
                                type="text" 
                                disabled={data.software !== 'other'}
                                placeholder={t.software.placeholder}
                                className="w-full border-b-2 border-gray-200 bg-transparent py-1 text-sm font-bold focus:border-manz-red focus:outline-none disabled:text-gray-300 transition-colors"
                                value={data.softwareOtherName}
                                onChange={(e) => update({ softwareOtherName: e.target.value })}
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* ZMR Details */}
            {data.zmr && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-gray-500">
                    <SectionHeader title={t.zmr.title} icon={UserCheck} onReset={() => update({ zmr: false })} />
                    <InfoBox type="warning">
                        {renderTextWithLinks(t.zmr.warning)}
                    </InfoBox>
                    <UploadField 
                        label={t.zmr.uploadLabel} 
                        onChange={(e) => update({ zmrUpload: e.target.files ? e.target.files[0] : null })}
                        error={errors.zmrUpload}
                        file={data.zmrUpload}
                    />
                </div>
            )}

            {/* KV System Details */}
            {data.kvSystem && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-blue-500">
                    <SectionHeader 
                        title={t.kv.title} 
                        icon={FileText} 
                        subtitle={t.kv.subtitle}
                        onReset={() => update({ kvSystem: null })} 
                    />
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <VariantCard 
                            title={t.kv.v1.name}
                            active={data.kvSystem === 'variant1'}
                            onSelect={() => update({ kvSystem: 'variant1' })}
                            monthly={t.kv.v1.monthly}
                            monthlySub={t.kv.v1.monthlySub}
                            query={t.kv.v1.query}
                            queryGross={t.kv.v1.queryGross}
                        />
                        <VariantCard 
                            title={t.kv.v2.name}
                            active={data.kvSystem === 'variant2'}
                            onSelect={() => update({ kvSystem: 'variant2' })}
                            monthly={t.kv.v2.monthly}
                            monthlyGross={t.kv.v2.monthlyGross}
                            query={t.kv.v2.query}
                            queryGross={t.kv.v2.queryGross}
                        />
                         <VariantCard 
                            title={t.kv.v3.name}
                            active={data.kvSystem === 'variant3'}
                            onSelect={() => update({ kvSystem: 'variant3' })}
                            monthly={t.kv.v3.monthly}
                            monthlyGross={t.kv.v3.monthlyGross}
                            query={t.kv.v3.query}
                            querySub={t.kv.v3.querySub}
                        />
                    </div>
                </div>
            )}

            {/* Compliance & Bonität */}
            {(data.ksv || data.crif || data.compliance) && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-amber-500">
                     <SectionHeader title={t.legal.title} icon={ShieldAlert} />
                    <div className="space-y-6">
                        {data.ksv && (
                            <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-100">
                                <p className="font-black text-[10px] text-amber-600 mb-2 uppercase tracking-[0.2em]">{t.legal.ksv}</p>
                                <Checkbox 
                                    label={t.legal.ksvText}
                                    checked={data.ksvConsent}
                                    onChange={(e) => update({ ksvConsent: e.target.checked })}
                                />
                                <div className="mt-3">
                                    <UploadField 
                                        label={t.zmr.uploadLabel} 
                                        onChange={(e) => update({ ksvUpload: e.target.files ? e.target.files[0] : null })}
                                        error={errors.ksvUpload}
                                        file={data.ksvUpload}
                                    />
                                </div>
                            </div>
                        )}
                        {data.crif && (
                            <div className="p-4 rounded-lg bg-amber-50/50 border border-amber-100">
                                <p className="font-black text-[10px] text-amber-600 mb-2 uppercase tracking-[0.2em]">{t.legal.crif}</p>
                                <Checkbox 
                                    label={t.legal.crifText}
                                    checked={data.crifConsent}
                                    onChange={(e) => update({ crifConsent: e.target.checked })}
                                />
                                <div className="mt-3">
                                    <UploadField 
                                        label={t.zmr.uploadLabel} 
                                        onChange={(e) => update({ crifUpload: e.target.files ? e.target.files[0] : null })}
                                        error={errors.crifUpload}
                                        file={data.crifUpload}
                                    />
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

        </section>
    </div>
  );
};
