import React, {useState} from 'react';
import { useRouter } from 'next/router';
import SearchBar from '../../BackgroundElements/SearchBar';

export default function DegreeSearchBar(props) {
  const router = useRouter();
  const [spotLight, setSpotLight] = useState("")

  function onExplore(e){
    e.preventDefault();
    window.location="/"
  }

  return (
    props.isFold
    ?
    <>
      <div className='bg-black position-relative px-4 pt-3 text-white d-flex flex-column justify-content-center' 
        style={{height: "100%", width: "30%"}}>
          <h6 className='color-light-purple'> Search for Major/Minor/Other courses</h6>
          <SearchBar setSearchDeg = {props.setSearchDeg} setSearchClass = {props.setSearchClass}/>
      </div>
    </>
    :
    <>
      <div className='position-relative px-4 pt-3 pb-3 text-white d-flex flex-column justify-content-center' style={{height: "100%", width: "30%"}} data-tut="searchBlock">
        <div className={spotLight} data-tut="goExplore"
            onMouseEnter={()=>setSpotLight("move-text-spotlight")} 
            onMouseLeave={()=>{setSpotLight("")}} 
            style={{cursor: "pointer"}}
            onClick={(e)=>onExplore(e)}> <font style={{letterSpacing: "-4px", fontWeight: "bold", paddingRight: "5px"}}> {"<<"}</font> Go Explore </div>
        <h3 className='mt-5'> Available Courses </h3>
        <h6 className='color-light-purple mb-2 mt-1'> Search for Major/Minor/Other courses</h6>
        <SearchBar setSearchDeg = {props.setSearchDeg} setSearchClass = {props.setSearchClass}/>
      </div>
    </>
  )
}