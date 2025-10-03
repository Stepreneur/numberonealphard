"use client";

import {
  ArrowRight,
  ArrowLeft,
  Flower
} from "lucide-react";
import { useState, useEffect, useRef, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Service() {

  const CONFIG = {
    SNAP_IDLE_MS: 30,
    SNAP_AFTER_FLING_MS: 10,
    SNAP_ANIM_MS: 150,
    FRICTION: 0.2,
    MIN_VELOCITY: 0.05,
  };
  const CARD_W = 500;
  const BUFFER = 2;

  const scrollerRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const [loopIdx, setLoopIdx] = useState(BUFFER);

  // กรอกข้อมูลใส่ด้านล่างได้เลย ภายใน services
  const services = [
    {
      name: "Toyota Alphard SC30",
      img: "/sc30.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Toyota Alphard 2024",
      img: "/toyota2024.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Mercedes Benz Sprinter",
      img: "/sprinter.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Majesty",
      img: "/majesty.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Hyundai H1",
      img: "/h1.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Toyota Commuter 2020",
      img: "/2020.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Toyota Commuter 2025",
      img: "/commuter.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "• รายละเอียด",
        "• รายละเอียด",
      ],
    },
    {
      name: "Hyundai Staria",
      img: "/staria.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "รายละเอียด",
        "รายละเอียด"
      ],
    },
    {
      name: "New Fortuner 2024",
      img: "/fortuner2024.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "รายละเอียด",
        "รายละเอียด"
      ],
    },
    {
      name: "Camry",
      img: "/camry.png",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "รายละเอียด",
        "รายละเอียด"
      ],
    },
    {
      name: "Mercedes Benz",
      img: "/benz.webp",
      desc: "รายละเอียดจ้าาาา",
      modalDesc: [
        "รายละเอียด",
        "รายละเอียด"
      ],
      features: [
        "รายละเอียด",
        "รายละเอียด"
      ],
    },
  ];

  const [modalOpen, setModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const openModal = (service) => {
    setSelectedService(service);
    setModalOpen(true);
  };

  const closeModal = () => {
    setSelectedService(null);
    setModalOpen(false);
  };

  const N = services.length;

  const isInteractive = (el) => {
    if (!el) return false;
    return el.closest?.(
      'a, button, [role="button"], input, textarea, select, label'
    );
  };

 
  const looped = useMemo(() => {
    const head = services.slice(0, BUFFER);
    const tail = services.slice(-BUFFER);
    return [...tail, ...services, ...head];
  }, [services]);

  const scroller = () => scrollerRef.current;

  const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

  const animateId = useRef(null);
  const stopAnim = () => {
    if (animateId.current) cancelAnimationFrame(animateId.current);
    animateId.current = null;
  };

  const animateScrollTo = (leftTarget, durationMs) => {
    stopAnim();
    const el = scroller();
    if (!el) return;
    const start = el.scrollLeft;
    const dist = leftTarget - start;
    if (Math.abs(dist) < 1 || durationMs <= 0) {
      el.scrollLeft = leftTarget;
      return;
    }
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / durationMs);
      el.scrollLeft = start + dist * easeOutCubic(t);
      if (t < 1) animateId.current = requestAnimationFrame(tick);
      else animateId.current = null;
    };
    animateId.current = requestAnimationFrame(tick);
  };
 
  const centerLoopIndex = (idx, animMs = CONFIG.SNAP_ANIM_MS) => {
    const el = scroller();
    if (!el) return;
    const cards = el.querySelectorAll(".service-card");
    const target = cards[idx];
    if (!target) return;
    const elRect = el.getBoundingClientRect();
    const tRect = target.getBoundingClientRect();
    const left = Math.round(
      target.offsetLeft + tRect.width / 2 - elRect.width / 2
    );
    animateScrollTo(left, animMs);
    setLoopIdx(idx);

    const real = (idx - BUFFER + N) % N;
    setActiveIdx(real);
  };
 
  const closestLoopIndexToCenter = () => {
    const el = scroller();
    if (!el) return BUFFER;
    const cards = el.querySelectorAll(".service-card");
    const elRect = el.getBoundingClientRect();
    const centerX = el.scrollLeft + elRect.width / 2;
    let best = 0,
      min = Infinity;
    cards.forEach((card, idx) => {
      const rect = card.getBoundingClientRect();
      const cx = card.offsetLeft + rect.width / 2;
      const d = Math.abs(cx - centerX);
      if (d < min) {
        min = d;
        best = idx;
      }
    });
    return best;
  };
 
  const normalizeIfClone = () => {
    const idx = loopIdx;
    if (idx < BUFFER) {
      const target = idx + N; // jump forward out of tail clones
      setTimeout(() => centerLoopIndex(target, 0), 0);
    } else if (idx >= BUFFER + N) {
      const target = idx - N;
      setTimeout(() => centerLoopIndex(target, 0), 0);
    }
  };

  const scrollStopTimer = useRef(null);
  const onScroll = () => {
    if (dragging.current || flingId.current) return;
    if (scrollStopTimer.current) clearTimeout(scrollStopTimer.current);
    scrollStopTimer.current = setTimeout(() => {
      const idx = closestLoopIndexToCenter();
      centerLoopIndex(idx, CONFIG.SNAP_ANIM_MS);
      setTimeout(normalizeIfClone, CONFIG.SNAP_ANIM_MS + 1);
    }, CONFIG.SNAP_IDLE_MS);
  };

  useEffect(() => {
    const el = scroller();
    if (!el) return;
    const handler = () => {
      if (dragging.current || flingId.current) return;
      const idx = closestLoopIndexToCenter();
      setLoopIdx(idx);
      setActiveIdx((idx - BUFFER + N) % N);
    };
    el.addEventListener("scroll", handler, { passive: true });
    return () => el.removeEventListener("scroll", handler);
  }, [N]);
 
  useEffect(() => {
    centerLoopIndex(BUFFER, 0);
  }, []);

  // ---- momentum (fling) ----
  const flingId = useRef(null);
  const stopFling = () => {
    if (flingId.current) cancelAnimationFrame(flingId.current);
    flingId.current = null;
  };

  const fling = (v0) => {
    stopFling();
    const el = scroller();
    if (!el) return;
    let last = performance.now();
    let v = v0;

    const tick = (now) => {
      const dt = now - last;
      last = now;
      const sign = Math.sign(v);
      const decel = CONFIG.FRICTION * dt;
      const vNext = Math.abs(v) > decel ? v - sign * decel : 0;
      const dx = ((v + vNext) / 2) * dt;
      el.scrollLeft -= dx;
      v = vNext;

      const max = el.scrollWidth - el.clientWidth;
      if (el.scrollLeft < 0) el.scrollLeft = 0;
      if (el.scrollLeft > max) el.scrollLeft = max;

      if (Math.abs(v) > CONFIG.MIN_VELOCITY) {
        flingId.current = requestAnimationFrame(tick);
      } else {
        flingId.current = null;
        setTimeout(() => {
          const idx = closestLoopIndexToCenter();
          centerLoopIndex(idx, CONFIG.SNAP_ANIM_MS);
          setTimeout(normalizeIfClone, CONFIG.SNAP_ANIM_MS + 1);
        }, CONFIG.SNAP_AFTER_FLING_MS);
      }
    };

    flingId.current = requestAnimationFrame(tick);
  };

  const dragging = useRef(false);
  const startX = useRef(0);
  const startScrollLeft = useRef(0);
  const rafId = useRef(null);
  const samples = useRef([]);

  const onPointerDown = (e) => {
    if (isInteractive(e.target)) return;
    stopAnim();
    stopFling();
    const el = scroller();
    if (!el) return;
    dragging.current = true;
    const x = e.clientX ?? 0;
    startX.current = x;
    startScrollLeft.current = el.scrollLeft;
    samples.current = [{ x, t: performance.now() }];
    el.setPointerCapture?.(e.pointerId);
    el.style.cursor = "grabbing";
  };

  const onPointerMove = (e) => {
    const el = scroller();
    if (!el || !dragging.current) return;
    const x = e.clientX ?? 0;
    if (rafId.current) cancelAnimationFrame(rafId.current);
    rafId.current = requestAnimationFrame(() => {
      el.scrollLeft = startScrollLeft.current - (x - startX.current);
    });
    const now = performance.now();
    samples.current.push({ x, t: now });
    if (samples.current.length > 6) samples.current.shift();
    e.preventDefault();
  };

  const endDrag = (e) => {
    const el = scroller();
    if (!el || !dragging.current) return;
    const moved = Math.abs(el.scrollLeft - startScrollLeft.current);
    dragging.current = false;
    el.releasePointerCapture?.(e.pointerId);
    el.style.cursor = "";
    if (moved < 3) return;

    const arr = samples.current;
    if (arr.length >= 2) {
      let i = arr.length - 1,
        j = i - 1;
      const tNow = arr[i].t;
      while (j > 0 && tNow - arr[j].t < 80) j--;
      const dx = arr[i].x - arr[j].x;
      const dt = arr[i].t - arr[j].t || 1;
      let vPointer = dx / dt;
      let vScroll = -vPointer;
      if (Math.abs(vScroll) > CONFIG.MIN_VELOCITY * 3) {
        fling(vScroll);
        return;
      }
    }

    const idx = closestLoopIndexToCenter();
    centerLoopIndex(idx, CONFIG.SNAP_ANIM_MS);
    setTimeout(normalizeIfClone, CONFIG.SNAP_ANIM_MS + 1);
  };

  const onPrev = () => {
    const nextLoop = loopIdx - 1;
    centerLoopIndex(nextLoop, CONFIG.SNAP_ANIM_MS);
    setTimeout(normalizeIfClone, CONFIG.SNAP_ANIM_MS + 1);
  };
  const onNext = () => {
    const nextLoop = loopIdx + 1;
    centerLoopIndex(nextLoop, CONFIG.SNAP_ANIM_MS);
    setTimeout(normalizeIfClone, CONFIG.SNAP_ANIM_MS + 1);
  };

  // ถ้าจะแก้ bg แก้ตรงนี้
  return (
    <section id="services" className="py-20 bg-white relative">
      <div className="w-screen px-2 sm:px-6 lg:px-8 absolute z-10 top-12">
        {/* Header */}
        <div className="text-center ">
          <h2 className="text-2xl font-bold !text-[#A67C00]">
            <span className="ml-2">บริการของเรา</span>
          </h2>
        </div>
      </div>

      {/* Arrows */}
      <div className="absolute inset-y-0 left-0 right-0 flex items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={onPrev}
          className="z-10 rounded-full bg-white/90 shadow p-2 hover:bg-white"
        >
          <ArrowLeft className="w-10 h-10 border-1 border-[#A67C00] rounded-full size-[20px]" />
        </button>
        <button
          type="button"
          onClick={onNext}
          className="z-10 rounded-full bg-white/90 shadow p-2 hover:bg-white"
        >
          <ArrowRight className="w-10 h-10 border-1 border-[#A67C00] rounded-full" />
        </button>
      </div>

      {/* Scroller */}
      <div
        ref={scrollerRef}
        onScroll={onScroll}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
        onPointerCancel={endDrag}
        className="overflow-x-auto overflow-y-hidden w-screen relative cursor-grab select-none snap-x snap-mandatory px-4 sm:px-6 lg:px-8"
        style={{
          scrollPadding: "0 50%",
          touchAction: "none",
          scrollPadding: "0 50%",
          touchAction: "pan-y", // allow vertical page scroll; keep horizontal drag
          overscrollBehaviorX: "contain",
        }}
      >
        <div className="flex gap-60 w-max  pb-10">
          {looped.map((s, i) => (
            <article
              key={`${s.name}-${i}`}
              className={`service-card shrink-0 snap-center snap-always transition-transform duration-200 ${
                i === loopIdx ? "scale-[1.03]" : "scale-100"
              }`}
              style={{ width: CARD_W }}
            >
              <div className="bg-white rounded-2xl px-30 h-full sm:text-xl sm:p-8">
               

                <div className="relative w-full h-[280px] rounded-2xl mb-10">
                  <Image
                    alt={s.name}
                    src={s.img}
                    fill
                    className="object-cover rounded-xl pointer-events-none select-none "
                    draggable={false}
                    priority={i === BUFFER}
                  />
                </div>
                <h3 className="text-3xl font-bold text-[#5A352C] mb-4 mr-[100px]  text-center items-center w-max flex items-center justify-center text-center  gap-2">
                  {s.name}
                </h3>

                <p className="text-gray-600 mb-6 text-lg">{s.desc}</p>

                {Array.isArray(s.features) && s.features.length > 0 && (
                  <ul className="text-gray-700 space-y-2 mb-6 leading-relaxed">
                    {s.features.map((f, idx) => (
                      <li key={idx} dangerouslySetInnerHTML={{ __html: f }} />
                    ))}
                  </ul>
                )}

                <div className="flex justify-between">
                  <Link
                    target="_blank"
                    href="https://line.me/ti/p/6sTWXtTWZc"
                    className="block w-[48%] bg-[#664c00] border text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-sm font-semibold text-center"
                  >
                    จองคิวเลย
                  </Link>

                  <button
                    onClick={() => openModal(s)}
                    className="block w-[48%] bg-white border text-[#664c00] border-[#A67C00] px-5 py-0.25 sm:py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-sm font-semibold text-center"
                  >
                    รายละเอียด
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal */}
      {modalOpen && selectedService && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white w-[90%] max-w-2xl rounded-2xl p-6 shadow-xl relative">
            <button
              onClick={closeModal}
              className="absolute text-xl top-3 right-3 text-gray-500 hover:text-black"
            >
              ✕
            </button>

            <h3 className="text-xl font-bold  text-[#5A352C] mb-4">
              {selectedService.name}
            </h3>

            <div className="relative w-full h-[400px] rounded-xl mb-6">
              <Image
                alt={selectedService.name}
                src={selectedService.img}
                fill
                className="object-cover rounded-xl"
              />
            </div>

            {Array.isArray(selectedService.modalDesc) ? (
              <ul className="text-gray-700 space-y-2 mb-6 leading-relaxed">
                {selectedService.modalDesc.map((item, idx) => (
                  <li key={idx} dangerouslySetInnerHTML={{ __html: item }} />
                ))}
              </ul>
            ) : (
              <p className="text-gray-600 mb-4">{selectedService.modalDesc}</p>
            )}

            <div className="flex justify-between">
              <button
                onClick={closeModal}
                className="w-[48%] bg-[#9f0600] bg-white border-1 text-[#664c00] border-[#A67C00] py-2 rounded-full font-semibold transition"
              >
                ปิด (Close)
              </button>

              <Link
                target="_blank"
                href="https://line.me/ti/p/6sTWXtTWZc"
                className="block w-[48%] bg-[#664c00] border text-white px-5 py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-300 text-sm font-semibold text-center"
              >
                จองคิวเลย
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
