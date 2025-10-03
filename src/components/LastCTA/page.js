"use client";
import { ChartArea, Globe, ChevronDown , MessageCircle ,  CalendarCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage, languagesList } from "@/lib/i18n";
import { useState , useEffect } from "react";

export default function LastCTA() {
  const { language, setLanguage, t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState(null);
  
  return (
    <div className="w-[100vw] h-[100vh] flex items-center justify-center mt-20">
       <section className="py-20" aria-labelledby="cta-heading">
            <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8 ">
              <h2 id="cta-heading" className="text-[#F5C542] text-3xl md:text-4xl font-bold text-[#5A352C] mb-4">
                พร้อมจองรถแล้วหรือยัง?
              </h2>
              <p className="text-xl text-[#F5C542] mb-8">
                มาใช้บริการเช่ารถของเราผ่านการจองไลน์
              </p>
              <nav className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-[#9f0600] flex items-center justify-center text-white px-8 py-4 rounded-sm text-lg font-semibold transition-colors shadow-lg">
                  <CalendarCheck className='inline-block mr-2' aria-hidden="true"/> จองคิวเลย
                </button>
                <button className="border-2 border-[#5A352C] text-[#5A352C] px-8 py-4 rounded-lg text-lg font-semibold transition-colors">
                  โทรสอบถาม
                </button>
              </nav>
              <address className="text-[#5A352C] text-sm mt-4 not-italic">
                โทร: 081-497-9694 • เปิดทุกวัน 10:00-21:00 • ซอย สวนผัก 32 ถนน ปลายบาง นนทบุรี
              </address>
            </div>
          </section>
    </div>
  );
}
