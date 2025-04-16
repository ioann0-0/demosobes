import women_and_robat from '../assets/women_and_robat.png';



const Hero = () => {
  return (
    <section className=" pt-14 pb-20 px-6 justify-between md:px-12 relative ">
      
      <div className="text-center ">
        <h2 className="text-[21px] md:text-[36px] font-medium font-inter text-gray-800">
          Выигрывайте конкуренцию<br />за лучших кандидатов
        </h2>
      </div>

      <div className="flex flex-col md:flex-row items-center text-center md:text-left max-w-7xl mx-auto relative z-10">
        <div className='flex  items-center'>
          <p className="text-[77px] font-[900] md:text-9xl md:text-[175px] from-[#191A1E] md:ml-[-160px] md:mb-[150px] z-0">
            SoBes
          </p>
          <p className="text-[77px] font-[800] md:text-[175px] md:ml-[200px] md:mt-[75px]  text-transparent bg-clip-text bg-cover bg-center bg-[url('/phoneGif.gif')] md:bg-[url('/laptopGif.gif')] z-30  ">
            AI
          </p>
        </div>
        <div className="w-[294px] h-auto md:w-[420px] md:h-auto mt-[-40px] md:mt-[0px] md:ml-[-530px] z-20">
          <img src={women_and_robat} alt="Hero" className="w-full" />
        </div>
      </div>

      {/* Кнопка
      <div className="flex justify-center mt-10">
        <button className="bg-black text-white px-8 py-3 rounded-full text-lg hover:opacity-90 transition">
          Узнать больше
        </button>
      </div> */}
      

    </section>
  );
};

export default Hero;
