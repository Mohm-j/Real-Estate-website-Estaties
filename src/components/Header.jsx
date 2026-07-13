import { RiCloseLine, RiMenuLine } from "@remixicon/react";
import { navItems } from "../constants/data";
import { useState } from "react";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const handleClick = () => setIsOpen((prev) => !prev);

  return (
    <header className="lg py5 border-grey-10 bg-grey-10 w-full border py-4">
      <div className="container flex items-center justify-between">
        {/* logo */}
        <a href="#">
          <img src="/images/logo.png" alt="logo" width={114} height={34} />
        </a>
        {/* mobile menu */}
        <nav className={`navbar ${isOpen ? "active" : ""}`}>
          {/* close btn */}
          <button
            className="ring-grey-30 absolute top-10 right-10 ring"
            onClick={handleClick}
          >
            <RiCloseLine size={30} />
          </button>

          {/* list */}
          <ul className="space-y-3.5 text-center">
            {navItems.map((i) => (
              <li key={i.id}>
                <a
                  href={i.href}
                  className="text-lg transition-colors hover:text-white"
                >
                  {i.label}
                </a>
              </li>
            ))}
          </ul>

          {/* contact btn */}
          <button className="primary-btn my-5">contact us</button>
        </nav>

        {/* menu btn */}
        <button className="lg:hidden" onClick={handleClick}>
          <RiMenuLine size={30} />
        </button>

        {/* lg menu */}
        <ul className="flex items-center gap-10 max-lg:hidden">
          {navItems.map((i) => (
            <li key={i.id}>
              <a
                href={i.href}
                className="text-lg transition-colors hover:text-white"
              >
                {i.label}
              </a>
            </li>
          ))}
        </ul>
        {/* contact btn */}
        <button className="primary-btn max-lg:hidden">contact us</button>
      </div>
    </header>
  );
};

export default Header;
