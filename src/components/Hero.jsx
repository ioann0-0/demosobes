// imges
import women_and_robat from '../assets/women_and_robat.png';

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

        <div className="w-[334px] h-auto md:w-[420px] md:h-auto">
          <img src={women_and_robat} alt="Hero" className="w-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
