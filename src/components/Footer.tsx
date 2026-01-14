import Link from "next/link";

const Footer = () => {
  return (
    <footer role="contentinfo" className="mt-16 md:mt-24 lg:mt-32" id="contact">
      {/* Main Footer Content */}
      <div className="px-4 md:px-6 lg:px-12">
        <div className="mx-auto border-t border-[#191a1b]/20 py-6 md:py-8 2xl:container">
          {/* Brand Name */}
          <Link
            href="/"
            className="font-medium tracking-wide text-black transition-opacity hover:opacity-80"
            aria-label="ESPRA Cafe - Return to homepage"
          >
            ESPRA
          </Link>

          {/* Footer Links Row */}
          <div className="flex flex-col gap-3 tracking-wide text-[#191a1b] sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            {/* Contact Email */}
            <address className="not-italic">
              <a
                href="mailto:hello@espra.cafe"
                className="underline decoration-[#191a1b]/40 underline-offset-4 transition-colors hover:text-[#085c35] hover:decoration-[#085c35]"
                aria-label="Send us an email at hello@espra.cafe"
              >
                hello@espra.cafe
              </a>
            </address>

            {/* Copyright */}
            <p className="text-lg text-[#191a1b]">
              <small>© All rights reserved 2026</small>
            </p>
          </div>
        </div>
      </div>

      <div
        className="bg-[#085c35] px-4 py-2.5 text-xs font-medium tracking-wide text-white md:py-3 md:text-center md:text-sm"
        aria-label="Website credits"
      >
        <p className="text-center">
          Demo website / Images for illustrative purposes only{" "}
          <span className="hidden sm:inline" aria-hidden="true">
            /
          </span>{" "}
          <span className="mt-1 block sm:mt-0 sm:inline">
            Developed by{" "}
            <a
              href="https://github.com/aqeebpathan"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-4 transition-opacity hover:opacity-80"
            >
              @aqeebpathan{" "}
            </a>
          </span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
