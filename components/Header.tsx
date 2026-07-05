const menus = [
  { name: "PROFILE", href: "#profile" },
  { name: "TOOLKIT", href: "#skills" },
  { name: "ARCHIVE", href: "#projects" },
  { name: "TIMELINE", href: "#education" },
  { name: "CONTACT", href: "#contact" },
];

export default function Header() {
  return (
    <header className="fixed left-0 top-0 z-50 w-full border-b border-white/10 bg-[#090B11]/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <a href="#home" className="font-black tracking-widest text-[#58E0A3]">
          KGH.LOG
        </a>

        <nav className="hidden gap-6 text-sm font-bold text-gray-300 md:flex">
          {menus.map((menu) => (
            <a key={menu.name} href={menu.href} className="hover:text-[#58E0A3]">
              {menu.name}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
