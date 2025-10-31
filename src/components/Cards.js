import React, { useState } from 'react'
import Card from './Card'

function Cards(props) {

  let courses=props.courses;
  let category=props.category;
  
  function getCourses(){
    let allcourses=[];
    if(category=="All"){
    Object.values(courses).forEach((arr)=>{
        arr.forEach((obj)=>{
          allcourses.push(obj);
        })
    })
  }
  else allcourses = courses[category];
  
    return allcourses;
  }
  const [likedcourses,setLikedCourses]=useState([]);
  return (
    <div className="flex flex-wrap justify-center gap-4 mb-4">

      {
        getCourses().map((obj)=>{
          return <Card key ={obj.id} course={obj} likedcourses={likedcourses} setLikedCourses={setLikedCourses}></Card>
        })
      }

    </div>
  )
}

export default Cards