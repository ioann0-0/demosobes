
import women_and_robat from '../assets/women_and_robat.png';
import Avtomatiz from '../assets/Avtomatiz.png';
import Greenscreen from '../assets/Greenscreen.png';
import Kandidat from '../assets/Kandidat.png';
import Ochenka from '../assets/Ochenka.png';
import Doverie from '../assets/Doverie.png';
import Hours from '../assets/Hours.png';
import Likebot from '../assets/Likebot.png';



const Hero = () => {
  return (
    <section className=" pt-14 pb-20 px-6 justify-between md:px-12 relative ">
      
      <div className="text-center mb-6">
        <h2 className="text-2xl md:text-3xl font-medium text-gray-800">
          Выигрывайте конкуренцию<br />за лучших кандидатов
        </h2>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left max-w-7xl mx-auto relative z-10">
        <div className='flex  items-center'>
          <p className="text-[77px] md:text-9xl font-[800] size-[175px] text-gray-900">
            SoBes
          </p>
          <p className="text-[76px] md:text-8xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-600 ">
            AI
          </p>
        </div>

        <div className="w-[294px] h-auto md:w-[420px] md:h-auto">
          <img src={women_and_robat} alt="Hero" className="w-full" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-7xl mx-auto mt-12 px-4">
        <img src={Greenscreen} alt="Скрининг" className="rounded-2xl shadow-md w-full" />
        <img src={Kandidat} alt="Лучшие кандидаты" className="rounded-2xl shadow-md w-full" />
        <img src={Avtomatiz} alt="Автоматизация" className="rounded-2xl shadow-md w-full" />
        <img src={Ochenka} alt="Оценка" className="rounded-2xl shadow-md w-full -mt-16" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto mt-8 px-4">
        <img src={Doverie} alt="Доверие" className="rounded-2xl shadow-md w-full " />
        <img src={Likebot} alt="Рейтинг" className="rounded-2xl shadow-md w-full " />
        <img src={Hours} alt="Экономия времени" className="rounded-2xl shadow-md w-full" />
      </div>

      {/* Кнопка */}
      <div className="flex justify-center mt-10">
        <button className="bg-black text-white px-8 py-3 rounded-full text-lg hover:opacity-90 transition">
          Узнать больше
        </button>
      </div>
      

    </section>
  );
};

export default Hero;
