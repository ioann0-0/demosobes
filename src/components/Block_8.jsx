import HR_otdel_HB from '../assets/HR_otdel_HB.png'
import Halyk_bank_logo from '../assets/Halyk_bank_logo.png'

const Block_8 = () => {
    return(
        <section className="flex flex-col gap-[40px] w-[343px] md:w-[1080px] h-auto mt-[100px] md:mt-[180px]">
            <div className="flex flex-col gap-[16px] md:gap-0">
                <p className="text-[21px] md:text-[24px] text-[#191A1E] md:text-[#333333] font-[600] text-center md:text-left">Нам доверяют</p>
                <p className="text-[28px] md:text-[48px] text-[#191A1E] font-[800] text-center md:text-left">корпорации и малый бизнес </p>
            </div>
            <div className='flex flex-col-reverse md:flex-row items-center gap-[24px] md:gap-[61px]'>
                <div className='flex flex-col gap-[32px] w-[343px] md:w-[715px] h-auto p-[24px] md:p-[56px] rounded-[24px] md:rounded-[32px] border-[1px] border-[#F2F2F2] bg-[#FFFFFF]'>
                    <div className='flex flex-col gap-[24px]'>
                        <div className='flex flex-col md:flex-row md:items-center gap-[16px]'>
                            <img className='w-[48px] h-[48px]' src={Halyk_bank_logo} alt="Halyk_bank_logo" />
                            <p className='text-[16px] md:text-[21px] text-[#191A1E] font-[700]'>HR отдел Halyk Bank</p>
                        </div>
                        <p className='text-[14px] md:text-[16px] text-[#667085] md:text-[#191A1E] font-[400]'>Благодаря работе с SoBes трансформировали и автоматизировали процессы найма, за счет чего конверсия подбора сотрудников для массовых позиций улучшилась на 48%. SoBes стал частью нашего масштабного проекта по эволюции в подборе персонала.</p>
                    </div>
                    <div className='flex flex-col gap-[8px]'>
                        <p className='hidden md:block text-[48px] text-[#333333] font-[700]'>на 48%</p>
                        <p className='md:hidden text-[36px] text-[#191A1E] font-[700]'>48%</p>
                        <p className='text-[14px] md:text-[16px] text-[#101828] font-[500]'>улучшилась конверсия найма</p>
                    </div>
                </div>
                <img className='w-[241px] md:w-[304px] h-[241px] md:h-[305.06px]' src={HR_otdel_HB} alt="HR_otdel_HB" />
            </div>
        </section>
    )
}

export default Block_8;
