import React from 'react'
import BG from './Images/Homepageanalyticsbg.png'
import { Link } from 'react-router-dom'


function HeartbridgeAnalytics() {
  return (


    <div  className=' w-[1425px] h-[810px] font-serif '  style={{ backgroundImage: `url(${BG})` }}>
      


      {/* heading sections */}

      <p className='text-center text-orange-400 text-[20px] font-bold pt-5'>Our missions and goals.</p>


      <p className='text-4xl mt-10 text-center'>Our mission is to help the <br/> people in need. </p>

      <p className='text-gray-500 opacity-60 mt-10 text-center'>“ Humanity fights for <span className='font-extrabold opacity-100 text-gray-600'>education, humanity</span > and <span className='font-extrabold opacity-100 text-gray-600'>safety</span>  for each of our brothers there ”</p>

      <p className='text-center font-bold mt-10 text-white text-[18px]'>Some results and supports from you all   🥰</p>


      
      {/* 4 containers details section */}


        <div className='ml-[100px]  flex gap-20'>

            <div className='bg-amber-100 mt-5 h-40 w-[250px] rounded-3xl'>
                <p className='font-bold text-[20px] ml-4 pt-1 overflow-ellipsis overflow-'><span>₹</span> 5, 00, 57, 236</p>
                <p className='text-gray-600 opacity-70 font-light ml-4 mr-4 pt-3'>More than a lakhes of rupiah have supported us to give good results for your brothers and sisters.</p>
            </div>


            <div className='bg-pink-200 mt-5 h-40 w-[250px] rounded-3xl'>
                <p className='font-bold text-[20px] ml-4 pt-1 overflow-ellipsis overflow-'>345<span>+</span></p>
                <p className='text-gray-600 opacity-70 font-light ml-4 mr-4 pt-3'>Many from the charity community in India have collaborated and helped us to grow.</p>
            </div>


            <div className='bg-violet-300 mt-5 h-40 w-[250px] rounded-3xl'>
                <p className='font-bold text-[20px] ml-4 pt-1 overflow-ellipsis overflow-'> 236<span>+</span></p>
                <p className='text-gray-600 opacity-70 font-light ml-4 mr-4 pt-3'>There have been many of our brothers and sisters who have been effected and supported by us.</p>
            </div>



            <div className='bg-pink-200 mt-5 h-40 w-[250px] rounded-3xl'>
                <p className='font-bold text-[20px] ml-4 pt-1 overflow-ellipsis overflow-'>431<span>+</span></p>
                <p className='text-gray-600 opacity-70 font-light ml-4 mr-4 pt-3'>There are hundreds of dogs having food monthly with your support and donations done by you.</p>
            </div>


        </div>

        <p className='mt-14 text-2xl text-center mb-20'>Are you looking to register a trust on your HeartBridge platform, or do you <br/> need guidance on legally registering a trust in India? Let me know how I can<br/> assist you! 😊</p>

        <Link
      to="/register"
      className="bg-yellow-300 text-black font-bold py-2 px-4 rounded-xl shadow-md hover:bg-yellow-400 transition ml-[632px]"
    >
      Register Now
    </Link>



    </div>
  )
}

export default HeartbridgeAnalytics
