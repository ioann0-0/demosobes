import { useState } from 'react';
import Block_1 from './components/Block_1'
import Block_2 from './components/Block_2'
import Block_4 from './components/Block_4'
import Block_5 from './components/Block_5'
import Block_6 from './components/Block_6'
import Block_7 from './components/Block_7'
import Block_8 from './components/Block_8'
import Block_9 from './components/Block_9'
import Footer from './components/Footer'
import LandingForm from './components/LandingForm'
import CardSlider from './components/CardSlider'
import VideoSlider from './components/VideoSlider'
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
      <Block_8 />
      <Block_9 openForm={openForm} />
      <VideoSlider />
      <Footer />
      <LandingForm isOpen={isModalOpen} onClose={closeForm}/>
    </div>

  )
}

export default App

