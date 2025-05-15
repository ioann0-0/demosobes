import myVideo from '../assets/video.mp4';
import Vector from '../assets/Vector_4.png';
import laptop from '../assets/icons/laptop.png'
import tools from '../assets/icons/tools.png'

const Block_6 = ({ openForm }) => {
    return (
        <section className="flex flex-col items-center justify-center w-[343px] md:w-[1080px] h-[835px] md:h-[753px] gap-[40px] mb-[180px] mt-[100px] md:mt-[110px]">
            <div className="flex flex-col">
                <p className='text-[28px] md:text-[48px] font-[800] text-[#191A1E] text-center'>Доступ без ограничений</p>
                <p className='text-[21px] md:text-[24px] font-[600] text-[#191A1E] text-center'>на все функции AI-скрининга</p>
            </div>
            <div className='flex items-center justify-center'>
                <video className="w-[370px] md:w-[601px] h-[190px] md:h-[451px] z-20" autoPlay loop muted>
                    <source src={myVideo} type="video/mp4" />
                </video>
                <img className='absolute w-[290px] md:w-[529px] h-[145px] md:h-[268px] z-30 opacity-30' src={Vector} alt="Vector" />
                <div className='absolute w-[370px] md:w-[601px] h-[190px] md:h-[451px] z-20 bg-[#f2f3f7] opacity-90'></div>
            </div>
            <div className='flex flex-col md:flex-row gap-[16px] md:mt-[-30px]'>
                <div className='flex flex-col w-[343px] md:w-[532px] h-[187px] md:h-[221px] p-[24px] md:p-[44px] rounded-[24px] md:rounded-[32px] gap-[12px] md:gap-[24px] bg-[#fff]'>
                    <img className='w-[45px] h-[45px]' src={laptop} alt="laptop" />
                    <div className='flex flex-col gap-[8px]'>
                        <p className='text-[16px] md:text-[21px] font-[700] text-[#191A1E]'>Консультации онлайн</p>
                        <p className='text-[14px] md:text-[16px] font-[400] text-[#667085]'>Любые вопросы в режиме реального времени</p>
                    </div>
                </div>
                <div className='flex flex-col w-[343px] md:w-[532px] h-[187px] md:h-[221px] p-[24px] md:p-[44px] rounded-[24px] md:rounded-[32px] gap-[12px] md:gap-[24px] bg-[#fff]'>
                    <img className='w-[45px] h-[45px]' src={tools} alt="tools" />
                    <div className='flex flex-col gap-[8px]'>
                        <p className='text-[16px] md:text-[21px] font-[700] text-[#191A1E]'>Техническая поддержка</p>
                        <p className='text-[14px] md:text-[16px] font-[400] text-[#667085]'>Регулярный аудит и улучшение алгоритмов</p>
                    </div>
                </div>
            </div>
            <button onClick={openForm} className='cursor-pointer w-[265px] h-[70px] rounded-[24px] p-[24px] text-center text-[18px] text-[#fff] font-[500] bg-[#090A0D]'>Получить консультацию</button>
        </section>
    )
}

export default Block_6