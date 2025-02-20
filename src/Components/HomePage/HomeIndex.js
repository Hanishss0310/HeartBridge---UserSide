import React from 'react'
import MainNav from './MainNav'
import TrustDonation from './TrustDonation'
import HeartbridgeAnalytics from './HeartbridgeAnalytics'
import OldageHomes from './OldageHomes'
import Programsandintimatives from './Programsandintimatives'
import Joinvoulenteer from './Joinvoulenteer'
import ClothsdonationHome from './ClothsdonationHome'
import Joinasmember from './Joinasmember'
import Fooddonation from './Fooddonation'
import Donateeducation from './DonateEducation'
import Birthdays from './Birthday'
import Faq from './Faq'
import Footer from './Footer'
import VideSection from './VideSection'


function HomeIndex() {
  return (
    <div>
      <MainNav/>
      <TrustDonation/>
      <HeartbridgeAnalytics/>
      <OldageHomes/>
      <Programsandintimatives/>
      <Joinvoulenteer/>
      <ClothsdonationHome/>
      <Joinasmember/>
      <Fooddonation/>
      <Donateeducation/>
      
      <Birthdays/>
      <VideSection/>
      <Faq/>
      <Footer/>
    </div>
  )
}

export default HomeIndex
