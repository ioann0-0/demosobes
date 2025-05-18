import { useState } from 'react';


// imges
import logoSoBes from '../assets/Frame_6960.svg';


// icons
import Button_HR from '../assets/Button_HR.png';
import { HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import letterIcon from '../assets/icons/letterIcon.svg';
import mapIcon from '../assets/icons/mapIcon.svg';


const Header = ({ openForm }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);

  return (
    <header tabIndex="-1" className="fixed top-[10px] flex items-center justify-between gap-[40px] z-60 bg-[#FFFFFF] rounded-[20px] px-[37px] py-[16px]">  
      {/* Логотип */}
      <a href='' >
        <img src={logoSoBes} alt="Logo" className="w-20 md:w-32" />
      </a>

      {/* Навигация для больших экранов */}
      <nav className="hidden md:flex items-center justify-center gap-[4px]">
        <a href="#" className="text-[14px] text-[#090A0D] font-[500] p-[8px]">Возможности</a>
        <a href="#" className="text-[14px] text-[#090A0D] font-[500] p-[8px]">Кейсы</a>
        <a href="#" className="text-[14px] text-[#090A0D] font-[500] p-[8px]">Почему Sobes?</a>
        <a href="#" className="text-[14px] text-[#090A0D] font-[500] p-[8px]">Отзывы</a>
      </nav>

      
      <a href='' className='md:hidden block'>
          <img className='w-[41px] h-[41px]' src={Button_HR} alt="Button HR" />
      </a>
      {/* Разделитель на больших экранах */}
      <div className="w-[2px] h-[40px] bg-[#f2f3f7]"></div>

      {/* Элементы для мобильных устройств */}
      <div className="flex space-x-1">

        {/* Кнопка для открытия меню на мобильных устройствах */}
        <button className="md:hidden text-2xl" onClick={toggleMenu}>
          {menuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>

        {/* Выпадающее меню */}
        <div className={`md:hidden ${menuOpen ? 'block' : 'hidden'} flex-col items-center w-[100%] bg-white p-5 rounded-[20px] space-y-4 absolute top-30 left-0`}>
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
            <button className="text-[14px] text-[#090A0D] font-[500]">
              Войти как HR
            </button>
          </nav>
        </div>

        {/* Кнопки для больших экранов */}
        <div className="hidden md:flex items-center justify-center gap-[20px]">
          <a href='#' className="text-[14px] text-[#090A0D] font-[500]">Войти как HR</a>
          <button onClick={ openForm } className="cursor-pointer text-[14px] text-[#FFF] font-[500] w-[201px] h-[41px] rounded-[12px] bg-[#090A0D]">
            Получить консультацию
          </button>
          <a href=''>
            <img className='w-[41px] h-[41px]' src={Button_HR} alt="Button HR" />
          </a>
        </div>
      </div>
    </header>
  );
}

export default Header;


  