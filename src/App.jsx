import { useState } from 'react';
import Block_1 from './components/Block_1'
import Block_2 from './components/Block_2'
import Block_4 from './components/Block_4'
import Block_5 from './components/Block_5'
import Block_6 from './components/Block_6'
import Block_7 from './components/Block_7'
import LandingForm from './components/LandingForm'
import CardSlider from './components/CardSlider'
import Header from './components/Header'
import Hero from './components/Hero'


function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openForm = () => setIsModalOpen(true);
  const closeForm = () => setIsModalOpen(false);
  return (
    <div className="flex flex-col justify-between items-center bg-[#f2f3f7]">
      <Header openForm={openForm}/>
      <Hero />
      <Block_1 openForm={openForm}/>
      <Block_2 openForm={openForm}/>
      <CardSlider openForm={openForm}/>
      <Block_4 openForm={openForm}/>
      <Block_5 openForm={openForm}/>
      <Block_6 openForm={openForm}/>
      <Block_7 openForm={openForm}/>
      <LandingForm isOpen={isModalOpen} onClose={closeForm}/>
    </div>

  )
}

export default App

