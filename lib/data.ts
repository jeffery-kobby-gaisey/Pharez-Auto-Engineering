import {
  Gauge,
  Wrench,
  CircleDot,
  Disc3,
  Droplets,
  ClipboardCheck,
  Zap,
  BatteryCharging,
  Snowflake,
  Cog,
  Settings,
  Truck,
  SprayCan,
  ShieldCheck,
  BadgeDollarSign,
  Clock,
  ThumbsUp,
  type LucideIcon,
} from "lucide-react";

export interface Service {
  slug: string;
  title: string;
  icon: LucideIcon;
  short: string;
  description: string;
  benefits: string[];
}

export const SERVICES: Service[] = [
  {
    slug: "engine-diagnostics",
    title: "Engine Diagnostics",
    icon: Gauge,
    short: "Computerised fault detection for accurate, fast repairs.",
    description:
      "We use modern computerised scanners to read fault codes and pinpoint engine problems precisely. No guesswork — just accurate diagnostics that save you time and money.",
    benefits: [
      "Accurate fault detection",
      "Saves on unnecessary repairs",
      "Detailed health report",
    ],
  },
  {
    slug: "engine-repairs",
    title: "Engine Repairs",
    icon: Wrench,
    short: "Full engine rebuilds, overhauls and performance repairs.",
    description:
      "From minor fixes to complete overhauls, our experienced engineers restore your engine to peak performance using quality parts and proven techniques.",
    benefits: [
      "Restored power & efficiency",
      "Quality replacement parts",
      "Extended engine life",
    ],
  },
  {
    slug: "suspension-repairs",
    title: "Suspension Repairs",
    icon: CircleDot,
    short: "Smooth, stable rides over Ghana's toughest roads.",
    description:
      "Shocks, struts, bushings and alignment — we repair and replace worn suspension components so your vehicle handles safely and comfortably.",
    benefits: [
      "Smoother, safer ride",
      "Reduced tyre wear",
      "Better handling & control",
    ],
  },
  {
    slug: "brake-system-repairs",
    title: "Brake System Repairs",
    icon: Disc3,
    short: "Reliable stopping power you can depend on.",
    description:
      "Pads, discs, calipers, brake fluid and ABS servicing. We make sure your braking system responds when it matters most.",
    benefits: [
      "Maximum stopping safety",
      "Quiet, judder-free braking",
      "Thorough safety inspection",
    ],
  },
  {
    slug: "oil-changes",
    title: "Oil Changes",
    icon: Droplets,
    short: "Quick, clean oil and filter service.",
    description:
      "Keep your engine healthy with regular oil and filter changes using the correct grade of oil for your vehicle. Fast service, fair price.",
    benefits: [
      "Protects engine components",
      "Better fuel economy",
      "Quick turnaround",
    ],
  },
  {
    slug: "vehicle-maintenance",
    title: "Vehicle Maintenance",
    icon: ClipboardCheck,
    short: "Scheduled servicing to keep you on the road.",
    description:
      "Comprehensive routine maintenance and multi-point inspections that catch small issues before they become expensive problems.",
    benefits: [
      "Fewer breakdowns",
      "Higher resale value",
      "Peace of mind",
    ],
  },
  {
    slug: "electrical-repairs",
    title: "Electrical Repairs",
    icon: Zap,
    short: "Wiring, lights, sensors and electrical faults solved.",
    description:
      "Auto electrical faults can be frustrating. Our specialists diagnose and repair wiring, lighting, alternators, starters and sensor issues.",
    benefits: [
      "Reliable starting",
      "Fixed warning lights",
      "Expert fault tracing",
    ],
  },
  {
    slug: "battery-replacement",
    title: "Battery Replacement",
    icon: BatteryCharging,
    short: "Testing and fitting of quality batteries.",
    description:
      "We test your charging system and supply and fit dependable batteries so you never get stranded with a dead start again.",
    benefits: [
      "Strong, reliable starts",
      "Free battery health check",
      "Quality batteries fitted",
    ],
  },
  {
    slug: "air-conditioning-service",
    title: "Air Conditioning Service",
    icon: Snowflake,
    short: "Stay cool with full A/C servicing and re-gas.",
    description:
      "A/C regassing, leak detection and compressor repairs to keep your cabin cool and comfortable in the Accra heat.",
    benefits: [
      "Cold, fresh air",
      "Leak detection & repair",
      "Comfortable drives",
    ],
  },
  {
    slug: "transmission-repairs",
    title: "Transmission Repairs",
    icon: Cog,
    short: "Manual and automatic gearbox repairs.",
    description:
      "Slipping gears, rough shifts or fluid leaks — we service and repair both manual and automatic transmissions for smooth power delivery.",
    benefits: [
      "Smooth gear changes",
      "Prevents costly failure",
      "Fluid service included",
    ],
  },
  {
    slug: "general-mechanical-repairs",
    title: "General Mechanical Repairs",
    icon: Settings,
    short: "All-round mechanical fixes under one roof.",
    description:
      "Whatever the mechanical issue, our all-rounded team handles it with the skill and care your vehicle deserves.",
    benefits: [
      "One-stop workshop",
      "Skilled all-round team",
      "Honest assessments",
    ],
  },
  {
    slug: "fleet-maintenance",
    title: "Fleet Maintenance",
    icon: Truck,
    short: "Keep your business vehicles running and earning.",
    description:
      "Tailored maintenance programmes for businesses and fleet owners to minimise downtime and keep your vehicles productive.",
    benefits: [
      "Minimised downtime",
      "Priority scheduling",
      "Cost-effective contracts",
    ],
  },
  {
    slug: "car-wrapping",
    title: "Car Wrapping",
    icon: SprayCan,
    short: "Premium vinyl wraps to transform and protect your vehicle.",
    description:
      "Give your vehicle a fresh new look with professional vinyl wrapping. From full colour changes and matte finishes to custom branding for business vehicles, we apply quality wraps that turn heads and protect your original paint.",
    benefits: [
      "Bold, head-turning new look",
      "Protects original paintwork",
      "Custom branding & designs available",
    ],
  },
];

