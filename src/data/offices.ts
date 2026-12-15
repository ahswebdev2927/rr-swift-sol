export interface OfficeLocation {
  id: "india" | "usa";
  badge: string;
  title: string;
  shortLabel: string;
  address: string;
  phoneDisplay: string;
  phoneHref: string;
  email: string;
  mapUrl: string;
  mapEmbedUrl: string;
}

export const OFFICES: OfficeLocation[] = [
  {
    id: "india",
    badge: "INDIA CENTER",
    title: "India Office (Hyderabad)",
    shortLabel: "India",
    address: "Hyderabad, Telangana, India",
    phoneDisplay: "+91 9000.964.005",
    phoneHref: "tel:+919000964005",
    email: "info@rrswiftsol.com",
    mapUrl: "https://maps.app.goo.gl/67HFjgkRkqsEMbLH8",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3808.098958690008!2d78.39687951107958!3d17.358970583454475!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb97e8ba9404d7%3A0x8ef4d516051e4823!2sRR%20Swift%20Solutions!5e0!3m2!1sen!2sin!4v1797059394841!5m2!1sen!2sin",
  },
  {
    id: "usa",
    badge: "AMERICAS CENTER",
    title: "USA Office (Maryland)",
    shortLabel: "USA",
    address: "321 Ballenger Center Dr, Frederick, MD 21703, United States",
    phoneDisplay: "+1 (240) 549-6191",
    phoneHref: "tel:+12405496191",
    email: "info@rrswiftsol.com",
    mapUrl: "https://maps.app.goo.gl/6j1bQjRDQpjbHCdE9",
    mapEmbedUrl:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3083.2530311129112!2d-77.4350786881878!3d39.39578117150316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c9dbc949a53093%3A0x5754cd57dc66907e!2sBallenger%20Center%20Dr%2C%20Maryland%2021703%2C%20USA!5e0!3m2!1sen!2sin!4v1797059497893!5m2!1sen!2sin",
  },
];
