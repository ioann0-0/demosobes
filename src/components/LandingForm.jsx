import { useState } from 'react';
import axios from 'axios';

const LandingForm = ({ isOpen, onClose }) => {
    if (!isOpen) return null;

    const [formData, setFormData] = useState({
        fullname: '',
        phone: '',
        company: '',
        workers: '',
        utmSource: '',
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
        if (!formData.utmSource.trim()) newErrors.utmSource = 'Введите utmSource';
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
            const response = await axios.post('https://test.api.sobes.kz/hr/hr-utils/landingform', formData, {
                headers: {
                    'Content-Type': 'application/json',
                },
            });

            console.log('Успех!', response.data);
            alert('Форма успешно отправлена!');

            setFormData({
                fullname: '',
                phone: '',
                company: '',
                workers: '',
                utmSource: '',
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
            className="fixed inset-0 z-50 flex items-center justify-center bg-[rgba(0,0,0,0.5)]"
            onClick={onClose} // Закрывает форму при клике на фон
        >
            <div
                className="relative bg-white rounded-lg shadow-lg p-6 w-full max-w-md"
                onClick={(e) => e.stopPropagation()} // Предотвращает закрытие при клике внутри формы
            >
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        name="fullname"
                        placeholder="ФИО"
                        value={formData.fullname}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    {errors.fullname && <p className="text-red-500 text-sm">{errors.fullname}</p>}

                    <input
                        type="text"
                        name="phone"
                        placeholder="Телефон"
                        value={formData.phone}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

                    <input
                        type="text"
                        name="company"
                        placeholder="Компания"
                        value={formData.company}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    {errors.company && <p className="text-red-500 text-sm">{errors.company}</p>}

                    <input
                        type="text"
                        name="workers"
                        placeholder="Количество сотрудников"
                        value={formData.workers}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    {errors.workers && <p className="text-red-500 text-sm">{errors.workers}</p>}

                    <input
                        type="text"
                        name="utmSource"
                        placeholder="utmSource"
                        value={formData.utmSource}
                        onChange={handleChange}
                        className="border p-2 rounded"
                    />
                    {errors.utmSource && <p className="text-red-500 text-sm">{errors.utmSource}</p>}

                    <button
                        type="submit"
                        className="bg-green-500 text-white p-3 rounded hover:bg-green-600 transition"
                    >
                        Отправить
                    </button>
                </form>
            </div>
        </div>
    );
};

export default LandingForm;
