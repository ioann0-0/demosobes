import { useState } from "react";

const Block_7 = ({ openForm }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    const links = [
      { id: 1, label: "Чат-бот", href: "#section1" },
      { id: 2, label: "Скрининг резюме", href: "#section2" },
      { id: 3, label: "Видео-интервью", href: "#section3" },
      { id: 4, label: "CRM система", href: "#section4" },
      { id: 5, label: "Список кандидатов", href: "#section5" },
    ];

    const [openIndex, setOpenIndex] = useState(null);

    const toggleAccordion = (index) => {
      setOpenIndex(openIndex === index ? null : index);
    };

    return(
        <section className="flex flex-col w-[343px] md:w-[1080px] h-[3433px] md:h-[3258px]">
            <div className="flex flex-col gap-[24px]">
                <p className="text-[28px] md:text-[48px] font-[800] text-[#191A1E]">Решения SoBes</p>
                <div className="hidden md:flex w-[1080px] h-[49px] justify-between">
                    {links.map((link, index) => (
                        <a key={link.id} href={link.href} 
                        onClick={() => setActiveIndex(index)} 
                        className={`w-[209px] h-[49px] px-[24px] py-[16px] text-[14px] rounded-[56px] text-center ${
                            activeIndex === index ? "bg-[#1F1F1F] text-[#FFFFFF]" : "bg-[] text-[#191A1E]"
                        }`}>
                            {link.label}
                        </a>
                    ))}
                </div>
            </div>

            <div className="w-full p-4">
            {/* Десктоп: два блока рядом */}
                <div className="hidden md:flex gap-4">
                    <div className="w-1/2 bg-gray-100 p-4 rounded">Информация 1</div>
                    <div className="w-1/2 bg-gray-100 p-4 rounded">Информация 2</div>
                </div>

                {/* Мобильный: аккордеон */}
                <div className="md:hidden space-y-2">
                    {[1, 2].map((item, index) => (
                    <div key={index} className="border rounded">
                        <button
                        onClick={() => toggleAccordion(index)}
                        className="w-full text-left p-4 font-bold bg-gray-200"
                        >
                        Заголовок {item}
                        </button>
                        {openIndex === index && (
                        <div className="p-4 bg-gray-50">
                            Контент для блока {item}
                        </div>
                        )}
                    </div>
                    ))}
                </div>
            </div>

        </section>
    )
}

export default Block_7