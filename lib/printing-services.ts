import type { LucideIcon } from "lucide-react";
import {
  CreditCard,
  Shirt,
  Coffee,
  HardHat,
  Image as ImageIcon,
  Flag,
  Newspaper,
  ReceiptText,
  ScrollText,
  Stamp,
} from "lucide-react";

export type PrintingService = {
  id: string;
  name: string;
  description: string;
  tagline: string;
  icon: LucideIcon;
  image: string;
};

export const printingServices: PrintingService[] = [
  {
    id: "business-cards",
    image: "/images/business-card.webp",
    name: "Business Cards",
    tagline: "Premium cards that impress",
    description: "Sharp, professional cards on premium stock that leave a lasting impression.",
    icon: CreditCard,
  },
  {
    id: "t-shirts",
    image: "/images/shirt.jpeg",
    name: "T-Shirts",
    tagline: "Branded tees for teams & events",
    description: "Branded t-shirts for teams, events, campaigns, and merchandise.",
    icon: Shirt,
  },
  {
    id: "cups-mugs",
    image: "/images/mug.avif",
    name: "Cups & Mugs",
    tagline: "Custom mugs for gifts & promos",
    description: "Custom-printed cups and mugs for gifts, offices, and promotions.",
    icon: Coffee,
  },
  {
    id: "caps",
    image: "/images/cap.webp",
    name: "Caps",
    tagline: "Branded caps for staff & events",
    description: "Printed and branded caps for staff uniforms, events, and giveaways.",
    icon: HardHat,
  },
  {
    id: "posters",
    image: "/images/poster.webp",
    name: "Posters",
    tagline: "Vibrant prints for ads & events",
    description: "Vibrant, high-resolution posters for advertising and events.",
    icon: ImageIcon,
  },
  {
    id: "banners",
    image: "/images/flag-banner.webp",
    name: "Banners",
    tagline: "Indoor & outdoor large format",
    description: "Large-format indoor and outdoor banners that get your message seen.",
    icon: Flag,
  },
  {
    id: "flyers",
    image: "/images/flyer.avif",
    name: "Flyers",
    tagline: "Promote products & events",
    description: "Eye-catching flyers to promote your business, products, and events.",
    icon: Newspaper,
  },
  {
    id: "receipt-books",
    image: "/images/receipt-book.webp",
    name: "Receipt Books",
    tagline: "Numbered, carbonless books",
    description: "Numbered, carbonless receipt and invoice books printed with your details.",
    icon: ReceiptText,
  },
  {
    id: "letterheads",
    image: "/images/letterhead.jpg",
    name: "Letterheads",
    tagline: "Professional branded stationery",
    description: "Branded letterheads that give every document a professional finish.",
    icon: ScrollText,
  },
  {
    id: "stamps",
    image: "/images/stamp.avif",
    name: "Stamps",
    tagline: "Company & signature stamps",
    description: "Custom company, office, and signature stamps made to order.",
    icon: Stamp,
  },
];
