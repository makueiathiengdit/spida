import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { HeroSection } from "@/components/hero-section";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { ArrowRight } from "lucide-react";
import { printingServices } from "@/lib/printing-services";

export const metadata: Metadata = {
  title: "Printing Services in South Sudan",
  description:
    "Business cards, t-shirts, mugs, caps, posters, banners, flyers, receipt books, letterheads, and custom stamps — Spida prints it all in Juba, South Sudan.",
  keywords: [
    "printing services South Sudan",
    "printing Juba",
    "business cards Juba",
    "t-shirt printing South Sudan",
    "banner printing Juba",
    "stamp making South Sudan",
  ],
  alternates: {
    canonical: "/services/printing",
  },
  openGraph: {
    title: "Printing Services in South Sudan | Spida",
    description:
      "From business cards and branded merchandise to banners, receipt books, and stamps — quality printing for businesses in South Sudan.",
    url: "/services/printing",
    images: [{ url: "/images/printing.jpg", width: 2800, height: 1576 }],
  },
};

export default function PrintingPage() {
  return (
    <div>
      <HeroSection
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "Printing" },
        ]}
        subtitle="Our Services"
        title="Printing Services"
        description="From business cards and branded merchandise to banners, receipt books, and custom stamps — we print everything your business needs to look professional."
        primaryAction={{ label: "Request a Quote", href: "/contact" }}
        secondaryAction={{ label: "What We Print", href: "#products" }}
        imageSrc="/images/printing.jpg"
        imageAlt="Printing services"
      />

      {/* Products Section */}
      <section id="products" className="py-16 lg:py-24 bg-background">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-primary font-medium text-sm uppercase tracking-wider mb-2">
              What We Print
            </p>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Printing Products
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Quality printing for stationery, marketing materials, and branded
              merchandise.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {printingServices.map((item) => (
              <Card
                key={item.id}
                id={item.id}
                className="overflow-hidden border-border/50 pt-0 scroll-mt-40"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-xl">{item.name}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 lg:py-24 hero-pattern">
        <div className="container mx-auto px-4 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
            Need Something Printed?
          </h2>
          <p className="text-primary-foreground/80 max-w-2xl mx-auto mb-8">
            Tell us what you need, the quantity, and your deadline, and
            we&apos;ll get you a quote.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary-foreground text-primary hover:bg-primary-foreground/90"
          >
            <Link href="/contact">
              Request a Quote
              <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
