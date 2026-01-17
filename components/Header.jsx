"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ChevronDown, Menu, X } from "lucide-react";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-200">
      <div className="mx-auto max-w-[1200px] px-6">

        {/* TOP BAR */}
        <div className="flex h-[76px] items-center justify-between">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/Asset/NPP 2.png"
              alt="Jumper Media"
              width={70}
              height={70}
              style={{
                // width: "50px",
                // height: "50px",
                transform: "scale(1.6)",
                transformOrigin: "left center"
              }}
            />

            {/* <span className="text-[18px] font-semibold text-[#2563EB]">
              JUMPER
              <span className="font-normal text-gray-400">MEDIA</span>
            </span> */}
          </Link>

          {/* DESKTOP NAV */}
          <nav className="hidden md:flex items-center gap-10">
            <Link  href="/Home" className="nav-link">HOME</Link>
            <Link href="/#about" className="nav-link">ABOUT</Link>
            <Link href="/#works" className="nav-link">WORKS</Link>
            <Link href="/#review" className="nav-link">REVIEW</Link>
            <Link href="/#faq" className="nav-link">FAQ</Link>
            <Link href="/#contact" className="nav-link">CONTACT</Link>
          </nav>


          {/* RIGHT */}
          <div className="flex items-center gap-4">

           

            {/* LOGIN (desktop) */}
            <Link
              href="/qualificationPage"
              className="hidden md:inline-flex rounded-lg bg-[#b20328] px-7 py-2.5 text-sm font-semibold text-white hover:bg-red-700 transition"
            >
              Get Started
            </Link>

            {/* HAMBURGER */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden text-[#b20328]"
            >
              {open ? <X size={26} /> : <Menu size={26} />}
            </button>

          </div>
        </div>

        {/* MOBILE MENU (TOP DROPDOWN) */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${open ? "max-h-[500px] opacity-100" : "max-h-0 opacity-0"
            }`}
        >
          <nav className="flex flex-col gap-6 py-6">

            <Link href="/Home" onClick={() => setOpen(false)} className="mobile-link">
              HOME
            </Link>

           <Link href="/#about" onClick={() => setOpen(false)} className="mobile-link">
              ABOUT
            </Link>

            <Link href="/#works" onClick={() => setOpen(false)} className="mobile-link">
              WORKS
            </Link>

            <Link href="/#review" onClick={() => setOpen(false)} className="mobile-link">
              REVIEW
            </Link>

            <Link href="/#faq" onClick={() => setOpen(false)} className="mobile-link">
              FAQ
            </Link>
            <Link href="/#contact" onClick={() => setOpen(false)} className="mobile-link">
              CONTACT
            </Link>

            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex h-[48px] items-center justify-center rounded-lg bg-[#b20328] text-sm font-semibold text-white"
            >
              LOG IN
            </Link>

          </nav>
        </div>

      </div>
    </header>
  );
}
