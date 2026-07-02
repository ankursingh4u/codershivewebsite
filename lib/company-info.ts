export const companyInfo = {
  name: "CodersHive",
  tagline: "Prosper With CodersHive - Your Centre of International Networks",
  website: "https://codershive.in",
  email: "hello@codershive.in",
  legalEmail: "legal@codershive.in",
  privacyEmail: "privacy@codershive.in",
  billingEmail: "billing@codershive.in",
  phone: "+91 82792 87761",
  phoneHref: "tel:+918279287761",
  gst: "08AATFC5639C1Z8",
  registeredOffice:
    "248 Hathi Khera, Guru Bhog Aata Factory, Khsra Nm 1003, Hari Kripa, Ajmer, Rajasthan, 305001",
  mapUrl: "https://maps.google.com/?q=248%20Hathi%20Khera%20Ajmer%20Rajasthan%20305001",
  instagram: "https://www.instagram.com/codershive/",
};

export const companyDetailRows = [
  ["Business Name", companyInfo.name],
  ["Registered Office", companyInfo.registeredOffice],
  ["GST No", companyInfo.gst],
  ["Email", companyInfo.email],
  ["Phone", companyInfo.phone],
] as const;
