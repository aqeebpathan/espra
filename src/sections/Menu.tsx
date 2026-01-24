import Image from "next/image";
import Link from "next/link";

const Menu = () => {
  return (
    <section
      id="menu"
      className="px-4 pt-12 md:px-6 md:pt-16 lg:px-12 lg:pt-22"
      aria-labelledby="menu-heading"
    >
      <div className="mx-auto 2xl:container">
        <header className="mt-10 mb-12 md:mb-16 lg:mb-20">
          <p className="text-center text-[clamp(2rem,6vw,6rem)] leading-9 font-semibold text-[#191a1b]">
            Ready to serve
          </p>
          <p className="mt-2 text-center text-[clamp(2rem,6vw,6rem)] font-semibold text-[#191a1b] md:mt-4 md:pr-16 md:text-right lg:pr-52">
            you{" "}
            <span className="font-bold text-[#085c35]">something good.</span>
          </p>
        </header>

        <h2
          id="menu-heading"
          className="mb-8 text-2xl font-medium text-[#191a1b] md:mb-10 md:text-3xl lg:mb-12 lg:text-4xl"
        >
          Our Menu
        </h2>

        <ul
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:gap-8 lg:gap-12"
          role="list"
          aria-label="Menu categories"
        >
          {categories.map((menu, idx) => (
            <li key={menu.name}>
              <Link
                href={menu.href}
                className="group relative block aspect-4/5 w-full overflow-hidden focus:ring-2 focus:ring-[#085c35] focus:ring-offset-2 focus:outline-none md:aspect-3/4 lg:aspect-4/5"
                aria-label={`Browse our ${menu.name} menu`}
              >
                <Image
                  src={menu.image}
                  fill
                  alt={menu.alt}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 45vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  quality={80}
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 bg-linear-to-t from-black/60 via-black/20 to-transparent"
                  aria-hidden="true"
                />

                <div className="absolute top-6 right-6 flex gap-2 text-right tracking-wide text-white md:top-8 md:right-8 lg:top-12 lg:right-12">
                  <span
                    className="text-sm font-medium md:text-base lg:text-xl"
                    aria-hidden="true"
                  >
                    (0{idx + 1})
                  </span>
                  <h3 className="text-3xl leading-none font-medium md:text-5xl lg:text-7xl">
                    {menu.name.split(" ").map((word, index) => (
                      <span key={index} className="block md:inline">
                        {word}
                        {index < menu.name.split(" ").length - 1 && (
                          <span className="hidden md:inline"> </span>
                        )}
                      </span>
                    ))}
                  </h3>
                </div>

                {/* Hover indicator */}
                <span className="absolute bottom-6 left-6 flex items-center gap-2 text-4xl font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 md:bottom-8 md:left-8">
                  Explore
                  <svg
                    className="h-10 w-10 transform transition-transform group-hover:translate-x-1"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};

const categories = [
  {
    name: "Coffee",
    image: "/menu-img1.jpg",
    alt: "Freshly brewed specialty coffee drinks at Sooppa Cafe",
    href: "/",
  },
  {
    name: "Non Coffee",
    image: "/menu-img2.jpeg",
    alt: "Refreshing non-coffee beverages including teas and smoothies",
    href: "/",
  },
  {
    name: "Cakes",
    image: "/menu-img3.jpeg",
    alt: "Homemade cakes and pastries freshly baked daily",
    href: "/",
  },
  {
    name: "Meals",
    image: "/menu-img4.jpeg",
    alt: "Delicious breakfast and lunch meals served fresh",
    href: "/",
  },
];

export default Menu;
