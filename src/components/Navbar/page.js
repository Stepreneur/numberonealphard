"use client";
import { ChartArea, Globe, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage, languagesList } from "@/lib/i18n";
  

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  
  return (
    <header className="fixed w-screen h-[160px] z-20 bg-transparent"
    >
     
      {/* Top Navbar */}
      <nav className="flex items-center justify-between bg-black  h-[90px] px-12">
      <Image src="/logo.png" width={120} height={120} className="z-10 object-contain" />

        {/* Menu */}
        <ul className="hidden md:flex gap-8 text-[14px]  text-[text-[#78838a] z-10">
          <li><Link className="bg-clip-text text-transparent
           bg-gradient-to-r from-[#FFD700] via-[#F5C542] to-[#D4AF37] hover:text-black font-bold" href="#">{t("navbar.home")}</Link></li>
          <li><Link className="text-[#78838a] hover:text-black"  href="#">{t("navbar.pricing")}</Link></li>
          <li><Link className="text-[#78838a] hover:text-black"  href="#">{t("navbar.works")}</Link></li>
          <li><Link className="text-[#78838a] hover:text-black" href="#">{t("navbar.contact")}</Link></li>
          <div className="flex text-[#78838a] hover:text-black flex-row items-center justify-center gap-2">
            <label className="sr-only" htmlFor="lang-select">{t("navbar.language")}</label>
            <Globe className="w-3 h-3" />
            <select
              id="lang-select"
              className="focus-none cursor-pointer bg-transparent"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              {languagesList.map((l) => (
                <option key={l.code} value={l.code}>{l.name}</option>
              ))}
            </select>
          </div>
        </ul>

        {/* Right Button */}
        <div>
          <button className="px-4 py-2 rounded-full bg-[#DAA520] text-white z-10 font-semibold">
            <MessageCircle className="w-3 h-3" />
          </button>
        </div>
      </nav>

      {/* Curve Effect */}
      <div className="absolute bottom-[7px] z-1  w-full h-full   overflow-auto  bg-transparent ">
        <svg
          viewBox="0 0 1440 80"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path fill="black" d="M0 0h390v57.14H82.483a104.004 104.004 0 00-63.85 21.907L0 93.54V0z"></path>
        </svg>
      </div>
    </header>
  );
}
