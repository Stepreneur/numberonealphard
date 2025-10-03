"use client";
import { ChartArea, Globe, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage, languagesList } from "@/lib/i18n";
  

export default function Hero() {
  const { language, setLanguage, t } = useLanguage();
  
  return (
    <div className="w-[100vw] h-[100vh]">
        <div className="flex flex-row items-center   relative w-screen h-screen">
            <Image src="/2.jpg" alt="hero" width={1500} height={1500} className="w-screen h-screen object-cover absolute opacity-80 " />
            <div className="absolute w-full h-full bg-black/40"></div>
            <div className="pl-20  self-center w-[100px] h-[100px] z-10">
                <div className="text-white text-[40px] w-max h-max flex flex-col gap-0  leading-tight  "
                    ><span>บริการให้เช่ารถ</span><span>พร้อมคนขับ หรือขับเอง</span>
                </div>
                <div className="    text-white text-[15px] w-max h-max   "
                    >
                        เราผู้ให้บริการรเราผู้ให้บริการเช่ารถอัลพาร์ดอันดับหนึ่งในประเทศไทย ด้วยผลงานที่พิสูจน์ได้
                </div>
            </div>
        </div>
        
    </div>
  );
}
