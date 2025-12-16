import React from 'react';
import { Routes, Route } from 'react-router-dom';
import HomeIndex from './Components/HomePage/HomeIndex';
import Signup from './Components/LoginSignup/Signup';
import Login from './Components/LoginSignup/Login';
import IndexCategory from './Components/CategoryBasedDonation/IndexCategory';
import EventsIndex from './Components/EventsPage/EventsIndex';
import JoinmemberIndex from './Components/JoinMember/JoinmemberIndex';
import BlogsIndex from './Components/Blogs/BlogsIndex';
import PaymentIndex from './Components/PaymentCheckout/PaymentIndex';
import RegisterIndex from './Components/RegisterTrust/RegisterIndex';
import AboutUsIndex from './Components/AboutUs/AboutUsIndex'; 
import TrusteeLogin from './Components/TrusteesLogin/TrusteeLogin';
// import ChatBotButton from './Components/AI/chatBotButton';




function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeIndex />} />
      <Route path="/homeindex" element={<HomeIndex />} />
      <Route path="/signup" element={<Signup />} />
      <Route path='/login' element={<Login/>}/>
      <Route path='/indexcategory' element={<IndexCategory/>}/>
      <Route path='/eventsindex' element={<EventsIndex/>}/>
      <Route path='/joinmemberindex' element={<JoinmemberIndex/>}/>
      <Route path='/Blogsindex' element={<BlogsIndex/>}/>
      <Route path='/paymentindex' element={<PaymentIndex/>}/>
      <Route path='/Registerindex' element={<RegisterIndex/>}/>
      <Route path='/AboutUsIndex' element={<AboutUsIndex/>}/>
      <Route path='/TrusteeLogin' element={<TrusteeLogin/>}/>
      {/* <Route path='/chatBotButton' element={<ChatBotButton/>}/> */}
      {/* Add more routes as needed */}

    </Routes>
  );
}

export default App;
