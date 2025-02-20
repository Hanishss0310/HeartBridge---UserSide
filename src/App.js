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





function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeIndex />} />
      <Route path="/homeindex" element={<HomeIndex />} />
      <Route path="/Signup" element={<Signup />} />
      <Route path='/Login' element={<Login/>}/>
      <Route path='/IndexCategory' element={<IndexCategory/>}/>
      <Route path='/EventsIndex' element={<EventsIndex/>}/>
      <Route path='/JoinmemberIndex' element={<JoinmemberIndex/>}/>
      <Route path='/BlogsIndex' element={<BlogsIndex/>}/>
      <Route path='/PaymentIndex' element={<PaymentIndex/>}/>
    </Routes>
  );
}

export default App;
