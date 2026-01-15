
import { FormData } from '../types';

export const validateStep = (step: number, formData: FormData, text: any): Record<string, string> => {
    const newErrors: Record<string, string> = {};
    const requiredMsg = 'Pflichtfeld';
    const uploadMsg = 'Nachweis erforderlich';

    if (step === 1) {
      const hasProduct = 
        formData.fb || formData.gb || formData.wiereg || formData.exda || formData.eae ||
        formData.zmr || formData.kvSystem || formData.immonet || 
        formData.ksv || formData.crif || formData.compliance;
      
      if (!hasProduct) {
        newErrors.products = text.serviceSelection.errorNoProduct;
      }
    }

    if (step === 2) {
      if (formData.wiereg) {
        if (!formData.wieregVorname) newErrors.wieregVorname = requiredMsg;
        if (!formData.wieregNachname) newErrors.wieregNachname = requiredMsg;
        if (!formData.wieregEmail) newErrors.wieregEmail = requiredMsg;
        if (!formData.wieregUpload) newErrors.wieregUpload = uploadMsg;
      }
      
      if (formData.gb && formData.gbAntragType) {
          if (!formData.gbAnschriftencodes) newErrors.gbAnschriftencodes = requiredMsg;
          if (!formData.gbUsers) newErrors.gbUsers = requiredMsg;
      }

      if (formData.zmr && !formData.zmrUpload) newErrors.zmrUpload = uploadMsg;
      if (formData.ksv && !formData.ksvUpload) newErrors.ksvUpload = uploadMsg;
      if (formData.crif && !formData.crifUpload) newErrors.crifUpload = uploadMsg;
      if (formData.compliance && !formData.complianceUpload) newErrors.complianceUpload = uploadMsg;
      
      if (formData.eae) {
        if (!formData.eaeAnschriftencode) newErrors.eaeAnschriftencode = requiredMsg;
        if (!formData.eaeUpload) newErrors.eaeUpload = uploadMsg;
      }

      if (formData.exda) {
        if (!formData.exdaAnschriftencodes) newErrors.exdaAnschriftencodes = requiredMsg;
      }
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
    }

    return newErrors;
};
