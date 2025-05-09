import { useState } from "react";
import '../index.css';
import img1 from '../assets/img1.png';
import img2 from '../assets/img2.png';
import img3 from '../assets/img3.png';
import img4 from '../assets/img4.png';
import CRM from '../assets/CRM.png';
import CRM_2 from '../assets/CRM_2.png';
import upAcardion from '../assets/upAcardion.png';
import downAcardion from '../assets/downAcardion.png';

const Block_7 = ({ openForm }) => {
    const [activeIndex, setActiveIndex] = useState(0);
    const [openSections, setOpenSections] = useState({
        section1: true,
        section2: true,
        section3: true,
        section4: true,
        section5: true,
    });
    const [activeButtons, setActiveButtons] = useState({
        section1: 'first',
        section4: 'first',
    });
    const [imageSrc1, setImageSrc1] = useState(img1);
    const [imageSrc2, setImageSrc2] = useState(img3);
    
    const handleClick1 = (img, status, sectionId) => {
        setImageSrc1(img);
        setActiveButtons(prev => ({ ...prev, [sectionId]: status }));
      
        const btn1 = document.getElementById('btn1');
        const btn2 = document.getElementById('btn2');
      
        btn1.classList.remove('translate-x-left', 'translate-x-right');
        btn2.classList.remove('translate-x-left', 'translate-x-right');
      
        if (status === 'second') {
          btn1.classList.add('translate-x-left');
          btn2.classList.add('translate-x-left');
        } else if (status === 'first') {
          btn1.classList.add('translate-x-right');
          btn2.classList.add('translate-x-right');
        }
    };
    
    const handleClick2 = (img, status, sectionId) => {
        setImageSrc2(img);
        setActiveButtons(prev => ({ ...prev, [sectionId]: status }));
      
        const btn3 = document.getElementById('btn3');
        const btn4 = document.getElementById('btn4');
      
        btn3.classList.remove('translate-x-left_2', 'translate-x-right_2');
        btn4.classList.remove('translate-x-left_2', 'translate-x-right_2');
      
        if (status === 'second') {
          btn3.classList.add('translate-x-left_2');
          btn4.classList.add('translate-x-left_2');
        } else if (status === 'first') {
          btn3.classList.add('translate-x-right_2');
          btn4.classList.add('translate-x-right_2');
        }
    };

    const links = [
        { id: 1, label: "Чат-бот", href: "#section1" },
        { id: 2, label: "Скрининг резюме", href: "#section2" },
        { id: 3, label: "Видео-интервью", href: "#section3" },
        { id: 4, label: "CRM система", href: "#section4" },
        { id: 5, label: "Список кандидатов", href: "#section5" },
    ];

    const toggleSection = (sectionId) => {
        setOpenSections((prev) => ({
          ...prev,
          [sectionId]: !prev[sectionId],
        }));
    };

    const handleLinkClick = (e, index, href) => {
        e.preventDefault();
        setActiveIndex(index);
        
        const targetId = href.substring(1); // Убираем # из href
        const targetElement = document.getElementById(targetId);
        if (targetElement) {
            const headerHeight = 96; // Высота header (h-24 = 96px)
            const headerTopMargin = 16; // mt-4 = 16px
            const stickyBlockOffset = 16; // Дополнительный отступ между header и "Решения SoBes"
            const stickyBlockHeight = 121; // Высота блока "Решения SoBes" (заголовок + кнопки + gap)
            const sectionOffset = 8; // Уменьшенный отступ между фиксированным блоком и секцией
            const totalOffset = headerHeight + headerTopMargin + stickyBlockOffset + stickyBlockHeight + sectionOffset;
            
            const elementPosition = targetElement.getBoundingClientRect().top + window.scrollY;
            const offsetPosition = elementPosition - totalOffset;

            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth',
            });
        }
    };

    return (
        <section className="flex flex-col w-[343px] md:w-[1080px] h-auto md:h-[3258px] pb-[20px] mx-auto">
            <div className="flex flex-col gap-[24px] md:sticky md:top-[112px] md:mt-[16px] md:z-10 md:bg-[#f2f3f7]">
                <p className="text-[28px] md:text-[48px] font-[800] mb-[40px] md:mb-[0] text-[#191A1E]">Решения SoBes</p>
                <div className="hidden md:flex w-[1080px] h-[49px] justify-between">
                    {links.map((link, index) => (
                        <a 
                            key={link.id} 
                            href={link.href}
                            onClick={(e) => handleLinkClick(e, index, link.href)}
                            className={`w-[209px] h-[49px] px-[24px] py-[16px] text-[14px] rounded-[56px] text-center ${
                                activeIndex === index ? "bg-[#1F1F1F] text-[#FFFFFF]" : "bg-[] text-[#191A1E]"
                            }`}>
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className="w-full md:pt-[60px]">
                <div className="flex flex-col gap-[18px]">
                    <div>
                        <button
                            id="section1"
                            onClick={() => toggleSection('section1')}
                            className={`w-[343px] h-auto text-left p-[24px] rounded-t-[24px] flex justify-between items-center bg-[#fff] ${openSections['section1'] ? 'rounded-t-[24px]' : 'rounded-[24px]'}`}
                        >
                            <span className="text-[14px] font-[600] text-[#191A1E]">Чат-бот</span>
                            <img className="w-[13.36px] h-[7.69px]" src={openSections['section1'] ? upAcardion : downAcardion} alt="Аккордеон" />
                        </button>
                        {openSections['section1'] && (
                            <div className='flex flex-col gap-[24px] w-[343px] px-[24px] pb-[24px] bg-[#fff] rounded-b-[24px] overflow-hidden flex-nowrap'>
                                <div className="flex flex-col gap-[16px]">
                                    <p className="text-[16px] text-[#191A1E] font-[700]">AI-бот для коммуникации<br /> и оценки кандидатов.</p>
                                    <p className="text-[14px] text-[#667085] font-[400]">Чат-бот общается с кандидатами, имитируя работу “живого” рекрутера</p>
                                </div>
                                <div className="flex flex-row w-[482px] h-[40.77px] gap-[3.89px] overflow-x-auto scrollbar-hide scroll-smooth">
                                    <button
                                        onClick={() => handleClick1(img1,'first', 'section1')}
                                        id="btn1"
                                        className="py-[8px] px-[20px] rounded-[41px] border-[1px] border-[#E4E6F0] relative overflow-hidden bg-white group whitespace-nowrap shrink-0">
                                        <span className={`relative text-[14px] font-[600] z-10 ${activeButtons['section1'] === 'first' ? 'text-[#191A1E]' : 'text-[#667085]'}`}>Приветственное сообщение</span>
                                        <span className="absolute left-0 top-0 h-full w-0 bg-[#F2F3F7] transition-all duration-500 group-hover:w-full"></span>
                                    </button>
                                    <button
                                        onClick={() => handleClick1(img2, 'second', 'section1')}
                                        id="btn2"
                                        className="py-[8px] px-[20px] rounded-[41px] border-[1px] border-[#E4E6F0] relative overflow-hidden bg-white group whitespace-nowrap shrink-0">
                                        <span className={`relative text-[14px] font-[600] z-10 ${activeButtons['section1'] === 'second' ? 'text-[#191A1E]' : 'text-[#667085]'}`}>Ответы на любые вопросы</span>
                                        <span className="absolute left-0 top-0 h-full w-0 bg-[#F2F3F7] transition-all duration-500 group-hover:w-full"></span>
                                    </button>
                                </div>
                                <img src={imageSrc1} alt="Картинка" className="w-full rounded-[24px]" />
                            </div>
                        )}
                    </div>
                    <div>
                        <button
                            id="section2"
                            onClick={() => toggleSection('section2')}
                            className={`w-[343px] h-auto text-left p-[24px] rounded-t-[24px] flex justify-between items-center bg-[#fff] ${openSections['section2'] ? 'rounded-t-[24px]' : 'rounded-[24px]'}`}
                        >
                            <span className="text-[14px] font-[600] text-[#191A1E]">Скрининг резюме</span>
                            <img className="w-[13.36px] h-[7.69px]" src={openSections['section2'] ? upAcardion : downAcardion} alt="Аккордеон" />
                        </button>
                        {openSections['section2'] && (
                            <div className='flex flex-col gap-[24px] w-[343px] px-[24px] pb-[24px] bg-[#fff] rounded-b-[24px] overflow-hidden flex-nowrap'>
                                <div className="flex flex-col gap-[16px]">
                                    <p className="text-[16px] text-[#191A1E] font-[700]">Автоматический скрининг<br /> резюме с помощью AI</p>
                                    <p className="text-[14px] text-[#667085] font-[400]">Ваш персональный менеджер поможет с настройкой системы и ответит на все вопросы. Он проведет вас через все этапы, разберет сложные моменты и обеспечит комфортную работу с платформой.</p>
                                </div>
                                <img src={CRM} alt="Картинка" className="w-full rounded-[24px]" />
                            </div>
                        )}
                    </div>
                    <div>
                        <button
                            id="section3"
                            onClick={() => toggleSection('section3')}
                            className={`w-[343px] h-auto text-left p-[24px] rounded-t-[24px] flex justify-between items-center bg-[#fff] ${openSections['section3'] ? 'rounded-t-[24px]' : 'rounded-[24px]'}`}
                        >
                            <span className="text-[14px] font-[600] text-[#191A1E]">Видео-интервью</span>
                            <img className="w-[13.36px] h-[7.69px]" src={openSections['section3'] ? upAcardion : downAcardion} alt="Аккордеон" />
                        </button>
                        {openSections['section3'] && (
                            <div className='flex flex-col gap-[24px] w-[343px] px-[24px] pb-[24px] bg-[#fff] rounded-b-[24px] overflow-hidden flex-nowrap'>
                                <div className="flex flex-col gap-[16px]">
                                    <p className="text-[16px] text-[#191A1E] font-[700]">Видео-интервью с помощью искусственного интеллекта</p>
                                    <p className="text-[14px] text-[#667085] font-[400]">ИИ анализирует видео-интервью, аудио-ответы, загруженные документы и тесты, помогая объективно оценить квалификацию соискателей</p>
                                </div>
                                <img src={CRM_2} alt="Картинка" className="w-full rounded-[24px]" />
                            </div>
                        )}
                    </div>
                    <div>
                        <button
                            id="section4"
                            onClick={() => toggleSection('section4')}
                            className={`w-[343px] h-auto text-left p-[24px] rounded-t-[24px] flex justify-between items-center bg-[#fff] ${openSections['section4'] ? 'rounded-t-[24px]' : 'rounded-[24px]'}`}
                        >
                            <span className="text-[14px] font-[600] text-[#191A1E]">CRM система</span>
                            <img className="w-[13.36px] h-[7.69px]" src={openSections['section4'] ? upAcardion : downAcardion} alt="Аккордеон" />
                        </button>
                        {openSections['section4'] && (
                            <div className='flex flex-col gap-[24px] w-[343px] px-[24px] pb-[24px] bg-[#fff] rounded-b-[24px] overflow-hidden flex-nowrap'>
                                <div className="flex flex-col gap-[16px]">
                                    <p className="text-[16px] text-[#191A1E] font-[700]">CRM – удобное управление воронкой найма</p>
                                    <p className="text-[14px] text-[#667085] font-[400]">Множество фильтров позволяет Вам отслеживать прогресс каждого кандидата</p>
                                </div>
                                <div className="flex flex-row w-[482px] h-[40.77px] gap-[3.89px] overflow-x-auto scrollbar-hide scroll-smooth">
                                    <button
                                        onClick={() => handleClick2(img3,'third', 'section4')}
                                        id="btn3"
                                        className="py-[8px] px-[20px] rounded-[41px] border-[1px] border-[#E4E6F0] relative overflow-hidden bg-white group whitespace-nowrap shrink-0">
                                        <span className={`relative text-[14px] font-[600] z-10 ${activeButtons['section4'] === 'third' ? 'text-[#191A1E]' : 'text-[#667085]'}`}>CRM система</span>
                                        <span className="absolute left-0 top-0 h-full w-0 bg-[#F2F3F7] transition-all duration-500 group-hover:w-full"></span>
                                    </button>
                                    <button
                                        onClick={() => handleClick2(img4, 'fourth', 'section4')}
                                        id="btn4"
                                        className="py-[8px] px-[20px] rounded-[41px] border-[1px] border-[#E4E6F0] relative overflow-hidden bg-white group whitespace-nowrap shrink-0">
                                        <span className={`relative text-[14px] font-[600] z-10 ${activeButtons['section4'] === 'fourth' ? 'text-[#191A1E]' : 'text-[#667085]'}`}>Карточка кандидата</span>
                                        <span className="absolute left-0 top-0 h-full w-0 bg-[#F2F3F7] transition-all duration-500 group-hover:w-full"></span>
                                    </button>
                                </div>
                                <img src={imageSrc2} alt="Картинка" className="w-full rounded-[24px]" />
                            </div>
                        )}
                    </div>
                    <div>
                        <button
                            id="section5"
                            onClick={() => toggleSection('section5')}
                            className={`w-[343px] h-auto text-left p-[24px] rounded-t-[24px] flex justify-between items-center bg-[#fff] ${openSections['section5'] ? 'rounded-t-[24px]' : 'rounded-[24px]'}`}
                        >
                            <span className="text-[14px] font-[600] text-[#191A1E]">Список кандидатов</span>
                            <img className="w-[13.36px] h-[7.69px]" src={openSections['section5'] ? upAcardion : downAcardion} alt="Аккордеон" />
                        </button>
                        {openSections['section5'] && (
                            <div className='flex flex-col gap-[24px] w-[343px] px-[24px] pb-[24px] bg-[#fff] rounded-b-[24px] overflow-hidden flex-nowrap'>
                                <div className="flex flex-col gap-[16px]">
                                    <p className="text-[16px] text-[#191A1E] font-[700]">Шорт-лист кандидатов</p>
                                    <p className="text-[14px] text-[#667085] font-[400]">Выбирайте только самых релевантных кандидатов. Система автоматически оценивает и сортирует кандидатов по их соответствию требованиям, статусу и результатам интервью, помогая вам оперативно находить лучших специалистов.</p>
                                </div>
                                <img src={img4} alt="Картинка" className="w-full rounded-[24px]" />
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}

export default Block_7;