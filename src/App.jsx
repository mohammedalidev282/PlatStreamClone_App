import { useState } from 'react'
import "./App.css"
import {BrowserRouter,Routes,Route} from "react-router-dom";
import Home from './Pages/Home';
import NavBar from './play_components/NavBar';
import VideoPage from './Pages/VideoPage';
import AddVideo from './Pages/AddVideo';
//google login import the some functions
import { signInWithPopup,signOut,onAuthStateChanged } from 'firebase/auth';
import { auth,provider } from './Firebase';
import { useEffect } from 'react';
//component start
function App() {
  const[user,setUser]=useState(null);
  useEffect(()=>{
    const unsuscribe=onAuthStateChanged(auth,(currentUser)=>{
      setUser(currentUser);
    });
    //clean up function
    return ()=>unsuscribe();

  },[])
  //login function google
  async function handleGoogleLogin() {
    try{
      await signInWithPopup(auth,provider);
    }catch(error){
      console.log("login error",error);
    }
    
  };
  //logut function google
 async function handleLogut(){
  try{
    await signOut(auth);
  }catch(error){
    console.log("logut error",error);
  }
 };
  return (
   <>
   <BrowserRouter>
   <NavBar user={user}
   handleGoogleLogin={handleGoogleLogin}
   handleLogut={handleLogut}/>
   <Routes>
    <Route path='/' element={<Home/>}></Route>{/* navigate the page in a local host after / in home*/}
    <Route path='/video/:id' element={<VideoPage/>}></Route>
    <Route path='/addvideo' element={<AddVideo/>}></Route>
    
    

   </Routes>
   </BrowserRouter>
   </>
  )
}

export default App
