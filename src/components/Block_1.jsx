// img
import avatars from '../assets/avatars.svg'
import gear from '../assets/gear.png'
import person from '../assets/person_crop_circle.svg'

// icon
import hands from '../assets/icons/hands.png'
import smile from '../assets/icons/smile.png'
import time from '../assets/icons/time.png'

const Block_1 = ({ openForm }) => {
    return(
        <section className="flex flex-col items-center w-[375px] md:w-[1080px] h-[1100px] md:h-[594px]">
            <div className="flex flex-row flex-wrap  justify-center gap-[16px]">
                <div className='flex flex-col gap-[16px]'>
                    <div className="flex flex-col  text-[#FFFFFF] w-[327px] h-[132px] p-[24px] rounded-[23px] md:w-[532px] md:h-[182px] md:p-[32px] md:rounded-[32px] bg-[radial-gradient(84.12%_194.65%_at_100%_108.97%,_#98F480_8.85%,_#31D887_22.61%,_#2A2E3B_57.12%,_#191A1E_100%)]">
                        <p className="text-[16px] md:text-[21px] font-[700] ">Скрининг 1 000+ резюме</p>
                        <div className="flex mt-[10px]  gap-[10px] md:gap-[16px] items-center justify-left">
                            <p className="text-[12px] md:text-[14px] font-[400] mr-[19px]">Sobes</p>
                        <div className="text-[12px] md:text-[14px] font-[600] w-[166px] md:w-[294px] h-[18px] md:h-[24px] text-right pr-[10px] rounded-[32px] bg-[linear-gradient(90deg,_hsla(106,_86%,_73%,_1)_0%,_hsla(173,_55%,_44%,_1)_100%)]">8 минут</div>
                            <p className="text-[21px] md:text-[36px] font-[600]">60x</p>
                        </div>
                        <div className="flex gap-[10px]">
                            <p className="text-[12px] md:text-[14px] font-[400]">Рекрутер</p>
                            <div className="text-[12px] md:text-[14px] font-[600] bg-[#70758B] w-[89px] md:w-[146px] h-[18px] md:h-[24px] pr-[10px] text-right rounded-[32px]">8 часов</div>
                        </div>
                    </div>
                    <div className="flex flex-row items-center justify-between p-[24px] w-[327px] md:w-[532px] h-[132px] md:h-[149px] bg-[#FFFFFF] rounded-[24px]">
                        <div>
                            <p className='text-[16px] md:text-[21px] text-[#191A1E] font-[700]'>Автоматизация</p>
                            <p className='text-[12px] md:text-[16px] text-[#191A1E] font-[400]'>проведения скрининг-интервью</p>
                        </div>
                        <img className='w-[49px] md:w-[72px] h-auto md:h-auto' src={gear} alt="gear" />
                    </div>
                </div>

                <div className='flex flex-col gap-[16px]'>
                    <div className="flex flex-row items-center justify-between p-[24px] w-[327px] md:w-[532px] h-[132px] md:h-[125px] bg-[#FFFFFF] rounded-[24px]">
                        <div>
                            <p className='text-[16px] md:text-[21px] text-[#191A1E] font-[700]'>Лучше кандидаты</p>
                            <p className='text-[12px] md:text-[16px] text-[#191A1E] font-[400]'>уже через 1-2 дня</p>
                        </div>
                        <img className='w-[124px] md:w-[220px] h-[44px] md:h-auto' src={avatars} alt="avatars" />
                    </div>
                    <div className="flex flex-col p-[24px] w-[327px] md:w-[532px] h-[132px] md:h-[207px] overflow-hidden bg-[#FFFFFF] rounded-[24px]">
                        <div>
                            <p className='text-[16px] md:text-[21px] text-[#191A1E] font-[700]'>Объективная оценка</p>
                            <p className='text-[12px] md:text-[16px] text-[#191A1E] font-[400]'>по заданным параметрам</p>
                        </div>
                        <div className='flex flex-row items-center w-[243px] md:w-[325px] h-[54px] md:h-[72px] ml-[160px] md:ml-[250px] mt-[-18px] md:mt-[-38px] rounded-[15px] md:rounded-[20px] p-[11px] md:p-[14px] bg-[#F2F3F7] z-10'>
                            <div className='flex gap-[14px] md:gap-[19px]'>
                                <div className='w-[23px] md:w-[30px] h-[23px] md:h-[30px] rounded-[108px] bg-[#FFFFFF] z-20'></div>
                                    <div className='flex flex-col justify-center gap-[3px] md:gap-[4px]'>
                                    <div className='w-[52px] md:w-[70px] h-[8px] md:h-[11px] rounded-[5px] bg-[#FFFFFF] z-20'></div>
                                    <div className='w-[153px] md:w-[204px] h-[8px] md:h-[11px] rounded-[5px] bg-[#FFFFFF] z-20'></div>
                                </div>
                            </div>
                        </div>
                        <div className='flex flex-row w-[273px] md:w-[371px] h-[63px] md:h-[85px] p-[15px] md:p-[20px] rounded-[18px] md:rounded-[24px] border-[0.73px] md:ml-[65px] mt-[-18px] md:mt-[-16px] border-[#F2F3F7] bg-[#FFFFFF] z-30 shadow-[-3.61px_1.31px_8.53px_#9E9FA31A,_-14.1px_5.58px_15.42px_#9E9FA317,_-32.14px_12.46px_20.66px_#9E9FA30D,_-57.07px_21.97px_24.27px_#9E9FA303,_-88.88px_34.11px_26.57px_#9E9FA300]'>
                            <div className='flex flex-row items-center gap-[12px] md:gap-[15px]'>
                                <img className='w-[31px] md:w-[42px] h-[31px] md:h-[42px]' src={person} alt="person" />
                                <div className='flex flex-col gap-[3px] md:gap-[4px]'>
                                    <div className='w-[95px] md:w-[128px] h-[9px] md:h-[12px] rounded-[5px] bg-[#E3E5EF] '></div>
                                    <div className='w-[53px] md:w-[73px] h-[9px] md:h-[12px] rounded-[5px] bg-[#E3E5EF]'></div>
                                </div>
                                <div className='text-[10px] md:text-[12px] font-[600] p-[8px] md:p-[12px] rounded-[8px] md:rounded-[12px] text-[#FFFFFF] bg-[radial-gradient(94.56%_230.81%_at_99.72%_73.95%,_#7EED82_0%,_#2AB873_100%)]'>Соответствует</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='flex flex-row flex-wrap justify-center gap-[10px] md:gap-[16px] mt-[16px]'>
                <div className='flex flex-row items-center justify-between w-[327px] md:w-[311px] h-[123px] md:h-[119px] p-[24px] md:p-[32px] bg-[#FFFFFF] rounded-[24px] md:rounded-[32px]'>
                    <div>
                        <p className='text-[16px] md:text-[21px] font-[700]'>50+ компаний</p>
                        <p className='text-[12px] md:text-[16px] font-[400]'>доверяют SoBes</p>
                    </div>
                    <img className='w-[50px] md:w-[46px] h-auto' src={hands} alt="hands" />
                </div>
                <div className='flex flex-row items-center justify-between w-[327px] md:w-[361px] h-[123px] md:h-[119px] p-[24px] md:p-[32px] bg-[#FFFFFF] rounded-[24px] md:rounded-[32px]'>
                    <div>
                        <p className='text-[16px] md:text-[21px] font-[700]'>8 из 10 кандидатов</p>
                        <p className='text-[12px] md:text-[16px] font-[400]'>довольны ботом</p>
                    </div>
                    <img className='w-[45] h-[45px] md:w-[46px] md:h-[46px]' src={smile} alt="smile" />
                </div>
                <div className='flex flex-row items-center justify-between w-[327px] md:w-[372px] h-[123px] md:h-[119px] p-[24px] md:p-[32px] bg-[#FFFFFF] rounded-[24px] md:rounded-[32px]'>
                    <div>
                        <p className='text-[16px] md:text-[21px] font-[700]'>29+ часов в неделю</p>
                        <p className='text-[12px] md:text-[16px] font-[400]'>экономит SoBes рекрутеру </p>
                    </div>
                    <img className='w-[44px] md:w-[46px] h-auto' src={time} alt="time" />
                </div>
            </div>
            <div className='hidden md:flex justify-center'>
                <button onClick={ openForm } className='text-[18px] text-[#FFFFFF] font-[500] w-[182px] h-[70px] p-[24px] rounded-[24px] mt-[40px] bg-[#090A0D] flex items-center justify-center cursor-pointer'>Узнать больше</button>
            </div>
        </section>
    );
};

export default Block_1;
