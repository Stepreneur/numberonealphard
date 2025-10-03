// pages/portfolio.js
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronDown } from "lucide-react";

const portfolioTitle = [
  { name: "ผลงาน 1 (Alphard)", number: 1 },
  { name: "ผลงาน 2 (Alphard)", number: 2 },
  { name: "ผลงาน 3 (Alphard)", number: 3 },
  { name: "ผลงาน 4 (Alphard)", number: 4 },
  { name: "ผลงาน 5 (Alphard)", number: 5 },
  { name: "ผลงาน 6 (Hyundai H1)", number: 6 },
  { name: "ผลงาน 7 (Toyota commmuter)", number: 7 },
];

export default function Portfolio() {
  const portfolioRef = useRef(null);
  const [openSets, setOpenSets] = useState(() => new Set([0, 1]));

  useEffect(() => {
    // Scroll to portfolio section on load (เหมือน jQuery)
    if (portfolioRef.current) {
      window.scrollTo({
        top: portfolioRef.current.offsetTop - 100,
        behavior: "smooth",
      });
    }
  }, []);

  return (
    <section id="portfolio" className="mb-5 " ref={portfolioRef}>
      <div className="container-fluid">
        <div className="panel">
          <h1 className="mt-5 text-[28px] font-bold text-center text-[#F5C542] text-uppercase">
            ผลงานของเรา
          </h1>
          <div className="flex flex-col gap-5 ">
            {portfolioTitle.map((item, idx) => (
              <div key={idx} className="flex flex-col px-0 text-white items-center ">
                <div 
                  className={`text-center flex flex-col   ${
                    idx === 0 ? "mt-5" : "portfolio-title"
                  }`}
                >
                  <h4
                    id={`${idx + 1}`}
                    className="port-title port-toggle select-none flex flex-col items-center justify-center gap-2"
                    aria-expanded={openSets.has(idx)}
                  >
                    {item.name}
                    <button
                      type="button"
                      aria-label="Toggle portfolio section"
                      onClick={() => {
                        setOpenSets(prev => {
                          const next = new Set(prev);
                          if (next.has(idx)) {
                            next.delete(idx);
                          } else {
                            next.add(idx);
                          }
                          return next;
                        });
                      }}
                      className="inline-flex bg-[#B8860B] rounded-[5px] items-center justify-center"
                    >
                      <ChevronDown className={`${openSets.has(idx) ? "rotate-180" : "rotate-0"} transition-transform duration-200`} />
                    </button>
                  </h4>
                </div>

                <div
                  className={`mt-4 overflow-hidden transition-[max-height,opacity] duration-300 ease-in-out ${openSets.has(idx) ? "opacity-100" : "opacity-0"}`}
                  style={{ maxHeight: openSets.has(idx) ? "2000px" : "0px" }}
                >
                  <div className={`flex flex-row no-gutters portfolio-list port-list-${idx + 1}`}>
                    {[1, 2, 3, 4].map((i) => (
                      <div
                        key={i}
                        className="col-xs-12 col-sm-12 col-md-4 col-lg-3"
                      >
                        <a
                          href={`/images/portfolio/portfolio-${item.number}/${i}.jpg`}
                        >
                          <Image
                            src={`/images/portfolio/portfolio-${item.number}/${i}.jpg`}
                            alt=""
                            width={500}
                            height={500}
                            className="w-100"
                          />
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
