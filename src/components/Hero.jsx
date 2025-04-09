
import { FaHandHolding } from 'react-icons/fa';
import heroImg from '../assets/devka.png';
import GifII from '../assets/gifAI.gif'
import Nogif from '../assets/Nogif.svg'
import IIdevka from '../assets/IIdevka.png'

const Hero = () => {
  return (
    <section className=" pt-24  pb-20 px-6 md:px-12 relative overflow-hidden">
      
      <div className="text-center mb-8">
        <h2 className="text-2xl md:text-4xl font-medium text-gray-800">
          Выигрывайте конкуренцию<br />за лучших кандидатов
        </h2>
      </div>

      
      <div className="flex flex-col md:flex-row items-center justify-center text-center md:text-left max-w-7xl mx-auto relative z-10">
        
        <div className="text-6xl md:text-9xl font-bold text-gray-900 mb-6 md:mb-9 md:mr-1">
          SoBes
        </div>

        
        <div className="relative w-[300px] md:w-[400px]">
            {/* ИИ-девушка на заднем плане */}
            <img
                src={IIdevka}
                alt="AI girl"
                className="absolute top-[5px] left-[155px] w-full z-0"
            />

            {/* Обычная девушка — поверх */}
            <img
                src={heroImg}
                alt="Real girl"
                className="relative w-full z-10"
            />
        </div>


        
        <div className="relative w-[170px] md:w-[210px]">
            {/* Гифка */}
            <img  src={Nogif}
                alt="AI letters"
                className="absolute top-0 right-0 w-full mix-blend-multiply z-10 pointer-events-none"/>

            {/* AI буквы поверх гифки */}
            <img
                src={GifII} alt="gif" className="w-[300px] "
            />
        </div>

      </div>

     
    </section>
  );
};

export default Hero;
