import React , { useEffect, useState , Fragment } from 'react'
import { createBrowserRouter , NavLink, Link , RouterProvider, useParams} from "react-router-dom"
import recipeImg from "./../../assets/recipe.png"
import axios from "axios"
import { ClipLoader } from "react-spinners";

const Meal = () => {
  const [loading , setLoading] = useState(true);
  // console.log(mealId)
  let mealId = useParams().id
  console.log(mealId)

  const [mealDetails , setMealDetails] = useState(null);

  let ingredientsArray = [];
  let measuresArray = [];
  let iArray = [];
  for(let i = 2 ; i<21 ; i++){
      iArray[i] = i
    }

  async function getMealDetails(){
    try{
    const mealData = await axios.get(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
    // console.log(mealData.data.meals)
    // console.log(mealDetails)

    setMealDetails(mealData.data.meals)
    }catch(error){
      console.log("error")
    }finally{
      setLoading(false);
    }
    }
    useEffect(function(){getMealDetails()},[])
    
  if(loading){
    return (
      <div className='flex justify-center items-center h-screen'>
          <ClipLoader
            color="#F29724"
            cssOverride={{}}
            loading
            size={100}
            speedMultiplier={1}
          />
      </div>
    )
  }else{
  return (
    <>
              {mealDetails  == "Invalid ID" ? 
                <div className='page-content container p-8'>
                  <h1 className='text-6xl text-red-500 text-center mt-10'>Sorry , 4 0 4 Not Found</h1>
                </div> : 
                
                <div className='page-content container p-8'>
                  {mealDetails ? mealDetails.map(function(meal , idx) {    
                  return (
                    <Fragment key={idx}>
                      <h1 className='text-bold text-5xl f-cursive mb-8'>{meal.strMeal}</h1>
                    <div className='w-full grid grid-cols-12 gap-4'>
                      
                      <div className='left-div col-span-12 lg:col-span-8 mb-4'>
                        <div className='grid grid-cols-12 gap-4'>
                          <div className="image-div col-span-12 lg:col-span-6 h-fit mb-4">
                            <img src={meal.strMealThumb} alt="" className='w-full rounded-4xl' />
                            <div className="buttons flex justify-center items-center mt-8">
                              <button className="hover:scale-105 transition-all duration-200 mx-2 btn btn-secondary bg-[#DC2626] text-white f-cursive font-light rounded-xl"><a href={meal.strYoutube} target="_blank"><i className="fa-brands fa-youtube"></i> youtube</a></button>
                              <button className="hover:scale-105 transition-all duration-200 mx-2 btn btn-secondary bg-[#21BA75] text-white f-cursive font-light rounded-xl"><a href={meal.strSource} target="_blank"><i className="fa-solid fa-earth-americas"></i> source</a></button>
                            </div>
                          </div>
                          <div className="instructions-div col-span-12 lg:col-span-6 mb-4">
                            <p className=' text-black'>{meal.strInstructions}</p>
                          </div>
                        </div>
                      </div>
                      <div className="right-div col-span-12 lg:col-span-4 bg-white rounded-4xl p-4 h-fit">
                        <h3 className='text-2xl text-black f-cursive border-b-4 border-[#E5E7EB] p-2 mb-4'>Ingredients</h3>
                        
                        {/* the first ingredient without the top border */}
                        <div className='flex place-content-between items-center p-2'>
                              <span>{meal.strIngredient1}</span>
                              <span>{meal.strMeasure1}</span>
                        </div>
                        
                        {/* other ingredients */}
                        {iArray.map(function(array , idx) {  
                          function ingredientCheck(a){
                            if(meal[`strIngredient${a}`] != ""){
                              console.log(meal[`strIngredient${a}`])
                              return(
                                <>
                                <div className='flex place-content-between items-center border-t-2 border-[#E5E7EB] p-2'>
                                  <span>{meal[`strIngredient${a}`]}</span>
                                  <span>{meal[`strMeasure${a}`]}</span>
                                </div>
                                </>
                              )
                            }else{
                              null
                            }

                          }
                        return (
                          <Fragment key={idx}>
                            {ingredientCheck(array)}
                            </Fragment>
                        )})}
                      </div>
                    </div>
                    </Fragment>
                  )
                  }): <h1 className='text-6xl text-red-500 text-center mt-10'>Sorry , 4 0 4 Not Found</h1>
                }
                </div>
              } 
    </>
  )
  }
}

export default Meal