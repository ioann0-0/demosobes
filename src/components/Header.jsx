// import { FaWhatsapp } from 'react-icons/fa';
// import logoSoBes from '../assets/Frame_6960.svg';
// import Button_HR from '../assets/Button_HR.png';

// const Header = () => {
//     return (
//       <header className=" mt-4 left-0 w-[80%] h-24 z-50 bg-white px-10 py-5 flex justify-between items-center rounded-[20px]">
//         <a href=''><img src={logoSoBes}></img></a>
//         <nav className="space-x-6 hidden md:block">
//           <a href="#" className="scheme-dark hover:text-black">Возможности</a>
//           <a href="#" className="scheme-dark hover:text-black">Кейсы</a>
//           <a href="#" className="scheme-dark hover:text-black">Почему Sobes?</a>
//           <a href="#" className="scheme-dark hover:text-black">Отзывы</a>
//         </nav>
//         <div className='w-[3px] h-[80%] bg-[#f2f3f7] '></div>
//         <div className="flex space-x-6">
//           <button className="text-gray-700">Войти как HR</button>
//           <button className="bg-black text-white px-3 py-2 rounded-[12px] hover:bg-black-600 transition">
//             Получить консультацию
//           </button>
//           <a href=''><img className='' src={Button_HR}></img> </a>
//         </div>
//       </header>
//     )
//   }
  
//   export default Header

// react lib
import { useState } from 'react';


// imges
import logoSoBes from '../assets/Frame_6960.svg';


// icons
import Button_HR from '../assets/Button_HR.png';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import letterIcon from '../assets/icons/letterIcon.svg';
import mapIcon from '../assets/icons/mapIcon.svg';


const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header className="mt-4 left-0 w-[80%]  h-24 z-50 bg-white px-10 py-5 flex justify-between items-center rounded-[20px]">
      {/* Логотип */}
      <a href='' >
        <img src={logoSoBes} alt="Logo" className="w-20 md:w-32" />
      </a>

      {/* Навигация для больших экранов */}
      <nav className="space-x-6 hidden md:flex">
        <a href="#" className="scheme-dark hover:text-black">Возможности</a>
        <a href="#" className="scheme-dark hover:text-black">Кейсы</a>
        <a href="#" className="scheme-dark hover:text-black">Почему Sobes?</a>
        <a href="#" className="scheme-dark hover:text-black">Отзывы</a>
      </nav>

      
      <a href='' className='md:hidden block'>
          <img className='' src={Button_HR} alt="Button HR" />
      </a>
      {/* Разделитель на больших экранах */}
      <div className="w-[3px] h-[80%] bg-[#f2f3f7]"></div>

      {/* Элементы для мобильных устройств */}
      <div className="flex space-x-6">

        {/* Кнопка для открытия меню на мобильных устройствах */}
        <button className="md:hidden text-2xl" onClick={toggleMenu}>
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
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
            <div className='w-full h-[2px] my-16 bg-[#f2f3f7]'></div>

            {/* Контактные данные */}
            <div className='flex justify-center flex-col gap-2 mb-16'>
              <div className='flex  items-center'>
                <img className='mr-2' src={letterIcon} alt="" />
                <span>info@sobes.kz</span>
              </div>
              <div className='flex  items-center'>
                <img className='mr-2' src={mapIcon} alt="" />
                <span className='text-[14px]'>г. Алматы,ул.Байтурсынова, д.78Б, нп. 58</span>
              </div>
            </div>

            {/* Кнопка Получить консультацию */}
            <button className="bg-black text-white px-3 py-2 rounded-[12px] hover:bg-black-600 transition">
              Получить консультацию
            </button>

            {/* Кнопка Войти как HR с нужным фоном и размерами */}
            <button className="bg-[#f7f8fb] text-gray-700 px-3 py-2 rounded-[12px] w-full hover:bg-[#e4e7ec] transition">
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


  