import video1 from '../assets/video1.mp4';
import video2 from '../assets/video2.mp4';
import video3 from '../assets/video3.mp4';
import IconLeft from '../assets/icons/IconLeft.svg';
import IconRight from '../assets/icons/IconRight.svg';
import { useState, useEffect } from 'react';

const VideoSlider = () => {
  const videos = [
    { id: 0, src: video1 },
    { id: 1, src: video2 },
    { id: 2, src: video3 },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const cardWidth = isMobile ? 343 : 350;
  const cardHeight = isMobile ? 'auto' : 629;
  const gap = 16;
  const translateX = -(currentIndex * (cardWidth + gap));

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : prev));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < videos.length - 1 ? prev + 1 : prev));
  };

  return (
    <div className='flex items-center justify-center md:ml-[320px]'>
      <section className="flex flex-col items-center justify-center md:flex-row md:w-[1537px] w-[343px] gap-[40px] md:gap-[198px]">
      {/* Текст */}
      <div className="flex flex-col justify-center w-[343px] md:w-[600px] gap-[20px]">
        <p className="text-[28px] md:text-[48px] text-[#191A1E] font-[800]">Результаты, которые вдохновляют</p>
        <p className="text-[14px] md:text-[18px] text-[#667085] font-[400]">Уже через месяц после внедрения SoBes наши клиенты увеличивают скорость закрытия вакансий и находят идеальных кандидатов</p>
      </div>

      {/* Видео + кнопки */}
      <div className="flex flex-col items-center">
        {/* Слайдер */}
        <div
          className="relative overflow-hidden w-[400px] md:w-[600px]"
        >
          <div
            className="flex transition-transform duration-500 ease-in-out"
            style={{
              transform: `translateX(${translateX}px)`,
              width: `${videos.length * (cardWidth + gap)}px`,
              gap: `${gap}px`,
            }}
          >
            {videos.map((card) => (
              <div
                key={card.id}
                style={{
                  width: `${cardWidth}px`,
                  height: `${cardHeight}px`,
                  borderRadius: isMobile ? '16px' : '32px',
                }}
                className="flex-shrink-0 overflow-hidden"
              >
                <video
                  className="w-full h-full object-cover"
                  style={{ borderRadius: isMobile ? '16px' : '32px' }}
                  controls
                >
                  <source src={card.src} type="video/mp4" />
                </video>
              </div>
            ))}
          </div>
        </div>

        {/* Кнопки под видео */}
        <div className="flex ml-[200px] md:ml-[-125px] mt-6 bg-[#EAECF2] gap-[8px] p-[8px] rounded-[30px]">
          <button
            onClick={handlePrev}
            disabled={currentIndex === 0}
            className="cursor-pointer flex items-center justify-center w-[41px] h-[41px] bg-white rounded-full disabled:opacity-50 "
          >
            <img className="w-[11px]" src={IconLeft} alt="Left" />
          </button>

          <button
            onClick={handleNext}
            disabled={currentIndex === videos.length - 1}
            className="cursor-pointer flex items-center justify-center w-[41px] h-[41px] bg-white rounded-full disabled:opacity-50 "
          >
            <img className="w-[11px]" src={IconRight} alt="Right" />
          </button>
        </div>
      </div>
    </section>
    </div>
    
  );
};

export default VideoSlider;
