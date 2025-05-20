import women_and_robat from '../assets/women_and_robat.png';

const Hero = () => {
  return (
    <section className=" pt-38 pb-20 px-6 justify-between md:px-12 relative ">
      
      <div className="text-center ">
        <h2 className="text-[21px] md:text-[36px] font-[600] text-[#333333]">
          Выигрывайте конкуренцию<br />за лучших кандидатов
        </h2>
      </div>

      <div className="flex flex-col md:flex-row items-center text-center md:text-left max-w-7xl mx-auto relative z-10">
        <div className='flex  items-center'>
          <p className="relative text-[77px] font-[800] font-inter md:text-[175px] md:right-[200px] md:bottom-[70px] text-[#191A1E] z-0">
            SoBes
          </p>
          <p className="relative text-[77px] font-[800] font-inter md:text-[165px] md:top-[74px] md:right-[10px] text-transparent bg-clip-text bg-cover bg-center bg-[url('/phoneGif.gif')] md:bg-[url('/laptopGif.gif')] z-30">
            AI
          </p>
        </div>
        <div className="w-[294px] h-auto md:w-[420px] md:h-auto mt-[-40px] md:mt-[21px] md:ml-[-538px] z-20">
          <img src={women_and_robat} alt="Hero" className="w-full" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
