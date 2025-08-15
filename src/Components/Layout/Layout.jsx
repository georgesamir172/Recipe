import React , { useEffect, useState , Fragment } from 'react'
import Footer from '../Footer/Footer'
import { Outlet  , createBrowserRouter , NavLink, Link , RouterProvider, useParams} from "react-router-dom"
import recipeImg from "./../../assets/recipe.png"
import axios from "axios"
import { ClipLoader } from "react-spinners";

const Layout = () => {
  return (
    <>
        <div className=''>
        
          <div className="drawer sm:drawer-open h-fit">
            <input id="my-drawer-2" type="checkbox" className="drawer-toggle" />
            <div className="drawer-content bg-color flex flex-col items-start justify-start transition-all duration-[2000ms]">
                  
              <label htmlFor="my-drawer-2" className="drawer-button sm:hidden p-2 border-[#e5e7eb] hover:bg-[#e5e7eb]">
                  <i className="fa-solid fa-align-left text-[#6b7280]"></i>
              </label>

              <div className='h-full w-full'>
                {/* page content */}
                <Outlet/>
              </div>
                      
            </div>
              <div className="drawer-side">
                  <label htmlFor="my-drawer-2" aria-label="close sidebar" className="drawer-overlay"></label>
                  <ul className="bg-base-200 text-base-content min-h-full w-64 p-4">
                  {/* Sidebar content here */}
                  <img src={recipeImg} alt="" className='w-full'/>
                  <Link to="/"><li className='f-cursive mb-6 shadow-lg shadow-orange-300 hover:shadow-xl hover:shadow-orange-50 transition-all duration-300 text-white text-sxl bg-[#f29724] p-3 rounded-2xl hover:scale-105'><i className="fa-solid fa-utensils me-2"></i>Meals</li></Link>
                  <Link to="/"><li className='f-cursive mb-6 hover:shadow-xl hover:shadow-orange-50 border-gray-300 border-[1px] p-3 transition-all duration-300 rounded-2xl hover:scale-105'><i className="fa-solid fa-utensils me-2"></i>Ingredients</li></Link>
                  <Link to="/"><li className='f-cursive mb-6 hover:shadow-xl hover:shadow-orange-50 border-gray-300 border-[1px] p-3 transition-all duration-300 rounded-2xl hover:scale-105'><i className="fa-solid fa-utensils me-2"></i>Area</li></Link>
                  </ul>
              </div>

          </div>        
          <Footer/>
        </div>
    </>
  )
}

export default Layout