import Image from "next/image";

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="px-4 py-12 md:px-6 md:py-16 lg:px-12 lg:py-24"
      aria-labelledby="gallery-heading"
    >
      <div className="mx-auto 2xl:container">
        {/* Mobile & Tablet Layout */}
        <div className="lg:hidden">
          <header className="mb-8">
            <h2
              id="gallery-heading"
              className="text-2xl font-medium text-[#191a1b] md:text-3xl"
            >
              Gallery
            </h2>
            <p className="mt-4 max-w-md text-sm font-semibold tracking-wide text-[#191a1b] md:text-base">
              Every cup tells a story—here&apos;s a look at the cozy scenes and
              familiar smiles we see every day.
            </p>
          </header>

          <div
            className="grid grid-cols-2 gap-3 md:gap-4"
            role="group"
            aria-label="Cafe gallery images"
          >
            <figure className="relative aspect-3/4">
              <Image
                src="/gallery-img1.jpg"
                alt="Customers enjoying coffee at a sunny window seat in espra Cafe"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                quality={80}
              />
            </figure>
            <figure className="relative aspect-3/4">
              <Image
                src="/gallery-img2.jpeg"
                alt="Close-up of signature latte art with a rosetta pattern"
                fill
                sizes="(max-width: 768px) 50vw, 33vw"
                className="object-cover"
                quality={80}
              />
            </figure>
            <figure className="relative col-span-2 aspect-3/4 md:col-span-1">
              <Image
                src="/gallery-img3.webp"
                alt="Warm interior of espra Cafe with ambient lighting"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
                quality={80}
              />
            </figure>
          </div>

          <p className="mt-6 max-w-md text-sm font-semibold tracking-wide text-[#191a1b] md:text-base">
            From morning brews to late afternoon bites, this is the world of
            espra in little frames.
          </p>
        </div>

        {/* Desktop Layout */}
        <div
          className="hidden min-h-[125vh] grid-cols-[1fr_2fr_1fr] gap-18 lg:grid"
          role="group"
          aria-label="Cafe gallery images"
        >
          {/* Left Column */}
          <div className="flex flex-col gap-8">
            <header className="flex-1">
              <h2
                className="text-3xl font-medium text-[#191a1b] xl:text-4xl"
                id="gallery-heading-desktop"
              >
                Gallery
              </h2>
              <p className="mt-8 max-w-46 font-semibold tracking-wide text-[#191a1b] xl:mt-12">
                Every cup tells a story here&apos;s a look at the cozy scenes
                and familiar smiles we see every day.
              </p>
            </header>

            <figure className="relative flex-1">
              <Image
                src="/gallery-img2.jpeg"
                alt="Close-up of signature latte art with a rosetta pattern"
                fill
                sizes="25vw"
                className="object-cover"
                quality={80}
              />
            </figure>
          </div>

          {/* Center Column - Main Image */}
          <figure className="relative">
            <Image
              src="/gallery-img1.jpg"
              alt="Customers enjoying coffee at a sunny window seat in espra Cafe"
              fill
              sizes="50vw"
              className="object-cover"
              quality={85}
            />
          </figure>

          {/* Right Column */}
          <div className="flex flex-col gap-8">
            <figure className="relative flex-1">
              <Image
                src="/gallery-img3.webp"
                alt="Warm interior of espra Cafe with ambient lighting"
                fill
                sizes="25vw"
                className="object-cover"
                quality={80}
              />
            </figure>

            <div className="flex flex-1 flex-col justify-end">
              <p className="max-w-56 font-semibold tracking-wide text-[#191a1b]">
                From morning brews to late afternoon bites, this is the world of
                Espra in little frames.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Gallery;
