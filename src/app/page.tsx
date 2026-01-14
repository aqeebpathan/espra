import Footer from "@/components/Footer";
import About from "@/sections/About";
import Gallery from "@/sections/Gallery";
import Hero from "@/sections/Hero";
import Menu from "@/sections/Menu";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "ESPRA Cafe",
  description:
    "Welcome to Espra Cafe - where every cup is brewed with heart and served with soul. Discover our specialty coffee, homemade cakes, and delicious meals in a warm, inviting atmosphere.",
  keywords: [
    "coffee shop",
    "cafe",
    "specialty coffee",
    "brunch",
    "breakfast",
    "cakes",
    "jakarta cafe",
    "cozy cafe",
  ],
  openGraph: {
    title: "Espra Cafe",
    description:
      "Where every cup is brewed with heart and served with soul. Discover our specialty coffee and homemade treats.",
    url: "https://espra.cafe",
    siteName: "Espra Cafe",
    images: [
      {
        url: "/gallery-img3.webp",
        width: 1200,
        height: 630,
        alt: "Espra Cafe Interior",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Espra Cafe",
    description: "Where every cup is brewed with heart and served with soul.",
    images: ["/coffee.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

// JSON-LD Schema for Local Business
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "CafeOrCoffeeShop",
  name: "Espra Cafe",
  description:
    "A cozy corner for good coffee where every cup is brewed with heart and served with soul.",
  url: "https://espra.cafe",
  telephone: "+6212345678",
  email: "hello@espra.cafe",
  address: {
    "@type": "PostalAddress",
    streetAddress: "123 Coffee Street",
    addressLocality: "Jakarta",
    addressCountry: "ID",
    postalCode: "12345",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "07:00",
      closes: "21:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Saturday",
      opens: "08:00",
      closes: "22:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: "Sunday",
      opens: "08:00",
      closes: "20:00",
    },
  ],
  servesCuisine: ["Coffee", "Breakfast", "Brunch", "Cakes"],
  priceRange: "$$",
  image: "https://espra.cafe/og-image.jpg",
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main id="main-content">
        <Hero />
        <About />
        <Menu />
        <Gallery />
      </main>

      <Footer />
    </>
  );
}
