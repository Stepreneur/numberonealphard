'use client';

import { useState, useRef, useEffect } from 'react';
import Benefit from '@/components/Benefit/page';
import Portfolio from '@/components/Portfolio/page'
import Navbar from '@/components/Navbar/page';
import Image from 'next/image';
import LastCTA from '@/components/LastCTA/page';
import { ArrowRightIcon, ChevronsDown, CircleChevronDown, Flower, Rose, Star, X, ChevronDown, ChevronUp, CalendarCheck } from 'lucide-react';
import Hero from '@/components/Hero/page';
import Faq from '@/components/Faq/page';
export default function Home() {
  const [activeCard, setActiveCard] = useState(0);
  const [showReviewModal, setShowReviewModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [reviewText, setReviewText] = useState('');
  const [reviewerName, setReviewerName] = useState('');
  const [openFAQ, setOpenFAQ] = useState(null);
  const scrollContainerRef = useRef(null);
  const cards = [
    {
      title: "ปล่อยวางความเหนื่อยล้า",
      description: "หลังจากวันที่ยาวนาน แค่ได้เอนกายให้นักนวดมืออาชีพดูแล คุณจะรู้สึกเบาสบาย ความเครียดเหมือนถูกละลายไป เหลือไว้แค่ความสงบในใจ"
    },
    {
      title: "บอกลาอาการปวดเมื่อย",
      description: "ไม่ว่าจะปวดคอ บ่า ไหล่ หรือล้าจากการทำงาน การนวดช่วยคลายกล้ามเนื้อที่ตึงแน่น ทำให้ร่างกายกลับมาสดชื่น เคลื่อนไหวได้อย่างสบายเหมือนเดิม"
    },
    {
      title: "ปล่อยวางความเหนื่อยล้า",
      description: "หลังจากวันที่ยาวนาน แค่ได้เอนกายให้นักนวดมืออาชีพดูแล คุณจะรู้สึกเบาสบาย ความเครียดเหมือนถูกละลายไป เหลือไว้แค่ความสงบในใจ"
    },
    {
      title: "ปล่อยวางความเหนื่อยล้า",
      description: "หลังจากวันที่ยาวนาน แค่ได้เอนกายให้นักนวดมืออาชีพดูแล คุณจะรู้สึกเบาสบาย ความเครียดเหมือนถูกละลายไป เหลือไว้แค่ความสงบในใจ"
    },
  ];

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollLeft = container.scrollLeft;
      const children = Array.from(container.children);
      
      // Find which card is most visible
      let bestCard = 0;
      let bestVisibility = 0;
      
      children.forEach((child, index) => {
        const rect = child.getBoundingClientRect();
        const containerRect = container.getBoundingClientRect();
        
        // Calculate how much of the card is visible
        const visibleLeft = Math.max(rect.left, containerRect.left);
        const visibleRight = Math.min(rect.right, containerRect.right);
        const visibleWidth = Math.max(0, visibleRight - visibleLeft);
        const visibility = visibleWidth / rect.width;
        
        if (visibility > bestVisibility) {
          bestVisibility = visibility;
          bestCard = index;
        }
      });
      
      setActiveCard(bestCard);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSubmitReview = () => {
    if (rating === 0) {
      alert('กรุณาให้คะแนนดาว');
      return;
    }
    if (!reviewText.trim()) {
      alert('กรุณาเขียนรีวิว');
      return;
    }
    if (!reviewerName.trim()) {
      alert('กรุณาใส่ชื่อ');
      return;
    }
    
    // Here you would typically send the review to your backend
    console.log('Review submitted:', { rating, reviewText, reviewerName });
    
    // Reset form and close modal
    setRating(0);
    setReviewText('');
    setReviewerName('');
    setShowReviewModal(false);
    alert('ขอบคุณสำหรับรีวิว!');
  };

  const toggleFAQ = (index) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <>
      {/* SEO handled via app/layout.js metadata */}
      
      <div className="min-h-screen bg-black flex flex-col gap-0 overflow-x-hidden">
        {/* Navigation */}
        <Navbar />
        
        {/* Main Content */}
        <main>
          {/* Hero Section */}
          <Hero/>

          

          <Benefit />

          <Portfolio />

          {/* FAQ Section */}
         <Faq />

          {/* Final CTA Section */}
          <LastCTA />
        </main>

        {/* Footer */}
        <footer id="contact" className="bg-white mt-20 text-[#5A352C] py-12 flex flex-col items-center">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-4 gap-8">
              <section className='text-center'>
                <h3 className="text-2xl font-bold text-[#5A352C] mb-4">🌿 สลาลันสุข</h3>
                <p className="text-gray-400">
                  ร้านนวดไทยแท้ เพื่อสุขภาพและความผ่อนคลายที่ดีที่สุด
                </p>
              </section>
              
              <section>
                <h4 className="text-lg font-semibold mb-4">บริการ</h4>
                <nav>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">นวดไทย</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">นวดเท้า</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">นวดสมุนไพร</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">แพ็คเกจ</a></li>
                  </ul>
                </nav>
              </section>
              
              <section>
                <h4 className="text-lg font-semibold mb-4">ข้อมูลร้าน</h4>
                <nav>
                  <ul className="space-y-2 text-gray-400">
                    <li><a href="#" className="hover:text-white transition-colors">เกี่ยวกับเรา</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">ช่างนวด</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">ข่าวสาร</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">ติดต่อเรา</a></li>
                  </ul>
                </nav>
              </section>
              
              <section>
                <h4 className="text-lg font-semibold mb-4">ติดต่อ</h4>
                <address className="not-italic">
                  <ul className="space-y-2 text-gray-400">
                    <li>📞 087-673-2013</li>
                    <li>📧 saransukmassage</li>
                    <li>📍 102/50 ถนน ปลายบาง, ซอย สวนผัก 32, ตำบล มหาสวัสดิ์, อำเภอบางกรวย, จังหวัดนนทบุรี 11130</li>
                    <li>🕘 เปิดทุกวัน 10:00-21:00</li>
                  </ul>
                </address>
              </section>
            </div>
            
            <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
              <p>&copy; 2025 สลาลันสุข. สงวนลิขสิทธิ์.</p>
            </div>
          </div>
        </footer>

        {/* Review Modal */}
        {showReviewModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4" role="dialog" aria-modal="true" aria-labelledby="review-modal-title">
            <div className="bg-white rounded-lg max-w-md w-full p-6 relative">
              <button
                onClick={() => setShowReviewModal(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
                aria-label="ปิดหน้าต่างรีวิว"
              >
                <X className="w-6 h-6" />
              </button>
              
              <h3 id="review-modal-title" className="text-2xl font-bold text-gray-900 mb-6">เขียนรีวิว</h3>
            
              {/* Star Rating */}
              <fieldset className="mb-6">
                <legend className="block text-sm font-medium text-gray-700 mb-2">
                  ให้คะแนน (1-5 ดาว)
                </legend>
                <div className="flex gap-1" role="radiogroup" aria-label="ให้คะแนนดาว">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      onMouseEnter={() => setHoverRating(star)}
                      onMouseLeave={() => setHoverRating(0)}
                      className="focus:outline-none"
                      role="radio"
                      aria-checked={rating === star}
                      aria-label={`ให้คะแนน ${star} ดาว`}
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= (hoverRating || rating)
                            ? 'text-yellow-400 fill-current'
                            : 'text-gray-300'
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </fieldset>

              {/* Name Input */}
              <div className="mb-6">
                <label htmlFor="reviewer-name" className="block text-sm font-medium text-gray-700 mb-2">
                  ชื่อ
                </label>
                <input
                  id="reviewer-name"
                  type="text"
                  value={reviewerName}
                  onChange={(e) => setReviewerName(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9f0600] focus:border-transparent"
                  placeholder="ใส่ชื่อของคุณ"
                />
              </div>

              {/* Review Text */}
              <div className="mb-6">
                <label htmlFor="review-text" className="block text-sm font-medium text-gray-700 mb-2">
                  รีวิว
                </label>
                <textarea
                  id="review-text"
                  value={reviewText}
                  onChange={(e) => setReviewText(e.target.value)}
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#9f0600] focus:border-transparent"
                  placeholder="เขียนรีวิวของคุณที่นี่..."
                />
              </div>

              {/* Submit Button */}
              <div className="flex gap-3">
                <button
                  onClick={handleSubmitReview}
                  className="flex-1 bg-[#9f0600]  text-white py-2 px-4 rounded-md font-semibold hover:bg-[#7a0500] transition-colors"
                >
                  ส่งรีวิว
                </button>
                <button
                  onClick={() => setShowReviewModal(false)}
                  className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md font-semibold hover:bg-gray-400 transition-colors"
                >
                  ยกเลิก
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
