import React from 'react'
import Categorybased from './Categorybased'
import VerticalCards from './VerticalCards'
import Colouredcard from './Colouredcard'
import Footer from "../HomePage/Footer";

function IndexCategory() {
  return (
    <div>
      <Categorybased/>
      <VerticalCards/>
      <Colouredcard/>
      <VerticalCards/>
      <Colouredcard/>
      <Footer/>
    </div>
  )
}

export default IndexCategory
