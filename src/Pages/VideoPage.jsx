import React,{useEffect,useState} from "react";
import { useParams } from "react-router-dom";
import {doc,getDoc} from "firebase/firestore";
import {db} from "../Firebase";
import Video from "./Video";

// video open page components
function VideoPage(){
  const {id}=useParams();
  const[play,setPlay]=useState(null);
  useEffect(()=>{
    const fetchVideo=async()=>{
      const videoRef=doc(db,"videos",id);
      const videoSnap=await getDoc(videoRef);
      if(videoSnap.exists()){
        setPlay(videoSnap.data());
      }

    };
    fetchVideo();

  },[id]);
  if(!play){
    return <div className="text-white p-10">Loading....</div>
  }
  // component start
  return(
    <div className="bg-black min-h-screen  text-white p-6">
      {/* videos*/}
      <div className="max-w-4xl mt-15">
        {/* main video play component*/}
        <iframe className="w-full aspect-video rounded-xl"
        src={`https://www.youtube.com/embed/${play.link}`}
        title={play.name}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen>
        </iframe>

      </div>
      {/* titile*/}
      <h1 className="text-xl font-bold mt-5">
        {play.name}
      </h1>
      {/*views*/}
      <p className="text-gray-400 mt-2">
        {play.views} views {play.uploadTime}
      </p>
      {/* channel*/}
      <div className="flex items-center gap-4 mt-5">
        {/* 1*/}
        <div className="w-11 h-11  rounded-full bg-gray-300 flex items-center justify-center text-black font-bold">
          {play.channel?.charAt(0)}

        </div>
        {/* 2*/}
        <div>
          <p className="font-semibold">{play.channel}</p>
          <p className="text-gray-400 text-sm">Suscribers</p>
          

        </div>
        <button className="bg-white text-yt-black px-5 py-2 rounded-full font-semibold cursor-pointer active:bg-red-400">
          Suscribe
        </button>
      </div>
      {/* discription*/}
      <div className="bg-zinc-800 rounded-xl p-4 mt-5 max-w-5xl">
        <p className="font-semibold">
          {play.views} views .{play.uploadTime}

        </p>
        <p className="mt-3 text-gray-300 whitespace-pre-line">
          {play.description}

        </p>


      </div>

    </div>
  );

};

export default VideoPage;
