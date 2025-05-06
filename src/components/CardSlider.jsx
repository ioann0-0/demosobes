import React, { useState } from 'react';

// img
import LogosComps from '../assets/logosComps.svg';
import KAZTOUR from '../assets/KAZTOUR.svg';
import LB from '../assets/LB.svg';
import Juz40 from '../assets/Juz40.svg';
import AnnaAvatar from '../assets/AnnaAvatar.svg';
import TimyrAvatar from '../assets/TimyrAvatar.svg';
import NargizAvatar from '../assets/NargizAvatar.svg';
import IconLeft from '../assets/icons/IconLeft.svg';
import IconRight from '../assets/icons/IconRight.svg';

const cards = [
  {
    id: 0,
    companyLogo: KAZTOUR,
    companyName: 'Kaztour Fun&Sun',
    text: '“Сервис действительно помог сэкономить время на подборе и повысить его качество благодаря расширению воронки кандидатов.”',
    personName: 'Анна',
    personPosition: 'директор по персоналу',
    avatar: AnnaAvatar,
    result: '25+',
    resultText: 'сотрудников за 2 месяца',
  },
  {
    id: 1,
    companyLogo: Juz40,
    companyName: 'Juz40',
    text: '“Полностью автоматизировали тестирование преподавателей: соискатели проходят онлайн-тест, по результатам которого решается дальнейшее сотрудничество.”',
    personName: 'Наргиз',
    personPosition: 'HR-менеджер',
    avatar: NargizAvatar,
    result: '1 000+',
    resultText: 'специалистов нанято ',
  },
  {
    id: 2,
    companyLogo: LB,
    companyName: 'Ломбард Белый',
    text: '“Эффективно закрываем вакансии массового найма для кассиров и колл-центра, а также специализированные позиции для юристов и разработчиков.”',
    personName: 'Тимур',
    personPosition: 'рекрутер',
    avatar: TimyrAvatar,
    result: '180+',
    resultText: 'кандидатов успешно трудоустроены',
  },
];

const CardSlider = ({ openForm }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const cardWidth = 330;
  const gap = window.innerWidth <= 768 ? 24 : 130; // Уменьшаем gap на мобильных
  const translateX = -(currentIndex * (cardWidth + gap));

  const handlePrev = () => {
    setCurrentIndex((prev) => Math.max(prev - 1, 0));
  };

  const handleNext = () => {
    setCurrentIndex((prev) =>
      Math.min(prev + 1, cards.length - 1)
    );
  };

  return (
    <section className='flex flex-col md:flex-row w-[343px] md:w-[1080px] h-[750px] md:h-[560px] gap-[40px] md:gap-[107px] mt-[75px] md:mt-[160px] overflow-visible'>
      <div className='flex flex-col gap-[40px] '>
        <img className='w-[241px] md:w-[265px] h-auto' src={LogosComps} alt="LogosComps" />
        <p className='text-[28px] md:text-[48px] text-[#191A1E] font-[800]'>
          Результаты наших клиентов
        </p>
        <button onClick={openForm} className='hidden md:flex w-[155px] h-[70px] bg-[#090A0D] text-[16px] text-[#FFFFFF] font-[500] p-[24px] rounded-[24px] items-center justify-center hover:opacity-65 transition'>
          Хочу так же
        </button>
      </div>

      <div className='flex flex-col md:w-[600px] h-[550px] relative overflow-hidden'>
        <div
          className='flex transition-transform duration-500 ease-in-out gap-[24px]'
          style={{
            transform: `translateX(${translateX}px)`,
            width: `${cards.length * (cardWidth + gap)}px`,
          }}
        >
          {cards.map((card) => (
            <div
              key={card.id}
              className='flex-shrink-0 flex flex-col gap-[20px] md:gap-[32px] p-[24px] w-[330px] md:w-[441px] h-[432px] md:h-[465px] rounded-[24px] bg-[#FFFFFF] border-2 border-[#F2F2F2]'
            >
              <div className='flex flex-col md:flex-row md:items-center gap-[16px] md:gap-[30px]'>
                <img className='w-[48px] md:w-[74px] h-auto' src={card.companyLogo} alt={card.companyName} />
                <p className='text-[16px] md:text-[21px] text-[#191A1E] font-[700]'>{card.companyName}</p>
              </div>
              <p className='text-[14px] md:text-[16px] text-[#191A1E] font-[400]'>{card.text}</p>
              <div className='flex items-center'>
                <img className='w-[40px] md:w-[40px] h-auto mr-[16px]' src={card.avatar} alt={card.personName} />
                <div>
                  <p className='text-[14px] md:text-[14px] text-[#191A1E] font-[600]'>{card.personName}</p>
                  <p className='text-[14px] md:text-[14px] text-[#667085] font-[400]'>{card.personPosition}</p>
                </div>
              </div>
              <hr className='border-[1px] border-[#EAECEF]' />
              <div>
                <p className='text-[36px] md:text-[36px] text-[#191A1E] font-[700]'>{card.result}</p>
                <p className='text-[14px] md:text-[16px] text-[#101828] font-[500]'>{card.resultText}</p>
              </div>
            </div>
          ))}
        </div>

        <div className='flex justify-end md:justify-center h-auto mt-[24px]'>
          <div className='flex w-[106px] md:w-[106px] h-[57px] md:h-[57px] bg-[#EAECF2] gap-[8px] p-[8px] rounded-[30px]'>
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className='flex items-center justify-center w-[41px] h-[41px] bg-[#FFFFFF] rounded-full disabled:opacity-50 hover:bg-gray-100 hover:shadow cursor-pointer transition'
            >
              <img className='w-[11px] h-auto' src={IconLeft} alt="Left" />
            </button>
            <button
              onClick={handleNext}
              disabled={currentIndex === cards.length - 1}
              className='flex items-center justify-center w-[41px] h-[41px] bg-[#FFFFFF] rounded-full disabled:opacity-50 hover:bg-gray-100 hover:shadow cursor-pointer transition'
            >
              <img className='w-[11px] h-auto' src={IconRight} alt="Right" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CardSlider;
