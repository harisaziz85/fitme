import React, {useState} from 'react'
import Navbar from '../../Sections/Navbar/Navbar'
import Hero from '../../Sections/Hero/Hero'
import Style from '../../Sections/Style/Style'
import GetApp from '../../Sections/GetApp/GetApp'
import Demo from '../../Sections/Demo/Demo'
import Footer from '../../Sections/Footer/Footer'
import AdvanceFeatures from '../../Sections/AdvanceFeatures/AdvanceFeatures'
import Form from '../../Sections/Form/Form'
import Faqs from '../../Sections/Faqs/Faqs'

const HomePage = () => {
  const [showForm, setShowForm] = useState(false)
  return (
    <div className='relative'>
        <Navbar setShowForm={setShowForm} showForm={showForm} />
        <div className="mt-22">
          <Hero setShowForm={setShowForm} />
          <Style setShowForm={setShowForm} />
          <AdvanceFeatures setShowForm={setShowForm} />
          <Demo setShowForm={setShowForm} />
          <Faqs setShowForm={setShowForm} />
          <GetApp setShowForm={setShowForm} />
          <div className='my-[120px]'>
            <Form showForm={showForm} />
          </div>
          <Footer setShowForm={setShowForm} />
        </div>
    </div>
  )
}

export default HomePage