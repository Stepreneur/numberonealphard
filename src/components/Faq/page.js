"use client";
import { ChartArea, Globe, ChevronDown , MessageCircle , ChevronUp  } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useLanguage, languagesList } from "@/lib/i18n";
import { useState , useEffect } from "react";

export default function Faq() {
  const { language, setLanguage, t } = useLanguage();
  const [openFAQ, setOpenFAQ] = useState(null);
  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };
  return (
    <div className="w-[100vw] h-[100vh] !bg-black">
       <section id="faq" className="py-20 bg-black" aria-labelledby="faq-heading">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
              <header className="text-center mb-9">
              <h1 className="mt-5 text-[28px] font-bold text-center text-[#F5C542] text-uppercase">
                คำถามที่พบบ่อย
            </h1>
              </header>

              <div className="space-y-4">
                {[
                  {
                    question: "ต้องจองล่วงหน้ากี่วัน?",
                    answer: "สามารถจองได้ล่วงหน้า 1-2 วัน หรือโทรจองในวันเดียวกันได้เลย หากมีช่างนวดว่าง"
                  },
                  {
                    question: "ราคาเท่าไหร่?",
                    answer: "นวดไทย นวดเท้า 1 ชั่วโมง เริ่มต้นที่ 199 บาท , นวดรีดเส้น นวดคอบ่าไหล่ 1 ชั่วโมง เริ่มต้น 299 บาท นวดน้ำมัน เริ่มต้น 399 บาท , นวดอโรม่า ขัดผิว เริ่มต้น 499 บาท"
                  },
                  {
                    question: "เปิดบริการวันไหนบ้าง?",
                    answer: "เปิดบริการทุกวัน ตั้งแต่ 10:00 - 21:00 น. สามารถโทรสอบถามหรือจองได้ตลอดเวลา"
                  },
                  {
                    question: "มีที่จอดรถไหม?",
                    answer: "มีที่จอดรถให้บริการฟรี อยู่ด้านหน้าตึก และบริเวณใกล้เคียง สามารถจอดได้สะดวก"
                  }
                ].map((faq, index) => (
                  <article key={index} className="bg-gray-50 rounded-lg overflow-hidden">
                    <button
                      onClick={() => toggleFAQ(index)}
                      className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors"
                      aria-expanded={openFAQ === index}
                      aria-controls={`faq-answer-${index}`}
                    >
                      <h3 className="text-lg font-semibold text-[#5A352C]">
                        {faq.question}
                      </h3>
                      {openFAQ === index ? (
                        <ChevronUp className="w-5 h-5 text-[#5A352C]" aria-hidden="true" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-[#5A352C]" aria-hidden="true" />
                      )}
                    </button>
                    {openFAQ === index && (
                      <div id={`faq-answer-${index}`} className="px-6 pb-6 faq-answer">
                        <p className="text-[#5A352C] leading-relaxed">
                          {faq.answer}
                        </p>
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          </section>
    </div>
  );
}
