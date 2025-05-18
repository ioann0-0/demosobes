import funPeople from '../assets/funPeople.png'
import letterIcon from '../assets/icons/letterIcon.svg'
import mapIcon from '../assets/icons/mapIcon.svg'

const Footer = () => {
    return(
        <section className="flex flex-col items-center w-[343px] h-auto md:w-[1080px] mt-[100px]">
            <div className='flex flex-col md:flex-row gap-[16px]'>
                <div 
                className='flex flex-col items-center md:items-start md:justify-center gap-[24px] md:gap-[32px] w-[343px] md:w-[532px] h-auto md:h-[417px] rounded-[24px] md:rounded-[32px] p-[24px] md:p-[56px]'
                style={{
                    background: 'radial-gradient(130.93% 130.16% at 14.19% 135.53%, #98F480 25.85%, #31D887 28.61%, #2A2E3B 70.12%, #191A1E 100%)',
                  }}>
                    <img className='w-[221.14px] h-auto mt-[-50px] md:ml-[235px] md:mt-[-110px]' src={funPeople} alt="funPeople" />
                    <p className='text-[28px] md:text-[36px] text-[#fff] font-[700] md:mt-[-30px]'>HR будущего начинается c SoBes!</p>
                    <p className='text-[14px] md:text-[16px] text-[#fff] font-[400]'>Единственный сервис в Казахстане для проведения автоматизированных онлайн - собеседований</p>
                    <button className='w-[295px] md:w-[153px] h-[51px] rounded-[16px] bg-[#090A0D] text-[16px] text-[#fff] font-[500] p-[10px] cursor-pointer'>Войти как HR</button>
                </div>
                <div className='flex flex-col gap-[8px]'>
                    <div className='flex flex-col gap-[24px] md:gap-[32px] w-[343px] md:w-[532px] h-auto rounded-[24px] md:rounded-[32px] p-[24px] md:p-[44px] bg-[#fff]'>
                        <div className='flex flex-col gap-[16px]'>
                            <a className='text-[14px] text-[#090A0D] font-[500]' href="">О нас</a>
                            <a className='text-[14px] text-[#090A0D] font-[500]' href="">Наши кейсы</a>
                            <a className='text-[14px] text-[#090A0D] font-[500]' href="">Рефереальная программа</a>
                            <a className='text-[14px] text-[#090A0D] font-[500]' href="">Персональный HR эксперт</a>
                        </div>
                        <hr className='h-[1px] bg-[#E4E6F0] border-none' />
                        <div className='flex flex-col gap-[16px]'>
                            <div className='flex gap-[12px]'>
                                <img src={letterIcon} alt="letterIcon" />
                                <p className='text-[14px] text-[#191A1E] font-[400]'>info@sobes.kz</p>
                            </div>
                            <div className='flex gap-[12px]'>
                                <img src={mapIcon} alt="mapIcon" />
                                <p className='text-[14px] text-[#191A1E] font-[400]'>г. Алматы,ул.Байтурсынова, д.78Б, нп. 58</p>
                            </div>
                        </div>
                    </div>
                    <div className='flex flex-col md:flex-row gap-[24px] w-[343px] md:w-[532px] h-auto rounded-[24px] md:rounded-[32px] p-[24px] md:px-[44px] bg-[#fff]'>
                        <a className='text-[14px] text-[#090A0D] font-[500]' href="">Политика конфиденциальности</a>
                        <a className='text-[14px] text-[#090A0D] font-[500]' href="">Правовая информация</a>
                    </div>
                </div>
            </div>
            <p className="text-[14px] text-[#667085] font-[400] mt-[32px] mb-[52px] ">©SoBes, 2025. Все права защищены.</p>
        </section>
    )
}

export default Footer;
