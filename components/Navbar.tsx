"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-black/80 backdrop-blur-md text-white px-6 md:px-10 py-4 z-50">
      <div className="flex justify-between items-center">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/logo.png"
            alt="Logo"
            width={45}
            height={45}
            priority
          />

          <div className="leading-tight">
            <div className="text-sm md:text-lg tracking-widest font-semibold">
              GIMBAL
            </div>
            <div className="text-sm md:text-lg tracking-widest font-semibold text-orange-500">
              HOUSE
            </div>
          </div>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-sm tracking-widest">
          <Link href="/" className="hover:text-orange-500 transition">HOME</Link>
          <Link href="/equipment" className="hover:text-orange-500 transition">EQUIPMENT</Link>
          <Link href="/contact" className="hover:text-orange-500 transition">CONTACT</Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden mt-4 flex flex-col gap-4 text-center tracking-widest">
          <Link href="/" onClick={() => setOpen(false)}>HOME</Link>
          <Link href="/equipment" onClick={() => setOpen(false)}>EQUIPMENT</Link>
          <Link href="/contact" onClick={() => setOpen(false)}>CONTACT</Link>
        </div>
      )}
    </nav>
  );
}