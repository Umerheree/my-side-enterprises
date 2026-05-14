

export const company = {
  legalName: "My Side Enterprises LLC",
  shortName: "My Side Enterprises",
  tagline: "Your Side of the Road, Covered.",
  dot: "4541750",
  mc: "1802441",
  phone: "(305) 339-5467",
  phoneRaw: "+13053395467",            // for tel: links
  whatsappRaw: "+13053395467",          // for wa.me links
  whatsappPrefill: "Hi, I'd like to know more about My Side Enterprises dispatch services.",
  email: "ceo@mysideenterprises.com",     // TODO: swap to info@mysideenterprises.com when Hostinger mailbox is live
  address: {
    street: "12600 NW 19th Ave",
    city: "Miami",
    state: "FL",
    zip: "33167",
  },
  hours: "24/7 Dispatch Support",
} as const;

export const nav = [
  { label: "Services",   href: "#services" },
  { label: "Equipment",  href: "#equipment" },
  { label: "Get Quote",  href: "#quote" },
  { label: "Drivers",    href: "#drivers" },
  { label: "Contact",    href: "#contact" },
] as const;


export const features = {
  testimonials: false,  // Hide testimonials section until real ones are collected
} as const;


export const forms = {
  web3FormsAccessKey: import.meta.env.WEB3FORMS_ACCESS_KEY ?? "",
} as const;

/**
 * Services — the three pillars shown on the homepage.
 */
export const services = [
  {
    title: "Freight Dispatch",
    summary: "We negotiate, book, and manage your loads end-to-end so you keep the wheels turning and the deadhead miles down.",
    points: [
      "Direct broker & shipper negotiation",
      "Rate confirmations and BOLs handled for you",
      "Lane planning to minimize empty miles",
      "After-hours and weekend dispatch — 24/7, no rollover",
    ],
    icon: "dispatch",
  },
  {
    title: "Load Booking",
    summary: "Sourcing freight off DAT, Truckstop, and direct shipper relationships — every load vetted, no broker games.",
    points: [
      "Live load board monitoring",
      "Broker credit & payment history checks",
      "Rate-per-mile benchmarking before we book",
      "Same-day reload coordination",
    ],
    icon: "loads",
  },
  {
    title: "Driver Recruitment",
    summary: "Taking on new owner-operators, lease-purchase drivers, and small fleets ready to grow. Bring your truck — we'll keep it loaded.",
    points: [
      "Onboarding paperwork & carrier packet support",
      "Factoring company introductions",
      "Insurance certificate management",
      "Weekly settlements you can plan around",
    ],
    icon: "driver",
  },
] as const;

/**
 * Equipment we dispatch — order matters; this is the grid order on the site.
 */
export const equipment = [
  {
    name: "53 ft Dry Van",
    image: "dry-van",
    blurb: "The workhorse of OTR freight. We keep dry vans loaded coast to coast on consistent, well-paying lanes.",
    specs: ["General freight", "OTR & regional", "Pallets, boxes, drums"],
  },
  {
    name: "Reefer",
    image: "reefer",
    blurb: "Temperature-controlled loads with the rates to match. Produce, frozen, pharma — all covered.",
    specs: ["Temp-controlled", "Produce & frozen", "Premium rates"],
  },
  {
    name: "Flatbed",
    image: "flatbed",
    blurb: "Steel, lumber, machinery, building materials. Strapped, tarped, and tracked from origin to consignee.",
    specs: ["Heavy & oversized", "Lumber, steel, machinery", "Tarps & straps"],
  },
  {
    name: "Box Truck",
    image: "box-truck",
    blurb: "Regional and last-mile freight. Great for non-CDL owner-operators looking for steady runs.",
    specs: ["Non-CDL friendly", "Local & regional", "LTL & expedited"],
  },
  {
    name: "Hotshot",
    image: "hotshot",
    blurb: "Class 3–5 with a gooseneck — fast lanes, partial loads, hot freight that needs to move now.",
    specs: ["Expedited freight", "Partial loads", "Gooseneck trailers"],
  },
] as const;
