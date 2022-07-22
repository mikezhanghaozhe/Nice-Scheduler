import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import logoGlow from "../images/SVG/logoGlow.svg";
import logoReflect from "../images/SVG/logoReflect.svg";
import niceGlow from "../images/SVG/niceGlow.svg";
import niceReflect from "../images/SVG/niceReflect.svg";
import aboutBgBalls from "../images/SVG/aboutBgBalls.png";
import aboutBgReflect from "../images/SVG/aboutBgReflect.png";
import orangeBall from "../images/SVG/orangeBall.png";
import orangeBallReflect from "../images/SVG/orangeBallReflect.svg";
import pinkBall from "../images/SVG/pinkBall.png";
import pinkBallReflect from "../images/SVG/pinkBallReflect.svg";
import purpleBall from "../images/SVG/purpleBall.png";
import purpleBallReflect from "../images/SVG/purpleBallReflect.png";
import blueBall from "../images/SVG/blueBall.png";
import blueBallReflect from "../images/SVG/blueBallReflect.png";
import cyanBall from "../images/SVG/cyanBall.png";
import cyanBallReflect from "../images/SVG/cyanBallReflect.png";
import greenBall from "../images/SVG/greenBall.png";
import greenBallReflect from "../images/SVG/greenBallReflect.png";
import yellowBall from "../images/SVG/yellowBall.png";
import yellowBallReflect from "../images/SVG/yellowBallReflect.png";
import GalleryBall from '../BackgroundElements/GalleryBall';

export default function PublicSearchPage() {
  const router = useRouter();
  const [move, setMove] = useState("");
  const [hide, setHide] = useState("visible")
  const guides = ["Search for Major/Minor requirement courses...", "Look up course evaluations...", 
  "Build my own Course Plan...", "Explore different departments...", 
  "Learn about professors with high course ratings..."]
  const [guide, setGuide] = useState("");
  const [guideStyle, setGuideStyle] = useState("");

  useEffect(()=>{
    setTimeout(()=>{setMove("move-right-slight")}, 500)
    setTimeout(()=>{setHide("hidden")}, 1900)
    setTimeout(()=>{placeGuide(), setGuideStyle("guide")}, 1000)
  }, [])

  function placeGuide(){
    setInterval(()=>{
      const idx = Math.floor(Math.random() * 4);
      setGuide(guides[idx]);
    }, 5000)
  }

  function onBuildPlan(e){
    e.preventDefault();
    router.push('/degreetable');
  }

  return (
    <>
    {/* <div style={{position: "absolute", top: 0, left: 0, paddingLeft: "60px", paddingRight: "60px"}} className = "mx-5 pb-5 mb-5">
      <Image src={aboutBgBalls} className="m-0 p-0 appear-down" priority={true}/>
    </div>
    <div style={{position: "absolute", top: 0, left: 0, paddingLeft: "60px", paddingRight: "60px", marginTop: "60px"}} className = "mx-5 pt-5">
      <Image src={aboutBgReflect} className="m-0 p-0 appear-up" priority={true}/>
    </div> */}

    <GalleryBall top="43.5%" left="10.5%" width="13.1%" reflectTop="71%" ball={orangeBall} ballReflect={orangeBallReflect} zIndex={40} department={"architecture"}/>
    <GalleryBall top="17.6%" left="7.1%" width="13.1%" reflectTop="52%" ball={pinkBall} ballReflect={pinkBallReflect} zIndex={10} department={"humanities"}/>
    <GalleryBall top="6.5%" left="17.2%" width="10.3%" reflectTop="53.5%" ball={purpleBall} ballReflect={purpleBallReflect} zIndex={20} department={"music"}/>
    <GalleryBall top="25.6%" left="81%" width="11.8%" reflectTop="60%" ball={greenBall} ballReflect={greenBallReflect} zIndex={40} department={"social sciences"}/>
    <GalleryBall top="14.4%" left="77.4%" width="10%" reflectTop="52%" ball={cyanBall} ballReflect={cyanBallReflect} zIndex={50} department={"business"}/>
    <GalleryBall top="0.3%" left="61.7%" width="13.1%" reflectTop="52%" ball={blueBall} ballReflect={blueBallReflect} zIndex={20} department={"engineering"}/>
    <GalleryBall top="55.7%" left="76.1%" width="13.5%" reflectTop="64%" ball={yellowBall} ballReflect={yellowBallReflect} zIndex={40} department={"natural sciences"}/>

    <div style={{position: "absolute", top: "7em", left:"27em"}} className={guideStyle}>
      {guide}
    </div>
    <div className='box-expand-vertical d-flex flex-column justify-content-center align-items-center position-relative'>
      <div style={{width: "50%", position: "relative"}}>
        <div className='d-flex align-items-center justify-content-center'>
          <div className='mx-2'>
            <div style={{width: "80%"}}>
              <Image src={logoGlow} className="m-0 p-0 appear-down" priority={true}/>
            </div>
            <div style={{width: "80%"}}>
              <Image src={logoReflect} className="m-0 p-0 appear-up" priority={true}/>
            </div>
            
          </div>
          <div className='position-relative'>
            <div style={{width: "85%"}}>
              <Image src={niceGlow} className="m-0 p-0" priority={true} />
            </div>
            <div style={{width: "80%"}}>
              <Image src={niceReflect} className="m-0 p-0 ps-2" priority={true} />
            </div>
            <div style={{position: "absolute", top: 0, bottom: 0, width: "15em", visibility: hide}} className={"bg-black p-5 " + move}></div>
          </div>
        </div>
        
        <div style={{position: "absolute", top: "13em", width: "100%",paddingLeft: "5em", paddingRight: "5em"}}>
          <div className="input-group mb-3 appear poppins">
            <input type="text" className="form-control rounded-corners px-3" placeholder="Search for Major/Minor/Other courses"/>
          </div>
          <div className='d-flex justify-content-center position-relative appear poppins'>
            <button className='buildPlanBtn buildPlanBtn-BorderMove mt-1' onClick={(e)=>onBuildPlan(e)}> Build My Own Plan </button>
          </div>

        </div>
      </div>
    </div>
    
    </>
    
  )
}
