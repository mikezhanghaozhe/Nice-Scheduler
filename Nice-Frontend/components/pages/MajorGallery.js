import React, { useEffect, useState } from 'react';
import GalleryCard from '../BackgroundElements/GalleryCard';
import { Scrollbars } from 'react-custom-scrollbars';
import { useRouter } from 'next/router';
import Image from 'next/image';
import orangeBall from "../images/SVG/orangeBallLg.png";
import pinkBall from "../images/SVG/pinkBallLg.png";
import purpleBall from "../images/SVG/purpleBallLg.png";
import blueBall from "../images/SVG/blueBallLg.png";
import cyanBall from "../images/SVG/cyanBallLg.png";
import greenBall from "../images/SVG/greenBallLg.png";
import yellowBall from "../images/SVG/yellowBallLg.png";
import glow from "../images/SVG/glow.svg";
import orangeLogo from "../images/SVG/orangeBallLogo.png";
import pinkLogo from "../images/SVG/pinkBallLogo.png";
import purpleLogo from "../images/SVG/purpleBallLogo.png";
import blueLogo from "../images/SVG/blueBallLogo.png";
import cyanLogo from "../images/SVG/cyanBallLogo.png";
import greenLogo from "../images/SVG/greenBallLogo.png";
import yellowLogo from "../images/SVG/yellowBallLogo.png";

export default function MajorGallery() {
  const images = {"music": [purpleBall, purpleLogo, "23%", "13%", "14.5vw"], "architecture": [orangeBall, orangeLogo, "21%", "13%", "15vw"], "humanities": [pinkBall, pinkLogo, "21%", "17%", "13vw"], 
  "natural%20sciences": [yellowBall, yellowLogo, "30%", "23%", "11vw"], "social%20sciences": [greenBall, greenLogo, "18%", "11%", "15vw"], "business": [cyanBall, cyanLogo, "30%", "25%", "10vw"], 
  "engineering": [blueBall, blueLogo, "19%", "17%", "13vw"]}

  const [bgImg, setBgImg] = useState(<></>);
  const [department, setDepartment] = useState("music");

  useEffect(()=>{
    const pathname = window.location.pathname;
    const pathNames = pathname.split("/");
    console.log(pathNames)
    setDepartment(pathNames[pathNames.length - 1]);
  },[])

  useEffect(()=>{
    setBgImg(
      <div className='move-down'>
        <svg height="100" width="20vw">
          <line x1="10vw" y1="0" x2="10vw" y2="90" style={{stroke:"rgb(230,230,230)",strokeWidth:2.5}} />
        </svg>
        <div className="gallery-ball-large">
          <Image src={images[department][0]} priority={true}/>
          <div className='gallery-ball-logo appear-delay' style={{top: `${images[department][2]}`, left: `${images[department][3]}`, width: `${images[department][4]}`}}>
            <Image src={images[department][1]} priority={true} />
          </div>
        </div>
        
      </div>
    )
    
  }, [department])
  return (
    <div className='degree-scrollbar-wrapper text-white'>
      <Scrollbars style={{ width: "100%", height: "100%"}} universal autoHide 
                    renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}
                    renderTrackVertical={({style, ...props}) => <div {...props} style={{...style}} className="track-vertical"/>}
        >
        <div className='d-flex position-relative' style={{overflow: "hidden"}}>
          <div className='ms-5' style={{width: "20vw"}}>
              {bgImg}
          </div>
          <div className='d-flex align-items-center appear-up-delay'>
            <h1>SCHOOL OF {department.replace("%20", " ").toUpperCase()}</h1>
          </div>
          {/* <div className='shine' style={{position: "absolute", bottom: "-40%", left: "45%", opacity: 0}}>
            <Image src={glow} priority/>
          </div> */}
        </div>
        
        
        <div className='px-5 pb-5'>
          <div className='row border-top-light-grey pt-3 mb-4'>
            <div className='col-12 col-md-4'>
              <h5>Undergraduate Majors</h5>
            </div>
            <div className='col-12 col-md-8'>
              <div style={{width: "62vw", display: "flex",flexWrap:"wrap"}}>
                <GalleryCard title = "Bassoon Performance" text={['Bachelor of Music (BMus) Degree with a Major in Bassoon Performance']}/>
                <GalleryCard/>
                <GalleryCard/>
                <GalleryCard/>
                <GalleryCard/>
                <GalleryCard/>
                <GalleryCard/>
                <GalleryCard/>
              </div>
            </div>
          </div>
          
          <div className='row border-top-light-grey pt-3 mb-4'>
            <div className='col-12 col-md-5'>
              <h5>Undergraduate Minors</h5>
            </div>
            <div className='col-12 col-md-7'></div>
          </div>
        
        
        </div>
      </Scrollbars>
    </div>
  )
}
