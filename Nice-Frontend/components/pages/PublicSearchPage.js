import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import logoGlow from "../images/SVG/logoGlow.svg";
import logoReflect from "../images/SVG/logoReflect.svg";
import niceGlow from "../images/SVG/niceGlow.svg";
import niceReflect from "../images/SVG/niceReflect.svg";
import aboutBgBalls from "../images/SVG/aboutBgBalls.png";

export default function PublicSearchPage() {
  const [move, setMove] = useState("");
  const [hide, setHide] = useState("visible")
  useEffect(()=>{
    setTimeout(()=>{setMove("move-right-slight")}, 500)
    setTimeout(()=>{setHide("hidden")}, 1900)
  }, [])
  return (
    <>
    <div style={{position: "absolute", top: 0, left: 0}}>
      <Image src={aboutBgBalls} className="m-0 p-0 appear-down" priority={true}/>
    </div>
    <div className='box-expand-vertical d-flex flex-column justify-content-center align-items-center position-relative'>
      <div style={{width: "50%"}}>
        <div className='d-flex align-items-center justify-content-center'>
          <div className='mx-3'>
            <div>
              <Image src={logoGlow} className="m-0 p-0 appear-down" priority={true}/>
            </div>
            <div>
              <Image src={logoReflect} className="m-0 p-0 appear-up" priority={true}/>
            </div>
            
          </div>
          <div className='position-relative'>
            <div>
              <Image src={niceGlow} className="m-0 p-0" priority={true}/>
            </div>
            <div>
              <Image src={niceReflect} className="m-0 p-0 ps-4" priority={true}/>
            </div>
            <div style={{position: "absolute", top: 0, bottom: 0, width: "15em", visibility: hide}} className={"bg-black p-5 " + move}></div>
          </div>
        </div>
        

        <div className="input-group mb-3 px-5">
          <input type="text" className="form-control rounded-corners" placeholder="Search for Major/Minor/Other courses"/>
        </div>

        
      </div>
    </div>
    
    </>
    
  )
}
