import React from 'react'
import { FilterData } from '../data'
function Filter(props) {
  let category=props.category;
  let setCategory=props.setCategory;
  function clickHandler(title){
    setCategory(title);
  }
  return (
    <div className="w-11/12 flex flex-wrap max-w-max space-x-4 mx-auto gap-y-4 py-4 justify-center">
    {
      FilterData.map((obj)=>{
        return <button key={obj.id} className={`text-lg px-2 py-1 rounded-md font-medium text-white bg-black hover:bg-opacity-50 transition-all duration-200 border-2 ${category==obj.title? "bg-opacity-70 border-white" :"bg-opacity-50 border-transparent"}`} onClick={()=>clickHandler(obj.title)} >{obj.title}</button>
      })
    }
    </div>
  )
}

export default Filter