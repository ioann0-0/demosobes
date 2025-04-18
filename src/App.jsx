

import Block_1 from './components/Block_1'
import Block_2 from './components/Block_2'
import CardSlider from './components/CardSlider'
import Header from './components/Header'
import Hero from './components/Hero'
// import Screening from './components/Screening'

function App() {
  return (
    <div className="flex flex-col justify-between items-center bg-[#f2f3f7]">
      <Header />
      <Hero />
      {/* <Screening /> */}
      < Block_1/>
      <Block_2 />
      <CardSlider />
    </div>

  )
}

export default App

