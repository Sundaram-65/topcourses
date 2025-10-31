import React, { useEffect, useState } from 'react'
import Navbar from './components/Navbar'
import Filter from './components/Filter'
import Cards from './components/Cards'
import Spinner from './components/Spinner'
import { apiUrl, FilterData } from './data'
import { toast } from 'react-toastify'


function App() {

  const [courses,setCourses]=useState(null);
  const [loading,setLoading]=useState(true);
  const [category,setCategory]=useState(FilterData[0].title);

  async function fetchData(){
    setLoading(true);
    try{
      let response=await fetch(apiUrl);
      let output=await response.json();

      setCourses(output.data);
    }
    catch(error ){
      toast.error("Network error");
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchData();
  },[])

  
  return (
    <div className="min-h-screen flex-col flex">
      <div >
         <Navbar></Navbar>
      </div>

      
      <div className='bg-gray-400'>
         <Filter category={category} setCategory={setCategory}></Filter>
      </div>

      <div className="w-11/12 flex flex-wrap max-w-max space-x-4 mx-auto gap-y-4 py-4 justify-center" >
        {
          loading ?<Spinner></Spinner> :<Cards courses={courses} category={category}></Cards>
        } 
      </div>
      
    </div>
  )
}

export default App