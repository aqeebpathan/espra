import Image from "next/image";
import Link from "next/link";

const Hero = () => {
  return (
    <section className="px-4 md:px-6 lg:px-12" aria-labelledby="hero-heading">
      <div className="mx-auto 2xl:container">
        <h1 id="hero-heading" className="my-8 w-full leading-none">
          <svg
            viewBox="0 0 410 120"
            className="-ml-3 block h-auto w-full overflow-visible sm:-ml-4 md:-ml-6 lg:-ml-9 2xl:-ml-10"
            preserveAspectRatio="xMidYMid meet"
            style={{ overflow: "visible" }}
          >
            <text
              x="50%"
              y="50%"
              dominantBaseline="middle"
              textAnchor="middle"
              className="fill-[#085c35]"
              style={{
                fontSize: "124px",
                fontWeight: 800,
                fontFamily: "inherit",
                letterSpacing: "-0.1em",
              }}
              textLength="400"
              lengthAdjust="spacingAndGlyphs"
            >
              ESPRA
            </text>
          </svg>
        </h1>

        <figure className="relative aspect-15/10 w-full md:aspect-15/8 lg:aspect-15/8">
          <Image
            src="/hero-img.jpg"
            alt="Interior view of Sooppa Cafe featuring warm lighting, wooden tables, and customers enjoying their coffee"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 95vw, 1400px"
            quality={90}
            className="object-cover"
          />

          <Link
            href="#contact"
            className="absolute right-4 bottom-4 cursor-pointer bg-[#faf3e9] px-4 py-2 text-base font-semibold text-[#191a1b] transition-colors duration-300 hover:bg-[#085c35] hover:text-white focus:ring-2 focus:ring-[#085c35] focus:ring-offset-2 focus:outline-none md:right-6 md:bottom-6 md:px-8 md:py-4 md:text-lg lg:right-8 lg:bottom-8 lg:text-xl"
            aria-label="Visit Sooppa Cafe"
          >
            Visit Us
          </Link>
        </figure>
      </div>
    </section>
  );
};

export default Hero;
