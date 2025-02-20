import React from 'react'
import Navbar from './Navbar'
import EventsCards from './EventsCards'
import SecondCard from './SecondCards'
import Footer from '../HomePage/Footer'

function EventsIndex() {
  return (
    <div>
      <Navbar/>
      <EventsCards/>
      <SecondCard/>
      <Footer/>
    </div>
  )
}

export default EventsIndex
