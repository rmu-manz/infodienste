
import React from 'react';
import { Settings2, Building2, Home, UserCheck, FileText, ShieldAlert, Laptop, X, Scale } from 'lucide-react';
import { FormData } from '../types';
import { Input } from '../components/ui/Input';
import { Radio } from '../components/ui/Radio';
import { InfoBox } from '../components/ui/InfoBox';
import { Checkbox } from '../components/ui/Checkbox';
import { SectionHeader } from '../components/ui/SectionHeader';
import { UploadField } from '../components/form/UploadField';
import { useText } from '../hooks/useText';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
  errors?: Record<string, string>;
}

export const ServiceDetails: React.FC<Props> = ({ data, update, errors = {} as Record<string, string> }) => {
  const text = useText();
  const t = text.serviceDetails;

  const renderTextWithLinks = (content: string) => {
    // Highlight specific instruction in red
    const instruction = "Für die Bestellung ist die Vorlage eines Identitätsnachweises erforderlich.";
    const partsByInstruction = content.split(instruction);
    
    return partsByInstruction.map((part, i) => {
      const urlRegex = /(https?:\/\/[^\s]+|ksv\.at\/[^\s]+|crif\.at\/[^\s]+|compass\.at\/[^\s]+)/g;
      const subParts = part.split(urlRegex);
      
      const renderedPart = subParts.map((subPart, j) => {
        if (subPart.match(urlRegex)) {
          const href = subPart.startsWith('http') ? subPart : `https://${subPart}`;
          return <a key={`${i}-${j}`} href={href} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline hover:text-manz-red break-all">{subPart}</a>;
        }
        return subPart;
      });

      if (i < partsByInstruction.length - 1) {
        return (
          <React.Fragment key={i}>
            {renderedPart}
            <span className="text-manz-red font-bold italic">{instruction}</span>
          </React.Fragment>
        );
      }
      return renderedPart;
    });
  };

  const VariantCard = ({ 
      title, active, onSelect, monthly, monthlySub, monthlyGross, query, querySub, queryGross
  }: { 
      title: string, active: boolean, onSelect: () => void,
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
                <Settings2 className="w-6 h-6 text-manz-red" />
             </div>
             <div>
                 <p className="text-sm text-blue-900 font-bold">{t.intro.title}</p>
                 <p className="text-xs text-blue-700 mt-1 leading-relaxed">{t.intro.text}</p>
             </div>
        </div>

        <section className="space-y-8">
            {data.wiereg && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-red/10 shadow-sm border-l-4 border-l-manz-red overflow-hidden relative group">
                    <SectionHeader title={t.wiereg.title} icon={Building2} onReset={() => update({ wiereg: false })} />
                    <InfoBox type="warning">{t.wiereg.warning}</InfoBox>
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
                                    <Radio name="personType" label={t.wiereg.natural} checked={data.wieregPersonType === 'natural'} onChange={() => update({ wieregPersonType: 'natural' })} className="mb-4" />
                                    {data.wieregPersonType === 'natural' && (
                                        <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                                            <Input label={t.wiereg.labels.ordnungsnr} placeholder="z.B. R123456" value={data.wieregOrdnungsnummer} onChange={e => update({wieregOrdnungsnummer: e.target.value})} subLabel={t.wiereg.labels.ordnungsnrSub} />
                                        </div>
                                    )}
                                </div>
                                <div className={`p-5 rounded-xl border-2 transition-all ${data.wieregPersonType === 'legal' ? 'border-manz-red bg-red-50/30' : 'border-gray-100 hover:bg-gray-50'}`}>
                                    <Radio name="personType" label={t.wiereg.legal} checked={data.wieregPersonType === 'legal'} onChange={() => update({ wieregPersonType: 'legal' })} className="mb-4" />
                                    {data.wieregPersonType === 'legal' && (
                                        <div className="space-y-3 animate-in slide-in-from-top-2 duration-300">
                                            <Input label={t.wiereg.labels.firma} value={data.wieregFirma} onChange={e => update({wieregFirma: e.target.value})} />
                                            <Input label={t.wiereg.labels.fn} value={data.wieregFirmenbuchNr} onChange={e => update({wieregFirmenbuchNr: e.target.value})} />
                                        </div>
                                    )}
                                </div>
                            </div>
                            <UploadField label={t.zmr.uploadLabel} onFileSelect={(f) => update({ wieregUpload: f })} error={errors.wieregUpload} file={data.wieregUpload} note={t.zmr.uploadNote} description={data.wieregPersonType === 'natural' ? t.wiereg.proofId : t.wiereg.proofCompany} />
                        </div>
                    </div>
                </div>
            )}

            {data.gb && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-gray-700">
                    <SectionHeader title={t.gb.title} icon={Home} />
                    <p className="text-sm text-gray-600 mb-8 leading-relaxed font-medium">{t.gb.text}</p>
                    <div className="bg-gray-100 p-6 rounded-xl mb-8">
                        <Input label={t.gb.anschriftencodes} subLabel={t.gb.anschriftencodesSub} placeholder="Z.B. A12345" value={data.gbAnschriftencodes} onChange={(e) => update({ gbAnschriftencodes: e.target.value })} required={!!data.gbAntragType} error={errors.gbAnschriftencodes} />
                    </div>
                    <div className="border-t border-gray-100 pt-8 relative">
                        <div className="flex justify-between items-start mb-4">
                            <h3 className="text-lg font-black text-gray-900 uppercase tracking-tight">{t.gb.antrag}</h3>
                            <button type="button" onClick={() => update({ gbAntragType: null, gbUsersType: null, gbUsers: '', gbAnschriftencodes: '' })} className="text-[10px] font-bold text-manz-text-light hover:text-manz-red flex items-center gap-1.5 uppercase tracking-widest transition-colors group">
                                <X className="w-3.5 h-3.5 group-hover:rotate-90 transition-transform" /> {text.ui.resetSelection}
                            </button>
                        </div>
                        <p className="text-xs text-manz-text-basic mb-6 italic leading-relaxed">{t.gb.antragSub}</p>
                        <div className="space-y-4 mb-8">
                            <Radio name="gbAntrag" label={t.gb.notar} checked={data.gbAntragType === 'notar'} onChange={() => update({ gbAntragType: 'notar' })} />
                            <Radio name="gbAntrag" label={t.gb.ra} checked={data.gbAntragType === 'rechtsanwalt'} onChange={() => update({ gbAntragType: 'rechtsanwalt' })} />
                            <Radio name="gbAntrag" label={t.gb.dienststelle} checked={data.gbAntragType === 'dienststelle'} onChange={() => update({ gbAntragType: 'dienststelle' })} />
                        </div>
                        {data.gbAntragType && (
                            <div className="animate-in fade-in slide-in-from-top-4 space-y-6">
                                <div className="p-5 bg-blue-50/50 border border-blue-100 rounded-xl text-xs text-blue-800 leading-relaxed font-medium">{t.gb.liability}</div>
                                <div className="space-y-4">
                                    <h4 className="font-bold text-sm text-gray-900">{t.gb.usersSection}</h4>
                                    <div className="bg-gray-100 p-6 rounded-xl">
                                        <Checkbox label={t.gb.specificUsers} checked={data.gbUsersType === 'specific'} onChange={(e) => update({ gbUsersType: e.target.checked ? 'specific' : null })} />
                                        <div className="mt-4">
                                            <Input label={t.gb.specificUsersPlaceholder} placeholder="Max.Mustermann@beispiel.at, ..." value={data.gbUsers} onChange={(e) => update({ gbUsers: e.target.value })} required={!!data.gbAntragType} error={errors.gbUsers} />
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}

            {data.zmr && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-gray-500">
                    <SectionHeader title={t.zmr.title} icon={UserCheck} onReset={() => update({ zmr: false })} />
                    <InfoBox type="warning">{renderTextWithLinks(t.zmr.warning)}</InfoBox>
                    <UploadField label={t.zmr.uploadLabel} onFileSelect={(f) => update({ zmrUpload: f })} error={errors.zmrUpload} file={data.zmrUpload} note={t.zmr.uploadNote} description="Legitimationsnachweis / ZMR-Antrag erforderlich" />
                </div>
            )}

            {data.kvSystem && (
                <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-blue-500">
                    <SectionHeader title={t.kv.title} icon={FileText} subtitle={t.kv.subtitle} onReset={() => update({ kvSystem: null })} />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <VariantCard title={t.kv.v1.name} active={data.kvSystem === 'variant1'} onSelect={() => update({ kvSystem: 'variant1' })} monthly={t.kv.v1.monthly} monthlySub={t.kv.v1.monthlySub} query={t.kv.v1.query} queryGross={t.kv.v1.queryGross} />
                        <VariantCard title={t.kv.v2.name} active={data.kvSystem === 'variant2'} onSelect={() => update({ kvSystem: 'variant2' })} monthly={t.kv.v2.monthly} monthlyGross={t.kv.v2.monthlyGross} query={t.kv.v2.query} queryGross={t.kv.v2.queryGross} />
                        <VariantCard title={t.kv.v3.name} active={data.kvSystem === 'variant3'} onSelect={() => update({ kvSystem: 'variant3' })} monthly={t.kv.v3.monthly} monthlyGross={t.kv.v3.monthlyGross} query={t.kv.v3.query} querySub={t.kv.v3.querySub} />
                    </div>
                </div>
            )}

            {data.exda && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-secondary/10 shadow-sm border-l-4 border-l-manz-secondary overflow-hidden relative group">
                    <SectionHeader title={t.legal.exda} icon={Scale} onReset={() => update({ exda: false })} />
                    <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">{t.legal.exdaLabels.anschriftencodes}</h4>
                        <Input 
                          label={t.legal.exdaLabels.anschriftencodes} 
                          placeholder="Z.B. N12345, R54321" 
                          required 
                          value={data.exdaAnschriftencodes} 
                          onChange={(e) => update({ exdaAnschriftencodes: e.target.value })} 
                          error={errors.exdaAnschriftencodes} 
                          subLabel={t.legal.exdaLabels.anschriftencodesSub}
                        />
                    </div>
                </div>
            )}

            {data.eae && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-secondary/10 shadow-sm border-l-4 border-l-manz-secondary overflow-hidden relative group">
                    <SectionHeader title={t.legal.eae} icon={Scale} onReset={() => update({ eae: false })} />
                    <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">{t.legal.eaeLabels.anschriftencode}</h4>
                        <Input 
                          label={t.legal.eaeLabels.anschriftencode} 
                          placeholder="Z.B. A12345" 
                          required 
                          value={data.eaeAnschriftencode} 
                          onChange={(e) => update({ eaeAnschriftencode: e.target.value })} 
                          error={errors.eaeAnschriftencode} 
                          subLabel={t.legal.eaeLabels.anschriftencodeSub}
                        />
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">Identitätsnachweis</h4>
                        <UploadField label={t.zmr.uploadLabel} onFileSelect={(f) => update({ eaeUpload: f })} error={errors.eaeUpload} file={data.eaeUpload} note={t.zmr.uploadNote} description="Identitätsnachweis erforderlich" />
                    </div>
                </div>
            )}

            {data.ksv && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-secondary/10 shadow-sm border-l-4 border-l-manz-secondary overflow-hidden relative group">
                    <SectionHeader title={t.legal.ksv} icon={ShieldAlert} onReset={() => update({ ksv: false })} />
                    <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="text-xs text-manz-text-basic leading-relaxed mb-6 bg-white p-4 rounded-lg border border-gray-200">
                            {renderTextWithLinks(t.legal.ksvText)}
                        </div>
                        <Checkbox label="Ich verpflichte mich zur Einhaltung der oben genannten Bedingungen." checked={data.ksvConsent} onChange={(e) => update({ ksvConsent: e.target.checked })} />
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">Identitätsnachweis</h4>
                        <UploadField label={t.zmr.uploadLabel} onFileSelect={(f) => update({ ksvUpload: f })} error={errors.ksvUpload} file={data.ksvUpload} note={t.zmr.uploadNote} description="Identitätsnachweis erforderlich" />
                    </div>
                </div>
            )}

            {data.crif && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-secondary/10 shadow-sm border-l-4 border-l-manz-secondary overflow-hidden relative group">
                    <SectionHeader title={t.legal.crif} icon={ShieldAlert} onReset={() => update({ crif: false })} />
                    <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="text-xs text-manz-text-basic leading-relaxed mb-6 bg-white p-4 rounded-lg border border-gray-200">
                            {renderTextWithLinks(t.legal.crifText)}
                        </div>
                        <Checkbox label="Ich verpflichte mich zur Einhaltung der oben genannten Bedingungen." checked={data.crifConsent} onChange={(e) => update({ crifConsent: e.target.checked })} />
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">Identitätsnachweis</h4>
                        <UploadField label={t.zmr.uploadLabel} onFileSelect={(f) => update({ crifUpload: f })} error={errors.crifUpload} file={data.crifUpload} note={t.zmr.uploadNote} description="Identitätsnachweis erforderlich" />
                    </div>
                </div>
            )}

            {data.compliance && (
                <div className="bg-white p-6 rounded-xl border-2 border-manz-secondary/10 shadow-sm border-l-4 border-l-manz-secondary overflow-hidden relative group">
                    <SectionHeader title={t.legal.compliance} icon={ShieldAlert} onReset={() => update({ compliance: false })} />
                    <div className="mt-4 p-5 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="text-xs text-manz-text-basic leading-relaxed mb-6 bg-white p-4 rounded-lg border border-gray-200">
                            {renderTextWithLinks(t.legal.complianceText)}
                        </div>
                        <Checkbox label="Ich verpflichte mich zur Einhaltung der oben genannten Bedingungen." checked={data.complianceConsent} onChange={(e) => update({ complianceConsent: e.target.checked })} />
                    </div>
                    <div className="mt-6 pt-6 border-t border-gray-100">
                        <h4 className="font-black text-gray-400 mb-4 text-[10px] uppercase tracking-[0.2em]">Identitätsnachweis</h4>
                        <UploadField label={t.zmr.uploadLabel} onFileSelect={(f) => update({ complianceUpload: f })} error={errors.complianceUpload} file={data.complianceUpload} note={t.zmr.uploadNote} description="Identitätsnachweis erforderlich" />
                    </div>
                </div>
            )}

            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm border-l-4 border-l-gray-300 overflow-hidden group opacity-80 hover:opacity-100 transition-opacity">
                <SectionHeader title={t.software.title} icon={Laptop} onReset={() => update({ software: null, softwareOtherName: '' })} />
                <div className="bg-gray-50/50 p-6 rounded-xl border border-gray-100 flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex-1">
                        <Radio name="software" label={t.software.medix} checked={data.software === 'medix'} onChange={() => update({ software: 'medix', softwareOtherName: '' })} />
                        <p className="text-xs text-gray-500 ml-6 mt-1">{t.software.medixSub}</p>
                    </div>
                    <div className="flex-1 w-full">
                        <Radio name="software" label={t.software.other} checked={data.software === 'other'} onChange={() => update({ software: 'other' })} />
                        <div className="mt-3 pl-6">
                            <input type="text" disabled={data.software !== 'other'} placeholder={t.software.placeholder} className="w-full border-b-2 border-gray-200 bg-transparent py-1 text-sm font-bold focus:border-manz-red focus:outline-none disabled:text-gray-300 transition-colors" value={data.softwareOtherName} onChange={(e) => update({ softwareOtherName: e.target.value })} />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
  );
};
