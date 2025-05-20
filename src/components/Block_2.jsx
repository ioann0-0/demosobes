// img
import women1 from '../assets/women1.svg';

const Block_2 = () => {
    return (
        <section className="w-[375px] h-[800px] flex flex-col items-center justify-center gap-[40px] md:mt-[100px]">
            <div className="flex flex-col justify-center items-center text-center gap-[40px]">
                <div className='md:w-[714px] flex flex-col gap-[16px]'>
                    <p className="text-[21px] md:text-[24px] font-[600] font-inter md:font-[600] text-[#191A1E]">Первый AI-сервис</p>
                    <p className="text-[28px] md:text-[48px] font-[800] font-inter">двухуровневого скрининга</p>
                </div>
                <p className="text-[16px] md:text-[18px] md:w-[535px] font-[400] text-[#667085] leading-[1.4]">
                    Мы единственная компания в Казахстане, которая успешно запустила
                     систему двухуровневого скрининга на основе 
                     технологии Machine Learning (машинное обучение)
                </p>
            </div>
            <div className='flex flex-col md:flex-row'>
                <div className='hidden md:flex flex-col w-[389px] h-[170px] p-[29px] rounded-[32px] gap-[21px] md:mt-[76px] md:mr-[-50px] md:rotate-[-5deg] bg-[#FFFFFF] z-10'>
                    <div className='flex items-center'>
                        <div className='flex items-center justify-center w-[45px] h-[43px] p-[9px] rounded-[9px] mr-[15px] bg-[linear-gradient(42.95deg,_#FCEBDB_33.29%,_#FFFFFF_104.91%)] border-[1.62px] border-[rgba(242,153,74,0.3)]'>
                            <p className='text-[#F2994A] text-[25px] font-[700]'>B</p>
                        </div>
                        <div>
                            <p className='text-[#191A1E] text-[18px] font-[600]'>Ряд недочетов</p>
                            <p className='text-[#667085] text-[14px] font-[400]'>относительно критериев вакансии</p>
                        </div>
                    </div>
                    <div className='flex items-center'>
                        <div className='flex flex-col gap-[6px]'>
                            <div className='w-[299px] h-[15px] bg-[#F5F5F5] rounded-[13px]'></div>
                            <div className='flex gap-[6px]'>
                                <div className='w-[97px] h-[15px] bg-[#F5F5F5] rounded-[13px]'></div>
                                <div className='w-[146px] h-[15px] bg-[#F5F5F5] rounded-[13px]'></div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col gap-[24px] w-[327px] md:w-[378px] h-[274px] md:h-[330px] p-[24px] md:p-[32px] rounded-[24px] md:rounded-[32px] bg-[#FFFFFF] z-20 shadow-[6.56px_10.65px_27.86px_0px_#C0C1C945,24.59px_44.26px_50.81px_0px_#C0C1C93D,56.55px_99.17px_68.84px_0px_#C0C1C924,99.98px_177.02px_81.14px_0px_#C0C1C90A,155.71px_276.19px_88.51px_0px_#C0C1C903]'>
                    <div className='flex items-center gap-[26px]'>
                        <img className='w-[61px] md:w-[67px] h-auto' src={women1} alt="women1" />
                        <div className='md:w-[250px]'>
                            <p className='text-[13px] md:text-[16px] text-[#667085] font-[400]'>Позиция</p>
                            <p className='text-[17px] md:text-[18px] text-[#191A1E] font-[600]'>Менеджер по продажам</p>
                        </div>
                    </div>
                    <div className='flex flex-col gap-[13px]'>
                        <div className='flex gap-[6.5px]'>
                            <div className='w-[198.6px] md:w-[216px] h-[13px] md:h-[16px] rounded-[11px] md:rounded-[14px] bg-[#F5F5F5]'></div>
                            <div className='w-[74px] md:w-[90px] h-[13px] md:h-[16px] rounded-[11px] md:rounded-[14px] bg-[#F5F5F5]'></div>
                        </div>
                        <div className='flex gap-[6.5px]'>
                            <div className='w-[85.6px] md:w-[104px] h-[13px] md:h-[16px] rounded-[11px] md:rounded-[14px] bg-[#F5F5F5]'></div>
                            <div className='w-[133px] md:w-[162px] h-[13px] md:h-[16px] rounded-[11px] md:rounded-[14px] bg-[#F5F5F5]'></div>
                        </div>
                    </div>
                    <div className='flex items-center w-[279px] md:w-[314px] h-[76px] md:h-[107px] p-[16px] md:p-[22px] rounded-[16px] md:rounded-[22px] bg-[radial-gradient(106.85%_186.82%_at_76.36%_100%,_#6B45F6_25.3%,_rgba(147,121,239,0.5)_100%)] shadow-[0px_60.65px_65.56px_0px_#724FF633]'>
                        <div className='w-[46px] md:w-[51px] h-[42px] md:h-[50px] p-[10px] rounded-[10px] mr-[20px] flex items-center justify-center bg-[linear-gradient(42.95deg,_#EBDCF9_33.29%,_#FFFFFF_104.91%)]'>
                            <p className='text-[26px] md:text-[30px] text-[#9B51E0] font-[700]'>A</p>
                        </div>
                        <div>
                            <p className='text-[17px] md:text-[20px] text-[#FFFFFF] font-[600]'>Соответствует</p>
                            <p className='text-[13px] md:text-[15px] text-[#FFFFFF] font-[400]'>требованиям вакансии</p>
                        </div>
                    </div>
                </div>

                <div className='flex flex-col gap-[24px] p-[21px] md:p-[30px] w-[327px] md:w-[388px] h-[138px] md:h-[170px] md:mt-[76px] md:ml-[-50px] md:rotate-[5deg] bg-[#FFFFFF] rounded-[24px] md:rounded-[32px] z-10 mt-[10px]'>
                    <div className='flex items-center'>
                        <div className='flex items-center justify-center w-[35px] md:w-[46px] h-[34px] md:h-[45px] p-[7px] md:p-[10px] rounded-[7px] md:rounded-[10px] mr-[15px] bg-[linear-gradient(42.95deg,_#DDF5FC_33.29%,_#FFFFFF_104.91%)] border border-[rgba(86,204,242,0.2)]'>
                            <p className='text-[#56CCF2] text-[20px] md:text-[26px] font-[700]'>C</p>
                        </div>
                        <div>
                            <p className='text-[#191A1E] text-[13px] md:text-[15px] font-[600]'>Не соответствует</p>
                            <p className='text-[#667085] text-[10px] md:text-[14px] font-[400]'>требованиям вакансии</p>
                        </div>
                    </div>
                    <div className='flex items-center'>
                        <div className='md:hidden w-[37px] h-[37px] bg-[#F5F5F5] rounded-[100%] mr-[24px]'></div>
                        <div className='flex flex-col gap-[6px]'>
                            <div className='w-[127px] md:w-[300px] h-[12px] md:h-[15px] bg-[#F5F5F5] rounded-[12px] md:rounded-[13px]'></div>
                            <div className='flex gap-[6px]'>
                                <div className='w-[79px] md:w-[97px] h-[12px] md:h-[15px] bg-[#F5F5F5] rounded-[12px] md:rounded-[13px]'></div>
                                <div className='w-[79px] md:w-[146px] h-[12px] md:h-[15px] bg-[#F5F5F5] rounded-[12px] md:rounded-[13px]'></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
0
export default Block_2