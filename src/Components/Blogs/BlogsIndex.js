import React from 'react'
import Navbar from './Navbar'
import Categorynav from './Categorynav'
import Cardsposts from './Cardsposts'
import Footer from "../HomePage/Footer";

function BlogsIndex() {
  return (
    <div>
      <Navbar />
      <Categorynav/>
      <Cardsposts/>
      <Footer/>

    </div>
  )
}

export default BlogsIndex
