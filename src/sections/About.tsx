import Image from "next/image";

const About = () => {
  return (
    <section
      id="about"
      className="pt-12 md:pt-16 lg:pt-22"
      aria-labelledby="about-heading"
    >
      <div className="mx-auto 2xl:container">
        <header className="px-4 md:px-6 lg:px-12">
          <h2
            id="about-heading"
            className="text-2xl font-medium text-[#181a1b] md:text-3xl lg:text-4xl"
          >
            About
          </h2>

          <div className="mt-8 md:mt-12 lg:mt-20">
            <p className="text-center text-[clamp(2rem,6vw,6rem)] leading-7.5 font-semibold text-[#181a1b]">
              A cozy corner-
            </p>
            <p className="mt-2 text-center text-[clamp(2rem,6vw,6rem)] font-semibold text-[#181a1b] md:mt-4 md:pr-8 md:text-right lg:mt-6 lg:pr-17">
              for <span className="font-bold text-[#085c35]">good coffee</span>
            </p>
          </div>
        </header>

        <article className="mt-16 flex min-h-[60vh] flex-col md:mt-24 md:min-h-[70vh] md:flex-row lg:mt-42 lg:min-h-[85vh]">
          <div className="order-2 flex w-full flex-col bg-[#085c35] px-6 py-10 md:order-1 md:w-1/2 md:px-8 md:py-12 lg:px-10 lg:py-12">
            <div className="flex-1">
              <p className="mt-2 text-2xl leading-snug font-bold tracking-wide text-white md:text-3xl lg:text-4xl">
                Made from heart
              </p>
              <p className="mt-1 ml-8 text-2xl leading-snug font-bold tracking-wide text-white md:mt-2 md:ml-12 md:text-3xl lg:ml-16 lg:text-4xl">
                served with soul
              </p>
            </div>

            <p className="mt-12 max-w-xs text-sm leading-relaxed font-semibold tracking-wide text-white md:mt-0 md:max-w-[16rem] md:text-base md:leading-snug">
              Every cup we brew is a quiet invitation to slow down and feel at
              home.
            </p>
          </div>

          <figure className="relative order-1 min-h-[50vh] w-full md:order-2 md:min-h-full md:w-1/2">
            <Image
              src="/about-coffee.jpg"
              alt="Barista carefully pouring latte art into a ceramic cup at Sooppa Cafe"
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              quality={85}
              className="object-cover"
            />
            <figcaption className="sr-only">
              Our skilled baristas crafting the perfect cup of coffee
            </figcaption>
          </figure>
        </article>
      </div>
    </section>
  );
};

export default About;
