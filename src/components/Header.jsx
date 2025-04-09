// import { FaWhatsapp } from 'react-icons/fa';
// import logoSoBes from '../assets/Frame_6960.svg';
// import whatsapp from '../assets/Iconwh.svg';

// const Header = () => {
//     return (
//       <header className="flex justify-center items-start px-20 py-5 bg-white shadow-md fixed top-3 left-1/4 transform -translate-x-1/6">
//         <a href=''><img src={logoSoBes}></img></a>
//         <nav className="space-x-4 hidden md:block">
//           <a href="#" className="text-gray-700 hover:text-black">Возможности</a>
//           <a href="#" className="text-gray-700 hover:text-black">Кейсы</a>
//           <a href="#" className="text-gray-700 hover:text-black">Почему Sobes?</a>
//           <a href="#" className="text-gray-700 hover:text-black">Отзывы</a>
//         </nav>
//         <div className="space-x-4">
//           <button className="text-gray-700">Войти как HR</button>
//           <button className="bg-black text-white px-3 py-1,5 rounded-full hover:bg-black-600 transition">
//             Получить консультацию
//           </button>

//         </div>
//         <div className="absolute top-6 right-6 md:top-4 md:right-8 z-22">
//                 <a> <img src={whatsapp}></img> </a>
//             </div>
//       </header>
//     )
//   }
  
//   export default Header
  
import { useState } from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import logoSoBes from '../assets/Frame_6960.svg';
import Button_HR from '../assets/Button_HR.png';

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="mt-4 left-0 w-[80%] h-24 z-50 bg-white px-10 py-5 flex justify-between items-center rounded-[20px]">
      {/* Логотип */}
      <a href=''>
        <img src={logoSoBes} alt="Logo" className="w-32 md:w-auto" />
      </a>

      {/* Навигация для больших экранов */}
      <nav className="space-x-6 hidden md:flex">
        <a href="#" className="font-medium text-black">Возможности</a>
        <a href="#" className="font-medium text-black">Кейсы</a>
        <a href="#" className="font-medium text-black">Почему Sobes?</a>
        <a href="#" className="font-medium text-black">Отзывы</a>
      </nav>

      {/* Разделитель на больших экранах */}
      <a href=''>
          <img className='' src={Button_HR} alt="Button HR" />
        </a>
      <div className="w-[3px] h-[80%] bg-[#f2f3f7]"></div>

      {/* Элементы для мобильных устройств */}
      <div className="flex space-x-6">

        {/* Кнопка для открытия меню на мобильных устройствах */}
        <button className="md:hidden text-xl" onClick={toggleMenu}>
          &#9776; {/* Иконка гамбургера */}
        </button>

        {/* Выпадающее меню */}
        <div className={`md:hidden ${menuOpen ? 'block' : 'hidden'} flex-col items-center w-[80%] bg-white p-5 rounded-[20px] space-y-4 absolute top-30 left-11`}>
          <nav className="flex flex-col space-y-4">
            <a href="#" className="scheme-dark hover:text-black">Возможности</a>
            <a href="#" className="scheme-dark hover:text-black">Кейсы</a>
            <a href="#" className="scheme-dark hover:text-black">Почему Sobes?</a>
            <a href="#" className="scheme-dark hover:text-black">Отзывы</a>
            <a href="#" className="scheme-dark hover:text-black">О нас</a>
            <a href="#" className="scheme-dark hover:text-black">Наши кейсы</a>
            <a href="#" className="scheme-dark hover:text-black">Рефереальная программа</a>
            <a href="#" className="scheme-dark hover:text-black">Персональный HR эксперт</a>
            
            {/* Разделитель */}
            <div></div>

            {/* Кнопка Получить консультацию */}
            <button className="bg-black text-white px-3 py-2 rounded-[12px] hover:bg-black-600 transition">
              Получить консультацию
            </button>

            {/* Кнопка Войти как HR с нужным фоном и размерами */}
            <button className="bg-[#f7f8fb] text-black-900 px-3 py-2 rounded-[12px] w-full hover:bg-[#e4e7ec] transition">
              Войти как HR
            </button>
          </nav>
        </div>


        {/* Кнопки для больших экранов */}
        <div className="hidden md:flex space-x-6">
          <button className="text-gray-700">Войти как HR</button>
          <button className="bg-black text-white px-3 py-2 rounded-[12px] hover:bg-black-600 transition">
            Получить консультацию
          </button>
          <a href=''>
            <img className='' src={Button_HR} alt="Button HR" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;


  