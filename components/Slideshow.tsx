import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed w-full bg-black/80 backdrop-blur-md text-white px-8 py-4 flex justify-between items-start z-50">

      {/* Logo + Text */}
      <div className="flex items-center gap-3">
        <Image
          src="/logo.png"
          alt="Gimbal House Logo"
          width={55}
          height={55}
          priority
        />

        <div className="flex flex-col leading-tight">
          <span className="text-lg tracking-widest font-semibold">
            GIMBAL
          </span>
          <span className="text-lg tracking-widest font-semibold text-orange-500">
            HOUSE
          </span>
        </div>
      </div>

      {/* Links */}
      <div className="space-x-8 text-gray-300 hidden md:block">
        <a href="/" className="hover:text-orange-500 transition">
          Home
        </a>
        <a href="/equipment" className="hover:text-orange-500 transition">
          Equipment
        </a>
        <a href="/contact" className="hover:text-orange-500 transition">
          Contact
        </a>
      </div>

    </nav>
  );
}