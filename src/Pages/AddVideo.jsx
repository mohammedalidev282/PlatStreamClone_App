import React, { useState } from "react";
import { addDoc,collection } from "firebase/firestore";
import { db } from "../Firebase";

function AddVideo(){
  //state
  const[form,setForm]=useState({
    name:"",
    link:'',
    thumbnail:"",
    channel:"",
    logo:"",
    description:"",
    duration:"",
    views:"",
    uploadTime:"",
    subscribers:"",
  });
  //function handle change
  const handleChange=(e)=>{
    setForm({
      ...form,
      [e.target.name]:e.target.value,
    });
  };
  // onthe rfunction handle submit
  const handleSubmit= async(e)=>{
    e.preventDefault();
    try{
      await addDoc(collection(db,"videos"),form);
      alert("video succesfully Add");
      setForm({
        name:"",
        link:"",
        thumbnail:"",
        channel:"",
        logo:"",
        description:"",
        duration:"",
        views:"",
        uploadTime:"",
        subscribers:"",
      })
    }catch(error){
      console.log("Error the some detail pls correct",error);
      alert("Something went wrong");
    }
  };
  // main componet create start
  return(
  <div className="min-h-screen p-8 bg-gray-100 flex flex-col items-center">
    <h1 className="text-2xl mt-12 text-center font-bold mb-6">Add Videos</h1>
    <form onSubmit={handleSubmit}
    className="max-w-2xl bg-white p-6  rounded-xl shadow space-y-4 ">
      {
        Object.keys(form).map((field)=>(
          <input key={field}
          name={field}
          value={form[field]}
          onChange={handleChange}
          placeholder={field}
          className="w-full border p-3 rounded-lg"></input>
          
        ))}
      <button type="submit"
      className="w-full bg-red-400 text-white p-3 rounded-lg font-bold">Add Video</button>

    </form>

  </div>
  );
}
export default AddVideo