import React, { useEffect, useState , Fragment } from 'react'
import recipeImg from "./../../assets/recipe.png"
import Footer from './../Footer/Footer'
import axios from "axios"
import Meal from "./../Meal/Meal"
import { createBrowserRouter , NavLink, Link , RouterProvider  } from "react-router-dom";

const Home = () => {

// ------------------------calling api to all categories------------------------
    const [allCategories , setAllcategories] = useState(null);
    async function getAllcategories(){
        const categories = await axios.get("https://www.themealdb.com/api/json/v1/1/categories.php");
        // console.log(categories.data.categories)

        setAllcategories(categories.data.categories)
    }

// --------------------calling api to get the searched category---------------------
    const [meals , setMeals] = useState(null);
    let searchCategory;

        async function getCategory(searchCategory){
        const categoryMeals = await axios.get(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${searchCategory}`);

        // console.log(categoryMeals.data.meals)

        setMeals(categoryMeals.data.meals)
    }

    useEffect(function(){getAllcategories()},[])

    function inputChange (e){
        console.log(e.target.value)
// -------All option from select box will call inputChage fn so we will direct it to call getAllMeals fn
        let allInputs = document.querySelectorAll("input")
        if(e.target.value == "All"){
            getAllMeals()
// --------checking the tab of the 'All' category (if category is selected from select box options)
            for(let i =0; i<allInputs.length ; i++){
                if(allInputs[i].value == "All"){
                    allInputs[i].checked = true
                }
            }
            document.querySelector("select").value = "All"
        }else{
        getCategory(e.target.value) 
        // console.log(document.querySelector("select").value) 
        // console.log(allInputs)
// --------checking the tab of the category (if category is selected from select box options)
           for(let i =0; i<allInputs.length ; i++){
            if(allInputs[i].getAttribute("value") == `${e.target.value}`){
                // console.log(allInputs[i])
                allInputs[i].checked = true
            }
        }
        
// -----------checking the category option from select box if category is selected from tabs
        document.querySelector("select").value = e.target.value
        // console.log("checked")
        // console.log(meals)
    }
    }
    
//------------------------ all meals (search in api by empty name)--------------------------
    async function getAllMeals(){
        const allMeals = await axios.get(`https://www.themealdb.com/api/json/v1/1/search.php?s`);
        // console.log(allMeals.data.meals)
        document.querySelector("select").value = "All"
        setMeals(allMeals.data.meals)
    }
    useEffect(function(){getAllMeals()},[])    
  return (
    <>
                    <div className='page-content container p-8'>
                        <h1 className='mb-8 f-pacifico text-transparent bg-clip-text bg-gradient-to-r from-[#F29724] via-[#ca1023c4] to-[#c90519] text-4xl font-bold'>Learn, Cook, Eat Your Food</h1>
                        
                        <select onChange={inputChange} defaultValue="All"  name="meal-category" className="select meal-category sm:hidden w-full outline-0 rounded-[10px] focus:outline-0 border-gray-300 focus:border-blue-500">
                            <option value="All">All</option>
                            {/*---------- select options for all categories --------- */}
                            {allCategories?.map(function(category , idx) {
                                
                                return (
                                    <option key={idx} value={category.strCategory}>{category.strCategory}</option>
                                )
                            })}
                        </select>
                        <div className="tabs tabs-box bg-transparent hidden sm:flex">                        
                            <input onChange={inputChange} type="radio" name="my_tabs_6" className="tab bg-transparent mx-4 py-2 px-4 my-2 font-semibold hover:bg-gray-50 hover:text-gray-600 hover:shadow-xl" aria-label={"All"} value={"All"} defaultChecked />
                           
                            {/*------------- tabs for all categories -----------------*/}
                            {allCategories?.map(function(category , idx) {
                                return (
                                    <Fragment key={idx}>
                                        <input onChange={inputChange} type="radio" name="my_tabs_6" className="tab bg-transparent mx-4 my-2 py-2 px-4 font-semibold hover:bg-gray-50 hover:text-gray-600 hover:shadow-xl" aria-label={category.strCategory} value={category.strCategory}/>
                                    </Fragment >   
                                )
                            })}
                        </div>
                       
                        <div className='border-transparent p-6 bg-transparent grid grid-cols-12 gap-6 my-8'>
                            {meals?.map(function(meal , idx){
                            // console.log(meal)
                                return(
                                    <div key={idx} className="card col-span-12 md:col-span-6 lg:col-span-4 xl:col-span-3 my-10 w-auto meal-card bg-base-100 group shadow-sm hover:scale-105 transition-all duration-1000 rounded-4xl hover:shadow-xl ">
                                            <img src={meal.strMealThumb} alt="Shoes" className="rounded-full -translate-y-3/12 w-2/3 mx-auto aspect-square shadow-2xl group-hover:rotate-360 transition-all duration-1000" />
                                        <div className="card-body items-center text-center flex place-content-between flex-col p-2">
                                            <h3 className="card-title text-[18px] f-cursive">{meal.strMeal}</h3>
                                            {meal.strArea? <h5 className=' f-cursive text-emerald-600 text-[16px]'><i className="fa-solid fa-earth-americas mx-2"></i>{meal.strArea}</h5> : "" }
                                            <div className="card-actions px-2 mt-8 mb-2 w-full flex justify-center items-center">
                                                <Link to= {`/meal/${meal.idMeal}`} state={meal.idMeal}><button className="btn bg-[#21ba75] hover:bg-emerald-600 font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300 px-5 py-6 w-full rounded-full text-white text-[16px]">View Recipe</button></Link>
                                            </div>
                                        </div>
                                    </div>  
                                )
                            })}
                        </div>
                    </div>
    </>
  )
}
export default Home
