import Link from "next/link";

const Navbar = () => {
  return (
    <header className="relative z-50 px-4 md:px-6 lg:px-12">
      <div className="mx-auto py-8 2xl:container">
        <nav className="flex gap-8 font-medium text-[#191a1b] sm:gap-12 md:gap-14 lg:gap-16">
          {navLinks.map((link) => (
            <Link href={link.href} key={link.href}>
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Menu", href: "#menu" },
  { label: "Contact", href: "#contact" },
];

export default Navbar;
