
import women_and_robat from '../assets/women_and_robat.png';
import Avtomatiz from '../assets/Avtomatiz.png';
import Greenscreen from '../assets/Greenscreen.png';
import Kandidat from '../assets/Kandidat.png';
import Ochenka from '../assets/Ochenka.png';
import Doverie from '../assets/Doverie.png';
import Hours from '../assets/Hours.png';
import Likebot from '../assets/Likebot.png';
import Boltik from '../assets/Boltik.png'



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
          <p className="text-[77px] font-[800] md:text-9xl md:text-[175px] from-[#191A1E] md:ml-[-160px] md:mb-[150px] z-0">
            SoBes
          </p>
          <p className="text-[77px] font-[800] md:text-[175px] md:ml-[200px] md:mt-[75px]  text-transparent bg-clip-text bg-cover bg-center bg-[url('/phoneGif.gif')] md:bg-[url('/laptopGif.gif')] z-30  ">
            AI
          </p>
        </div>
        <div className="w-[294px] h-auto md:w-[420px] md:h-auto mt-[-40px] md:mt-[0px] md:ml-[-550px] z-20">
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
// const Hero = () => {
//   return (
//     <section className=" pt-14 pb-20 px-6 justify-between md:px-12 relative ">
      
//       <div className="text-center mb-6">
//         <h2 className="text-2xl md:text-3xl font-medium text-gray-800">
//           Выигрывайте конкуренцию<br />за лучших кандидатов
//         </h2>
//       </div>

//      <div className="flex flex-col md:flex-row items-center justify-center gap-6 max-w-7xl mx-auto relative z-10">
//           {/* SoBes слева */}
//           <p className="text-[90px] md:text-[120px] font-[800] text-gray-900 leading-none">
//             SoBes
//           </p>

//           {/* Фото по центру */}
//           <div className="w-[220px] md:w-[420px] h-auto flex-shrink-0 mt-[-40px]">
//             <img src={women_and_robat} alt="Hero" className="w-full h-auto" />
//           </div>

//           {/* AI справа */}
//           <p className="text-[99px] md:text-[145px] font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-teal-600 leading-none bg-[url('/gifAI.gif')] md:bg-[url('/gifii.gif')]">
//             AI
//           </p>
//       </div>


//       <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-7xl mx-auto">
    
//         {/* Карточка 1 */}
//         <div className="rounded-2xl shadow-md p-6 bg-gradient-to-r from-[#14161E] to-[#2DC86E] text-white">
//           <h3 className="font-bold text-lg mb-4">Скрининг 1 000+ резюме</h3>
//           <div className="text-sm mb-1">Sobes</div>
//           <div className="h-3 rounded-full bg-gray-700 mb-1">
//             <div className="h-full bg-gradient-to-r from-[#97F773] to-[#14E0B5] w-[85%] rounded-full"></div>
//           </div>
//           <div className="text-sm text-right mb-4">8 минут</div>
//           <div className="text-sm mb-1">Рекрутер</div>
//           <div className="h-3 rounded-full bg-[#6c6c8b] mb-1">
//             <div className="h-full bg-[#6c6c8b] w-[22%] rounded-full"></div>
//           </div>
//           <div className="text-sm text-right">8 часов</div>
//           {/* <div className="absolute bottom-4 right-4 text-4xl font-bold text-white">60x</div> */}
//         </div>

//         {/* Карточка 2 */}
//         <div className="rounded-2xl shadow-md p-6 bg-white">
//           <h3 className="font-bold text-lg">Лучшие кандидаты</h3>
//           <p className="text-sm text-gray-500">уже через 1–2 дня</p>
//           <div className="flex items-center mt-4 space-x-2">
//             <img src="/img1.jpg" alt="avatar1" className="w-10 h-10 rounded-full" />
//             <img src="/img2.jpg" alt="avatar2" className="w-10 h-10 rounded-full" />
//             <img src="/img3.jpg" alt="avatar3" className="w-10 h-10 rounded-full" />
//             <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-500 font-bold text-xl">❤</div>
//           </div>
//         </div>

//         {/* Карточка 3 */}
//         <div className="rounded-2xl shadow-md p-6 bg-white flex justify-between items-center">
//           <div>
//             <h3 className="font-bold text-lg">Автоматизация</h3>
//             <p className="text-sm text-gray-500">проведения скрининг-интервью</p>
//           </div>
//           <img src={Boltik} alt="gear" className="w-12 h-12" />
//         </div>

//         {/* Карточка 4 */}
//         <div className="rounded-2xl shadow-md p-6 bg-white">
//           <h3 className="font-bold text-lg">Объективная оценка</h3>
//           <p className="text-sm text-gray-500 mb-4">по заданным параметрам</p>
//           <div className="bg-[#f5f5f5] p-3 rounded-xl flex items-center justify-between">
//             <div className="flex items-center gap-2">
//               <div className="w-8 h-8 bg-gray-300 rounded-full"></div>
//               <div className="bg-white w-28 h-3 rounded-full"></div>
//             </div>
//             <div className="bg-[#4CE395] text-white px-3 py-1 rounded-full text-sm font-medium">Соответствует</div>
//           </div>
//         </div>

//       </div>
//       <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-7xl mx-auto mt-8 px-4">
//         <img src={Doverie} alt="Доверие" className="rounded-2xl shadow-md w-full" />
//         <img src={Hours} alt="Рейтинг" className="rounded-2xl shadow-md w-full" />
//         <img src={Likebot} alt="Экономия времени" className="rounded-2xl shadow-md w-full" />
//       </div>

//       {/* Кнопка */}
//       <div className="flex justify-center mt-10">
//         <button className="bg-black text-white px-8 py-3 rounded-full text-lg hover:opacity-90 transition">
//           Узнать больше
//         </button>
//       </div>
      

//     </section>
//   );
// };


export default Hero;