export interface WhyChoose {
  icon: LucideIcon;
  title: string;
  text: string;
}

export const WHY_CHOOSE: WhyChoose[] = [
  {
    icon: ShieldCheck,
    title: "Trusted & Reliable",
    text: "A perfect 5.0 rating from customers who keep coming back. Your vehicle is in safe hands.",
  },
  {
    icon: BadgeDollarSign,
    title: "Affordable Pricing",
    text: "Fair, transparent prices with no hidden surprises. Quality service that respects your budget.",
  },
  {
    icon: ThumbsUp,
    title: "Professional Team",
    text: "Skilled, friendly engineers who treat every vehicle and customer with genuine care.",
  },
  {
    icon: Clock,
    title: "Open Every Day",
    text: "We're open daily until 8 PM — convenient service that fits around your busy schedule.",
  },
];

export interface Testimonial {
  name: string;
  text: string;
  initial: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Queen Deley",
    text: "Customer service 👌 Quality of service 💯 Very affordable and reliable. Am keeping you guys forever.",
    initial: "Q",
  },
  {
    name: "Jazmin Asumadu",
    text: "Really great services 💯",
    initial: "J",
  },
  {
    name: "Emmanuel Asumadu",
    text: "Excellent customer service.",
    initial: "E",
  },
  {
    name: "Bless Akortse",
    text: "Top notch, all rounded car mechanical service.",
    initial: "B",
  },
  {
    name: "Jessica Abban",
    text: "Their customer service is top notch and the price is very affordable.",
    initial: "J",
  },
  {
    name: "Felicia Sampana",
    text: "The environment is top tier. Workers are very professional and full of smiles.",
    initial: "F",
  },
];

export const CORE_VALUES = [
  {
    title: "Reliability",
    text: "We do what we say. Your vehicle is ready when promised, repaired right the first time.",
  },
  {
    title: "Integrity",
    text: "Honest advice and transparent pricing. We only recommend the work you actually need.",
  },
  {
    title: "Professionalism",
    text: "Skilled engineers, clean workmanship and a respectful, welcoming workshop.",
  },
  {
    title: "Customer Satisfaction",
    text: "Your happiness drives us. We're not done until you drive away with complete confidence.",
  },
];

export interface Faq {
  q: string;
  a: string;
}

export const FAQS: Faq[] = [
  {
    q: "Where are you located?",
    a: "We're at Ofankor Spot-M, Accra, Ghana — easy to find and accessible from the main road. Tap 'Get Directions' to navigate straight to us.",
  },
  {
    q: "What are your opening hours?",
    a: "We're open every single day and close at 8 PM, so you can drop your vehicle off whenever it suits you.",
  },
  {
    q: "Do I need to book an appointment?",
    a: "Walk-ins are welcome, but booking ahead by phone, WhatsApp or our online form means we can prepare and serve you faster.",
  },
  {
    q: "How much will my repair cost?",
    a: "We're known for affordable, transparent pricing. After a quick diagnostic we give you a clear quote before any work begins — no surprises.",
  },
  {
    q: "Do you offer emergency or roadside assistance?",
    a: "Yes. If you've broken down nearby, call us on +233 24 635 9543 and we'll do our best to help you get back on the road quickly.",
  },
  {
    q: "Do you service business fleets?",
    a: "Absolutely. We offer tailored fleet maintenance programmes to keep your business vehicles running with minimal downtime.",
  },
];
