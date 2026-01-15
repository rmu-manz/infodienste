
export interface FormData {
  // Services
  fb: boolean;
  gb: boolean;
  gbAnschriftencodes: string;
  gbAntragType: 'notar' | 'rechtsanwalt' | 'dienststelle' | null;
  gbUsersType: 'specific' | null;
  gbUsers: string;
  
  // Additional Databases
  exda: boolean;
  exdaAnschriftencodes: string;
  zmr: boolean;
  zmrUpload?: File | null;
  immonet: boolean;
  kvSystem: 'variant1' | 'variant2' | 'variant3' | null;
  ksv: boolean;
  ksvConsent: boolean;
  ksvUpload?: File | null;
  crif: boolean;
  crifConsent: boolean;
  crifUpload?: File | null;
  compliance: boolean;
  complianceConsent: boolean;
  complianceUpload?: File | null;
  eae: boolean;
  eaeAnschriftencode: string;
  eaeUpload?: File | null;

  // WiEReG
  wiereg: boolean;
  wieregUpload?: File | null;
  wieregPersonType: 'natural' | 'legal';
  wieregTitel: string;
  wieregVorname: string;
  wieregNachname: string;
  wieregEmail: string;
  wieregOrdnungsnummer: string;
  wieregFirma: string;
  wieregFirmenbuchNr: string;
  
  // Software
  software: 'medix' | 'other' | null;
  softwareOtherName: string;

  // Customer Data
  customerType: 'firma' | 'andere' | 'frau' | 'herr' | 'neutral' | 'keine';
  firma: string;
  uid: string;
  fn: string;
  titel: string;
  vorname: string;
  nachname: string;
  strasse: string;
  hausnr: string;
  stiege: string;
  tuer: string;
  plz: string;
  ort: string;
  gebDatum: string;
  email: string;
  website: string;
  telefon: string;
  fax: string;

  // Admin
  adminSameAsCustomer: boolean;
  adminGender: 'frau' | 'herr' | 'neutral' | 'keine';
  adminTitel: string;
  adminVorname: string;
  adminNachname: string;
  adminTel: string;
  adminEmail: string;

  // Payment & Legal
  eRechnung: boolean;
  eRechnungEmail: string;
  sepaType: 'print_online' | 'online_only';
  sepaAccountHolder: string;
  sepaRef: string;
  sepaAddress: string;
  sepaIban: string;
  sepaBic: string;

  // Privacy
  newsletter: boolean;
  location: string;
  date: string;
  signature: string | null;
}

export const initialFormData: FormData = {
  fb: false,
  gb: false,
  gbAnschriftencodes: '',
  gbAntragType: null,
  gbUsersType: null,
  gbUsers: '',
  exda: false,
  exdaAnschriftencodes: '',
  zmr: false,
  zmrUpload: null,
  immonet: false,
  kvSystem: null,
  ksv: false,
  ksvConsent: false,
  ksvUpload: null,
  crif: false,
  crifConsent: false,
  crifUpload: null,
  compliance: false,
  complianceConsent: false,
  complianceUpload: null,
  eae: false,
  eaeAnschriftencode: '',
  eaeUpload: null,
  wiereg: false,
  wieregUpload: null,
  wieregPersonType: 'natural',
  wieregTitel: '',
  wieregVorname: '',
  wieregNachname: '',
  wieregEmail: '',
  wieregOrdnungsnummer: '',
  wieregFirma: '',
  wieregFirmenbuchNr: '',
  software: null,
  softwareOtherName: '',
  customerType: 'firma',
  firma: '',
  uid: '',
  fn: '',
  titel: '',
  vorname: '',
  nachname: '',
  strasse: '',
  hausnr: '',
  stiege: '',
  tuer: '',
  plz: '',
  ort: '',
  gebDatum: '',
  email: '',
  website: '',
  telefon: '',
  fax: '',
  adminSameAsCustomer: true,
  adminGender: 'keine',
  adminTitel: '',
  adminVorname: '',
  adminNachname: '',
  adminTel: '',
  adminEmail: '',
  eRechnung: true,
  eRechnungEmail: '',
  sepaType: 'print_online',
  sepaAccountHolder: '',
  sepaRef: '',
  sepaAddress: '',
  sepaIban: '',
  sepaBic: '',
  newsletter: false,
  location: '',
  date: new Date().toISOString().split('T')[0],
  signature: null
};
