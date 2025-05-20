// img
import flesh from '../assets/icons/flash.png'
import shield from '../assets/icons/shield.png'

const Block_5 = ({ openForm }) => {
    return (
        <section className='flex flex-col w-[343px] md:w-[1080px] h-[1048px] md:h-[787px] gap-[16px] items-center mb-[180px]'>
            <div>
                <div className='flex flex-col items-center text-center justify-center gap-[16px] mb-[40px] md:mb-[56px]'>
                    <p className='text-[28px] md:text-[48px] text-[#191A1E] font-[800]'>Всего за 1 день</p>
                    <p className='text-[21px] md:text-[24px] text-[#191A1E] font-[600] w-[303px] md:w-[100%]'>внедрение системы и полная настройка </p>
                </div>
                <div className='flex flex-col-reverse md:flex-row md:items-center justify-between w-[343px] md:w-[1080px] h-[609px] md:h-[370px] p-[14px] md:p-[28px] rounded-[24px] md:rounded-[32px] bg-[#FFFFFF] overflow-hidden'>
                    <div className="flex flex-col gap-[20px] px-[10px] md:w-[385px]">
                        <p className="text-[#191A1E] text-[16px] md:text-[21px] font-[700]">Персональный менеджер</p>
                        <p className="text-[#667085] text-[14px] md:text-[16px] font-[400]">Ваш персональный менеджер поможет с настройкой системы и ответит на все вопросы.
                            Он проведет вас через все этапы, разберет сложные моменты и обеспечит комфортную работу с платформой.</p>
                        <button onClick={openForm} className="w-[295px] md:w-[192px] h-[50px] rounded-[15px] border-[1px] border-[#EAECF0] text-[#090A0D] text-[18px] font-[500] flex items-center justify-center cursor-pointer">Получить помощь</button>
                    </div>

                    <div className='flex flex-col-reverse '>
                        <div className='flex items-center justify-center w-[90px] md:w-[110px] h-[90px] md:h-[110px] rounded-[100%] mt-[-40px] md:ml-[-70px] z-20 bg-[#FFFFFF]'
                        style={{
                            boxShadow: `
                            -1.64px 2.45px 7.36px 0px #B4B8C529,
                            -5.73px 11.45px 13.09px 0px #B4B8C524,
                            -12.27px 25.36px 17.18px 0px #B4B8C514,
                            -22.09px 45.82px 20.45px 0px #B4B8C505,
                            -34.36px 71.18px 22.09px 0px #B4B8C500 `}}>
                            <div className='flex items-center justify-center w-[51.24px] md:w-[61px] h-[52.5px] md:h-[62.5px] z-20 bg-[url("./vector.svg")] md:bg-[url("./vector_lp.svg")]'>
                                <div className="flex w-[16.18px] md:w-[19.26px] h-[15.75px] md:h-[18.75px] rounded-[100%] z-20 bg-[#FFFFFF]">
                                    <div className="w-[5.39px] md:w-[6.42px] h-[5.25px] md:h-[6.25px] ml-[1.5px] md:ml-[2px] mt-[1px] md:mt-[1.5px] z-20 bg-[url('./Vector_2.svg')]"></div>
                                </div>
                            </div>
                        </div>
                        <div className='w-[283px] md:w-[532px] h-[274px] md:h-[314px] ml-[20px] md:mr-[-30px] mt-[20px] md:mb-[-110px] z-[10] bg-[url("./laptop_phone.svg")] md:bg-[url("./laptop_lp.svg")]'></div>
                    </div>
                </div>
            </div>
            <div className='flex flex-row flex-wrap w-[343px] md:w-[1080px] gap-[16px]'>
                <div className='flex flex-col justify-center w-[343px] md:w-[532px] h-[195px] md:h-[242px] p-[24px] md:p-[44px] rounded-[24px] md:rounded-[32px] gap-[24px] bg-[#FFFFFF]'>
                    <img className='w-[45px] h-[45px]' src={flesh} alt="flesh" />
                    <div className='flex flex-col gap-[16px]'>
                        <p className='text-[#191A1E] text-[16px] md:text-[21px] font-[700]'>Результаты уже в первую неделю</p>
                        <p className='text-[#667085] text-[14px] md:text-[16px] font-[400]'>Быстрое внедрение системы, простая настройка и автоматическая работа 24/7</p>
                    </div>
                </div>
                <div className='flex flex-col justify-center w-[343px] md:w-[532px] h-[195px] md:h-[242px] p-[24px] md:p-[44px] rounded-[24px] md:rounded-[32px] gap-[24px] bg-[#FFFFFF]'>
                    <img className='w-[45px] h-[45px]' src={shield} alt="shield" />
                    <div className='flex flex-col gap-[16px]'>
                        <p className='text-[#191A1E] text-[16px] md:text-[21px] font-[700]'>Безопасность данных</p>
                        <p className='text-[#667085] text-[14px] md:text-[16px] font-[400]'>Серверы SoBes находятся в Казахстане, соблюдены все требования закона РК о <a href='https://www.google.kz/?hl=ru' className='cursor-pointer relative text-[#667085] after:content-[""] after:absolute after:left-0 after:bottom-0 after:h-[1px] after:w-full after:bg-[#667085] hover:after:bg-[#667085]'>персональных данных</a></p>
                    </div>
                </div>
            </div>
        </section>
    )
}   

export default Block_5