import React, { useEffect, useState } from 'react'
import SideBar from '../play_components/SideBar'
import CatogroyBar from '../play_components/CatogroyBar'
//fire base firestore import
import {collection, onSnapshot, query} from 'firebase/firestore'
import { db } from '../Firebase'
import Video from './Video'
import {Link} from "react-router-dom";



const Home = () => {
  //video state
  const[videos,setVideos]=useState([]);
  
  
  //useeffect
  useEffect(()=>{
    //video useeffect
    const q=query(collection(db,"videos"));
    onSnapshot(q,(snapShot)=>{
      setVideos(
        snapShot.docs.map((doc)=>({
          ...doc.data(),
          id:doc.id
        }))
      )
    })
   
    
  },[]);
  console.log(videos);
  return (
    <div className="flex">
      <SideBar/>
      <div className='flex-1 overflow-hidden pt-14'>
        <CatogroyBar/>
        {/* main videos component */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 p-4 md:ml-56">
          {
            videos.map((video)=>(
              <Link to={`/video/${video.id}`} key={video.id}>
                <Video {...video}/>
              </Link>
            ))
          }
        

        </div>
        {/* main videos component */}
       
      

      </div>
     
      
      
    </div>
  )
}

export default Home
