export const STUDIO = {
  name: "SN Design Studio",
  googleName: "SN Interior Studio",
  tagline: "Residential & Turnkey Interiors",
  since: 2018,
  phoneDisplay: "+91 89804 62685",
  phoneHref: "tel:+918980462685",
  whatsappNumber: "918980462685",
  email: "sninteriorstudio196@gmail.com",
  emailHref: "mailto:sninteriorstudio196@gmail.com",
  addressLines: ["719, Isquare Corporate Park", "Science City Road, Sola", "Ahmedabad, Gujarat 380060"],
  addressOneLine: "719, Isquare Corporate Park, Science City Road, Sola, Ahmedabad, Gujarat 380060",
  instagramUrl: "https://www.instagram.com/sn_interior_studio",
  instagramHandle: "@sn_interior_studio",
  linkedinUrl: "https://www.linkedin.com/in/sn-interior-studio-b80289432",
  rating: 4.8,
  reviewCount: "38+",
  mapsUrl: "https://www.google.com/maps/place/?q=place_id:ChIJZSoOkqyDXjkRJ8yNXkShmG4",
  directionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=SN+Interior+Studio&destination_place_id=ChIJZSoOkqyDXjkRJ8yNXkShmG4",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=SN%20Interior%20Studio%2C%20Isquare%20Corporate%20Park%2C%20Science%20City%20Rd%2C%20Sola%2C%20Ahmedabad&z=16&output=embed",
  hours: [
    { day: "Monday", time: "10:00 AM – 6:30 PM" },
    { day: "Tuesday", time: "10:30 AM – 6:30 PM" },
    { day: "Wed – Fri", time: "10:00 AM – 6:30 PM" },
    { day: "Saturday", time: "10:30 AM – 5:00 PM" },
    { day: "Sunday", time: "By appointment" },
  ],
  serviceAreas: [
    "Science City",
    "Sola",
    "Bopal",
    "South Bopal",
    "Sindhu Bhavan Road",
    "Thaltej",
    "Prahlad Nagar",
    "Shela",
    "Gota",
    "Vaishno Devi",
    "Gandhinagar",
  ],
} as const;

export function whatsappLink(message: string): string {
  return `https://wa.me/${STUDIO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const NAV_LINKS = [
  { id: "portfolio", label: "Portfolio" },
  { id: "services", label: "Services" },
  { id: "estimator", label: "Cost Estimator" },
  { id: "process", label: "Process" },
  { id: "studio", label: "About" },
  { id: "contact", label: "Contact" },
] as const;
