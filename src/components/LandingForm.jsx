import { useState } from 'react';
import axios from 'axios';
import ButtonClose from '../assets/ButtonClose.png';
import Group from '../assets/Group.png';

const LandingForm = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const [formData, setFormData] = useState({
        fullname: '',
        phone: '',
        company: '',
        workers: '',
    });

    const [errors, setErrors] = useState({});

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const validate = () => {
        const newErrors = {};
        if (!formData.fullname.trim()) newErrors.fullname = 'Введите имя';
        if (!formData.phone.trim()) newErrors.phone = 'Введите телефон';
        if (!formData.company.trim()) newErrors.company = 'Введите название компании';
        if (!formData.workers.trim()) newErrors.workers = 'Введите количество сотрудников';
        return newErrors;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }

        try {
            const response = await axios.post(
                'https://test.api.sobes.kz/hr/hr-utils/landingform',
                { ...formData, utmSource: 'landing' },
                {
                    headers: { 'Content-Type': 'application/json' },
                }
            );

            console.log('Успех!', response.data);
            alert('Форма успешно отправлена!');

            setFormData({
                fullname: '',
                phone: '',
                company: '',
                workers: '',
            });
            setErrors({});
            onClose();
        } catch (error) {
            console.error('Ошибка при отправке формы', error);
            alert('Ошибка отправки. Попробуйте позже.');
        }
    };

    return (
        <div
            className="fixed flex items-center justify-center flex-col w-[430px] md:w-full h-[950px] md:h-full inset-0 z-50 bg-[rgba(0,0,0,0.5)]"
            onClick={onClose}
        >
            <div
                className="flex flex-col w-[430px] md:w-[468px] h-[1000px] md:h-auto gap-[24px] md:px-[32px] md:rounded-[24px] bg-[#fff] shadow-lg p-6 md:mt-[85px]"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Кнопка закрытия */}
                <div className='flex justify-end '>
                    <button
                        onClick={onClose}
                        className="w-[34px] h-[34xp] md:mr-[-20px] md:mt-[-15px]"
                        aria-label="Закрыть"
                    >
                        <img src={ButtonClose} alt="ButtonClose" />
                    </button>
                </div>
                <div className='flex flex-col gap-[16px] items-center justify-center md:mt-[-15px]'>
                <p className='text-center md:text-left text-[21px] font-[600] text-[#191A1E]'>Получить бесплатную консультацию</p>
                <p className='md:hidden text-center text-[14px] font-[400] text-[#667085]'>Укажите ваши контакты, и наш менеджер ответит вам в течение дня.</p>
                <p className='hidden md:flex text-center text-[14px] font-[400] text-[#667085]'>Оставьте заявку и мы свяжемся с вами в течение дня.</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full">
                    <div className='flex flex-col'>
                        <label className='text-[14px] text-[#191A1E] font-[500]' htmlFor="fullname">Как вас зовут?</label>
                        <input
                            type="text"
                            name="fullname"
                            placeholder="Введите имя"
                            value={formData.fullname}
                            onChange={handleChange}
                            className="rounded-[12px] border-[1px] border-[#EAECF0] px-[14px] py-[10px] placeholder:text-[14px] placeholder:text-[#667085]"
                        />
                        {errors.fullname && <p className="text-red-500 text-sm">{errors.fullname}</p>}
                    </div>

                    <div className='flex flex-col'>
                        <label className='text-[14px] text-[#191A1E] font-[500]' htmlFor="phone">Телефон</label>
                        <input
                        type="text"
                        name="phone"
                        placeholder="+7"
                        value={formData.phone}
                        onChange={handleChange}
                        className="rounded-[12px] border-[1px] border-[#EAECF0] px-[14px] py-[10px] placeholder:text-[14px] placeholder:text-[#667085]"
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}
                    </div>

                    <div className='flex flex-col'>
                        <label className='text-[14px] text-[#191A1E] font-[500]' htmlFor="company">Название компании</label>
                        <input
                            type="text"
                            name="company"
                            placeholder="Введите название"
                            value={formData.company}
                            onChange={handleChange}
                            className="rounded-[12px] border-[1px] border-[#EAECF0] px-[14px] py-[10px] placeholder:text-[14px] placeholder:text-[#667085]"
                        />
                        {errors.company && <p className="text-red-500 text-sm">{errors.company}</p>}
                    </div>

                    <div className='flex flex-col'>
                        <label className='text-[14px] text-[#191A1E] font-[500]' htmlFor="workers">Кол-во сотрудников</label>
                        <input
                        type="text"
                        name="workers"
                        placeholder="Введите кол-во"
                        value={formData.workers}
                        onChange={handleChange}
                        className="rounded-[12px] border-[1px] border-[#EAECF0] px-[14px] py-[10px] placeholder:text-[14px] placeholder:text-[#667085]"
                        />
                        {errors.workers && <p className="text-red-500 text-sm">{errors.workers}</p>}
                    </div>

                    <div className='flex flex-wrap gap-[12px]'>
                        <button
                            type="submit"
                            className=" cursor-pointer flex items-center justify-center w-full md:w-[258px] bg-[#fff] text-[#090A0D] text-[16px] p-3 rounded-[12px] border-[1px] border-[#EAECF0]"
                        >
                            <img className='w-[20px] h-[20px] mr-[10px]' src={Group} alt="" />
                            Написать на WhatsApp
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer md:hidden w-full md:w-[134px] bg-[#090A0D] text-[#fff] text-[16px] p-3 rounded-[12px]"
                        >
                            Получить консультацию
                        </button>
                        <button
                            type="submit"
                            className="cursor-pointer hidden md:flex items-center justify-center w-[134px] bg-[#090A0D] text-[#fff] text-[16px] p-3 rounded-[12px]"
                        >
                            Отправить
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default LandingForm;
