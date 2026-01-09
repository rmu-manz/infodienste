
import React, { useRef, useState } from 'react';
import { Database, User, CreditCard, FileCheck, ShieldCheck, Laptop, Download, Mail, Loader2, PenTool } from 'lucide-react';
import { FormData } from '../types';
import { useText } from '../hooks/useText';
import { Button } from '../components/ui';
import { SignaturePad } from '../components/SignaturePad';
// @ts-ignore
import html2canvas from 'html2canvas';
// @ts-ignore
import { jsPDF } from 'jspdf';

interface Props {
  data: FormData;
  update: (fields: Partial<FormData>) => void;
  errors?: Record<string, string>;
}

const SummarySection = ({ title, icon: Icon, children }: { title: string, icon: any, children?: React.ReactNode }) => (
  <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-8 break-inside-avoid print:shadow-none print:border-gray-300">
    <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-3 print:bg-gray-100 print:border-gray-200">
      <div className="bg-white p-1.5 rounded-md shadow-sm border border-gray-100 print:hidden">
          <Icon className="w-5 h-5 text-manz-red" />
      </div>
      <h3 className="font-bold text-gray-900 text-lg print:text-black">{title}</h3>
    </div>
    <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4 print:grid-cols-2">
      {children}
    </div>
  </div>
);

const Row = ({ label, value, fullWidth = false, isFile = false }: { label: string, value: any, fullWidth?: boolean, isFile?: boolean }) => {
  if (!value && value !== 0) return null;
  return (
    <div className={`flex flex-col border-b border-gray-50 pb-2 last:border-0 ${fullWidth ? 'md:col-span-2' : ''} print:border-gray-200`}>
      <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-1 print:text-gray-500">{label}</span>
      <span className={`text-sm font-medium text-gray-900 print:text-black ${isFile ? 'text-green-600 flex items-center gap-2' : ''}`}>
           {isFile && <FileCheck className="w-4 h-4" />}
           {value}
      </span>
    </div>
  );
};

