// ClinicDesk v2 setup. Pick the specialty, list doctors and services. Field sets per specialty are in specialties.js.
window.CLINIC_CONFIG = {
  demo_site: true,            // public demo: specialty switcher on, demo data auto-loaded
  name: "Demo Clinic (made-up data)",
  phone: "+20 10 0000 0000",
  country_code: "20",
  language: "en",              // "en" or "ar"
  specialty: "dental",         // dental | internal | derma | physio | pediatrics | general
  slot_minutes: 20,
  open: "10:00", close: "20:00",
  days_off: [],                // demo is open every day; real clinics list closed days, 0=Sun ... 5=Fri
  currency: "EGP",
  doctors: [ { id: "d1", name: "Dr. Example One" }, { id: "d2", name: "Dr. Example Two" } ],
  services: [
    { id: "s1", name: "Consultation", price: 300 },
    { id: "s2", name: "Follow-up", price: 150 },
    { id: "s3", name: "Procedure / session", price: 500 }
  ]
};
