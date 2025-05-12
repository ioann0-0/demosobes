import hands from '../assets/icons/hands.png'

const Block_9 = ({ openForm }) => {
    return(
        <section className="flex flex-col items-center justify-center md:justify-between md:flex-row w-[343px] md:w-[1080px] h-auto md:h-[182px] p-[24px] md:p-[] rounded-[24px] md:rounded-[24px] gap-[14px] md:gap-[] md:px-[50px] my-[100px] md:my-[180px] bg-[radial-gradient(150.12%_100.65%_at_70%_108.97%,_#98F480_8.85%,_#31D887_22.61%,_#2A2E3B_57.12%,_#191A1E_100%)] md:bg-[radial-gradient(84.12%_194.65%_at_100%_108.97%,_#98F480_8.85%,_#31D887_22.61%,_#2A2E3B_57.12%,_#191A1E_100%)] shadow-[0px_56px_70px_0px_#26406733]">
            <div className='flex flex-col md:flex-row items-center justify-center md:justify-between gap-[32px]'>
                <img className='w-[48px] h-[48px]' src={hands} alt="hands" />
                    <p className='text-[#FFFFFF] text-[21px] md:text-[24px] font-[700] text-center md:text-start md:w-[487px]'>Присоединяйтесь к 50+ компаниям, которые уже экономят время с SoBes!</p>
            </div>
            <button onClick={openForm} className='w-[295px] md:w-[318px] h-[49px] md:h-[70px] p-[16px] md:p-[24px] rounded-[16px] md:rounded-[24px] text-[#FFFFFF] text-[14px] md:text-[18px] font-[500] text-center bg-[#090A0D] cursor-pointer'>Получить консультацию</button>
        </section>
    )
}

export default Block_9;