export const Summary: React.FC<Props> = ({ data, update, errors = {} as Record<string, string> }) => {
  const text = useText();
  const t = text.summary;
  const p = text.serviceSelection.products;
  const cl = text.customerData.labels;
  const contentRef = useRef<HTMLDivElement>(null);
  const [isGenerating, setIsGenerating] = useState(false);

  const boolToText = (val: boolean) => val ? 'Ja' : 'Nein';

  const handleDownloadPDF = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (!contentRef.current) return;
    setIsGenerating(true);

    try {
        const element = contentRef.current;
        
        // Use html2canvas to capture the element
        // scale: 2 improves resolution for crisp text
        const canvas = await html2canvas(element, {
            scale: 2,
            useCORS: true,
            logging: false,
            backgroundColor: '#ffffff',
            ignoreElements: (element: Element) => element.hasAttribute('data-html2canvas-ignore')
        });

        const imgData = canvas.toDataURL('image/png');
        
        // Calculate PDF dimensions (A4 reference)
        const pdfWidth = 210; // mm (A4 width)
        const componentWidth = canvas.width;
        const componentHeight = canvas.height;
        
        // Calculate height based on aspect ratio to fit width
        const pdfHeight = (componentHeight * pdfWidth) / componentWidth;

        // Initialize PDF
        const pdf = new jsPDF(pdfHeight > 297 ? 'p' : 'l', 'mm', [pdfWidth, pdfHeight]);

        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`MANZ_Bestellung_${data.titel}_${data.nachname}.pdf`);
    } catch (error) {
        console.error("Error generating PDF", error);
        alert("Fehler beim Erstellen des PDFs.");
    } finally {
        setIsGenerating(false);
    }
  };

  const getKvTitle = () => {
      if (!data.kvSystem) return null;
      if (data.kvSystem === 'variant1') return `${p.kv.title}: Variante 1`;
      if (data.kvSystem === 'variant2') return `${p.kv.title}: Variante 2`;
      if (data.kvSystem === 'variant3') return `${p.kv.title}: Variante 3`;
      return p.kv.title;
  };

  // Helper to get products list
  const selectedProducts = [
    data.fb && p.fb.title,
    data.gb && p.gb.title,
    data.wiereg && p.wiereg.title,
    data.exda && p.exda.title,
    data.zmr && p.zmr.title,
    getKvTitle(),
    data.immonet && p.immonet.title,
    data.ksv && p.ksv.title,
    data.crif && p.crif.title,
    data.compliance && p.compliance.title
  ].filter(Boolean);

  return (
    <div ref={contentRef} className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 bg-white p-4 md:p-0">
      
      {/* Header with Action Button */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8 print:mb-4">
        <div className="bg-manz-red/5 border border-manz-red/10 p-6 rounded-2xl text-center flex-1 w-full print:border-none print:bg-transparent print:p-0 print:text-left">
            <h2 className="text-2xl font-black text-gray-900 mb-2 print:text-3xl">{t.title}</h2>
            <p className="text-gray-600 print:text-gray-500">{t.subtitle}</p>
        </div>
        <div className="print:hidden" data-html2canvas-ignore="true">
             <Button 
                variant="outline" 
                onClick={handleDownloadPDF} 
                type="button"
                disabled={isGenerating}
                className="min-w-[200px]"
             >
                {isGenerating ? (
                    <><Loader2 className="w-4 h-4 animate-spin" /> Wird erstellt...</>
                ) : (
                    <><Download className="w-4 h-4" /> {t.printButton}</>
                )}
             </Button>
        </div>
      </div>

      {/* Wrapper for PDF Content */}
      <div className="bg-white print:p-0">
          
          {/* 1. Produkte & Software */}
          <SummarySection title={text.serviceSelection.productsTitle} icon={Database}>
             <Row label="Gewählte Dienste" value={selectedProducts.length > 0 ? selectedProducts.join(', ') : 'Keine'} fullWidth />
             
             {data.software && (
                 <Row label="Software-Anbindung" value={data.software === 'medix' ? 'medix' : data.softwareOtherName} fullWidth />
             )}
          </SummarySection>

          {/* 2. Dienst-Spezifika */}
          {(data.wiereg || data.gb || data.zmr || data.ksv || data.crif || data.kvSystem) && (
              <SummarySection title="Konfiguration der Dienste" icon={ShieldCheck}>
                  
                  {/* KV System */}
                  {data.kvSystem && (
                      <div className="md:col-span-2 space-y-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100 print:bg-white print:border-gray-200">
                          <h4 className="font-black text-xs uppercase tracking-widest text-manz-red border-b border-gray-200 pb-2 mb-2 print:text-black">KV-System</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                             <Row label="Variante" value={
                                 data.kvSystem === 'variant1' ? 'Variante 1' : 
                                 data.kvSystem === 'variant2' ? 'Variante 2' : 
                                 'Variante 3'
                             } />
                             <Row label="Konditionen" value={
                                 data.kvSystem === 'variant1' ? 'Keine Grundgebühr, 17,90 € / Abfrage' : 
                                 data.kvSystem === 'variant2' ? '14,50 € / Monat, 6,09 € / Abfrage' : 
                                 '199,00 € / Monat (inkl. Abfragen)'
                             } />
                          </div>
                      </div>
                  )}

                  {/* WiEReG */}
                  {data.wiereg && (
                      <div className="md:col-span-2 space-y-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100 print:bg-white print:border-gray-200">
                          <h4 className="font-black text-xs uppercase tracking-widest text-manz-red border-b border-gray-200 pb-2 mb-2 print:text-black">WiEReG Details</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Row label="Vertreter" value={`${data.wieregTitel} ${data.wieregVorname} ${data.wieregNachname}`.trim()} />
                            <Row label="E-Mail" value={data.wieregEmail} />
                            <Row label="Typ" value={data.wieregPersonType === 'natural' ? 'Natürliche Person' : 'Juristische Person'} />
                            {data.wieregPersonType === 'natural' ? (
                                <Row label="Ordnungsnummer" value={data.wieregOrdnungsnummer} />
                            ) : (
                                <>
                                    <Row label="Firma" value={data.wieregFirma} />
                                    <Row label="FN" value={data.wieregFirmenbuchNr} />
                                </>
                            )}
                            <Row label="Identitätsnachweis" value={data.wieregUpload?.name} isFile />
                          </div>
                      </div>
                  )}

                  {/* Grundbuch */}
                  {data.gb && (
                      <div className="md:col-span-2 space-y-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100 print:bg-white print:border-gray-200">
                          <h4 className="font-black text-xs uppercase tracking-widest text-manz-red border-b border-gray-200 pb-2 mb-2 print:text-black">Grundbuch Details</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Row label="Anschriftencodes" value={data.gbAnschriftencodes} />
                            <Row label="Benutzerzugriff" value={data.gbUsersType === 'specific' ? data.gbUsers : 'Alle Benutzer'} />
                            <Row label="Antrag PV-GB" value={data.gbAntragType || 'Kein Antrag'} />
                          </div>
                      </div>
                  )}

                  {/* Uploads & Consents */}
                  {(data.zmr || data.ksv || data.crif) && (
                     <div className="md:col-span-2 space-y-4 bg-gray-50/50 p-4 rounded-xl border border-gray-100 print:bg-white print:border-gray-200">
                          <h4 className="font-black text-xs uppercase tracking-widest text-manz-red border-b border-gray-200 pb-2 mb-2 print:text-black">Nachweise & Zustimmungen</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {data.zmr && <Row label="ZMR Nachweis" value={data.zmrUpload?.name} isFile />}
                            {data.ksv && (
                                <>
                                    <Row label="KSV Zustimmung" value={boolToText(data.ksvConsent)} />
                                    <Row label="KSV Nachweis" value={data.ksvUpload?.name} isFile />
                                </>
                            )}
                            {data.crif && (
                                <>
                                    <Row label="CRIF Zustimmung" value={boolToText(data.crifConsent)} />
                                    <Row label="CRIF Nachweis" value={data.crifUpload?.name} isFile />
                                </>
                            )}
                          </div>
                     </div>
                  )}
              </SummarySection>
          )}

          {/* 3. Kundendaten */}
          <SummarySection title={text.customerData.title} icon={User}>
            <Row label="Kundentyp" value={data.customerType} />
            {['firma', 'andere'].includes(data.customerType) && (
                <>
                    <Row label={cl.firma} value={data.firma} fullWidth />
                    <Row label={cl.uid} value={data.uid} />
                    <Row label={cl.fn} value={data.fn} />
                    <Row label={cl.gewerbe} value="-" />
                </>
            )}
            <Row label="Name" value={`${data.titel} ${data.vorname} ${data.nachname}`.trim()} fullWidth />
            <Row label="Adresse" value={`${data.strasse} ${data.hausnr}${data.stiege ? '/'+data.stiege : ''}${data.tuer ? '/'+data.tuer : ''}`} fullWidth />
            <Row label="Ort" value={`${data.plz} ${data.ort}`} fullWidth />
            {!['firma', 'andere'].includes(data.customerType) && <Row label={cl.gebDatum} value={data.gebDatum} />}
            
            <div className="md:col-span-2 border-t border-gray-100 my-2 print:border-gray-200"></div>
            
            <Row label={cl.email} value={data.email} />
            <Row label={cl.telefon} value={data.telefon} />
            <Row label={cl.fax} value={data.fax} />
            <Row label={cl.website} value={data.website} />
          </SummarySection>

          {/* 4. Administrator */}
          <SummarySection title={text.customerData.admin.title} icon={Laptop}>
              {data.adminSameAsCustomer ? (
                  <Row label="Status" value="Ident mit Kundendaten" fullWidth />
              ) : (
                  <>
                      <Row label="Anrede" value={data.adminGender} />
                      <Row label="Name" value={`${data.adminTitel} ${data.adminVorname} ${data.adminNachname}`.trim()} fullWidth />
                      <Row label="E-Mail" value={data.adminEmail} />
                      <Row label="Telefon" value={data.adminTel} />
                  </>
              )}
          </SummarySection>

          {/* 5. Zahlung & Rechtliches */}
          <SummarySection title="Zahlung & Rechtliches" icon={CreditCard}>
              <div className="md:col-span-2 bg-blue-50/50 p-4 rounded-xl border border-blue-100 mb-2 print:bg-white print:border-gray-200">
                  <h4 className="font-bold text-sm text-blue-900 mb-3 print:text-black">Rechnung</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Row label="Elektronische Rechnung" value={boolToText(data.eRechnung)} />
                      {data.eRechnung && <Row label="Rechnungs-E-Mail" value={data.eRechnungEmail} />}
                  </div>
              </div>

              <div className="md:col-span-2 bg-gray-50/50 p-4 rounded-xl border border-gray-100 print:bg-white print:border-gray-200">
                  <h4 className="font-bold text-sm text-gray-900 mb-3 print:text-black">SEPA-Lastschrift</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                       <Row label="Typ" value={data.sepaType === 'print_online' ? 'Print & Online' : 'Nur Online'} />
                       <Row label="Kontoinhaber" value={data.sepaAccountHolder} />
                       <Row label="IBAN" value={data.sepaIban} fullWidth />
                       <Row label="BIC" value={data.sepaBic} />
                       <Row label="Referenz" value={data.sepaRef} />
                  </div>
              </div>

              <div className="md:col-span-2 border-t border-gray-100 my-2 print:border-gray-200"></div>

              <Row label="Newsletter" value={data.newsletter ? 'Angemeldet' : 'Nicht gewünscht'} fullWidth />
              <Row label="Ort" value={data.location} />
              <Row label="Datum" value={data.date} />
          </SummarySection>

          {/* Unterschrift Section in Summary */}
           <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm mb-8 break-inside-avoid print:shadow-none print:border-gray-300">
              <div className="px-6 py-4 bg-gray-50 border-b border-gray-100 flex items-center gap-3 print:bg-gray-100 print:border-gray-200">
                  <div className="bg-white p-1.5 rounded-md shadow-sm border border-gray-100 print:hidden">
                      <PenTool className="w-5 h-5 text-manz-red" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg print:text-black">{text.paymentLegal.privacy.signatureLabel}</h3>
              </div>
              <div className="p-6">
                <div className="print:hidden">
                     <p className="text-sm text-gray-600 mb-4">
                        Bitte unterschreiben Sie hier digital, wenn Sie das Formular jetzt elektronisch absenden möchten.
                        <br/>
                        <span className="text-xs text-gray-400">Für den PDF-Download ist keine digitale Unterschrift erforderlich (kann manuell unterschrieben werden).</span>
                     </p>
                </div>
                
                <SignaturePad 
                    value={data.signature}
                    onChange={(val) => update({ signature: val })}
                    error={errors.signature}
                />
                
                {errors.signature && (
                    <p className="text-xs text-red-600 mt-2 font-medium">{errors.signature}</p>
                )}

                {/* Visible only in print if empty, acts as manual signature line */}
                {!data.signature && (
                    <div className="hidden print:block pt-8 mt-4 border-b border-black w-2/3">
                        <p className="text-xs text-gray-500 pt-2">Unterschrift</p>
                    </div>
                )}
              </div>
           </div>

          {/* Manual Signature Info - Prominent Box (Only show if no signature provided, or for general info) */}
          <div className="mt-8 border-2 border-dashed border-gray-300 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 bg-gray-50 print:bg-white print:border-gray-800 break-inside-avoid">
              <div className="hidden md:flex p-4 bg-white rounded-full border border-gray-200 shadow-sm print:hidden">
                  <Mail className="w-8 h-8 text-manz-red" />
              </div>
              <div className="text-center md:text-left">
                  <h4 className="font-bold text-gray-900 mb-2 text-lg">{t.manualSignatureBox.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{t.manualSignatureBox.text}</p>
                  <p className="text-xl font-black text-manz-red print:text-black">
                      <a href={`mailto:${t.manualSignatureBox.email}`} className="hover:underline">{t.manualSignatureBox.email}</a>
                  </p>
              </div>
          </div>
      </div>
    </div>
  );
};
