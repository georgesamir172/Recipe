import React from 'react'
import recipeImg from "./../../assets/recipe.png"

const Footer = () => {
  return (
    <div className='relative bottom-0 left-0 right-0 z-10 px-4 py-8 bg-white'>
        <div className='footer-top flex items-center place-content-between border-b-2 border-gray-100 p-7'>
            <div className="footer-top-left">
                <a href="#" className=' flex justify-center items-center'><img src={recipeImg} className='w-10 ' alt="" /><span className='text-2xl font-bold text-black mx-4 f-cursive'>Recipe</span></a>
            </div>
            <div className="footer-top-right">
                <span className='text-2xl font-bold text-[#1d4ed8] f-cursive'>Route</span>
            </div>
        </div>
        <div className="footer-bottom text-center">
            <span className='text-[#6b7280] text-[14px] font-semibold'>© 2025 Nagy Osama™. All Rights Reserved.</span>
        </div>
    </div>
  )
}

export default Footer