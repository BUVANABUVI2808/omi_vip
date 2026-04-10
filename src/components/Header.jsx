

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, NavLink } from "react-router-dom";

const navItems = [
  { label: "Home", to: "/" },
  { label: "About Us", to: "/about" },
  { label: "Products", to: "/products" },
  { label: "Scheme", to: "/scheme" },
  { label: "Franchise", to: "/franchise" },
  { label: "Legal", to: "/legal" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  const navClass = ({ isActive }) =>
    `relative text-[13px] xl:text-[14px] font-medium no-underline transition duration-300 ${
      isActive
        ? "text-[#E6C768]"
        : "text-white/70 hover:text-white"
    }`;

  const mobileNavClass = ({ isActive }) =>
    `rounded-xl px-4 py-3 text-sm no-underline transition duration-300 ${
      isActive
        ? "bg-white/10 text-[#E6C768] border border-white/10"
        : "text-white/80 hover:bg-white/5 hover:text-white border border-transparent"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0F1C2E]/75 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-[1600px] items-center justify-between px-4 sm:px-6 lg:h-[74px] lg:px-10">
        <Link to="/" className="no-underline">
          <h1 className="text-[20px] font-bold tracking-[0.04em] text-white sm:text-[22px] md:text-[24px]">
            <span className="text-[#E6C768]">Omiga</span>{" "}
            <span className="text-white">VIP</span>
          </h1>
        </Link>

        <nav className="hidden items-center gap-5 xl:gap-8 lg:flex">
          {navItems.map((item) => (
            <NavLink key={item.label} to={item.to} className={navClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden lg:flex">
          <Link
            to="https://omigavip.com/user/login" target="_blank"
            className="rounded-full border border-[#E6C768]/30 bg-white/5 px-5 py-2.5 text-sm font-semibold text-[#E6C768] no-underline backdrop-blur-md transition duration-300 hover:border-[#E6C768]/60 hover:bg-white/10"
          >
            Get in Touch
          </Link>
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 backdrop-blur-md lg:hidden"
          aria-label="Toggle menu"
        >
          <div className="space-y-1">
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
            <span className="block h-0.5 w-5 bg-white" />
          </div>
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 bg-[#0F1C2E]/90 backdrop-blur-xl lg:hidden"
          >
            <div className="mx-auto flex max-w-[1600px] flex-col gap-2 px-4 py-4 sm:px-6">
              {navItems.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className={mobileNavClass}
                >
                  {item.label}
                </NavLink>
              ))}

              <Link
                to="https://omigavip.com/user/login" target="_blank"
                onClick={() => setOpen(false)}
                className="mt-2 rounded-xl border border-[#E6C768]/30 bg-[#CFAE4A] px-4 py-3 text-center text-sm font-semibold text-[#0F1C2E] no-underline transition hover:bg-[#E6C768]"
              >
                Get in Touch
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}