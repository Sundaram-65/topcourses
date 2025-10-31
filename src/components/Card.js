import React from 'react'
import { FcLike ,FcLikePlaceholder} from "react-icons/fc";
import { toast } from 'react-toastify';
function Card(props) {
  let course=props.course;
  let likedcourses=props.likedcourses;
  let setLikedCourses=props.setLikedCourses;
  // let description=`${course.description.substring(0,150)}...`;

  function clickHandler(){

    if(likedcourses.includes(course.id)){
      // pahle se hai 
     
      setLikedCourses((prev)=>prev.filter((cid)=>cid!=course.id));
      toast.warning("like removed");
    }
    else{
      // insert karo

      if(likedcourses.length === 0 ){ // if empty 
        setLikedCourses([course.id])
      }
      else{
        setLikedCourses((prev)=>([...prev,course.id]))
      }

      toast.success("Liked Sucessfully");
    }
  }
  return (
    <div className='bg-slate-800 bg-opacity-90 w-[300px] rounded-md overflow-hidden'>
        <div className='relative'>
          <img src={course.image.url} alt='error'></img>

          <div className='w-[40px] h-[40px] bg-white rounded-full absolute right-2 bottom-[-12px] grid place-items-center'>
            <button onClick={clickHandler}>
              {
                !likedcourses.includes(course.id)?<FcLikePlaceholder  fontSize="1.75rem"/>:<FcLike fontSize="1.75rem"/>
              }
              </button>
          </div>

        </div>

       

        <div className='p-4'>
          <p className='text-white font-semibold text-lg leading-6'>{course.title}</p>

          <p className='text-white mt-4 '>
            {course.description.substring(0,100)}...
             
          </p>
        </div>

        
    </div>
  )
}

export default Card