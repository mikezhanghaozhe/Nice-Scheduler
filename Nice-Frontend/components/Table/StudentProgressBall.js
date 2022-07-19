import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import ProgressBall from "rc-progress-ball";
import progressBallBg from "../images/SVG/progressBallBg.svg";
import progressBallHighlight2 from "../images/SVG/progressBallHighlight2.svg";
import { width } from '@mui/system';

export default function StudentProgressBall({progress}) {
  const [ball, setBall] = useState(null);
  function loadProgressBall(){
    setTimeout(() => {
      const ball = <ProgressBall value = {progress} color="#7D54A2" 
      textColor="white" size={195} className="text-cover"
      waveHeight={10} waveWidth={0.04}/>
      setBall(ball);
    }, 1000);
  }

  useEffect(()=>{
    loadProgressBall();
  }, [])

  return (
    <>
    <div className='bg-img-framework mt-4'>
      <div className='bg-img-wrap' style={{width:"70%"}}>
        <Image  src={progressBallBg} 
                  className='bg-img'
                  alt='progress ball'
                  priority={true}      
                  />
      </div>
      <>{ball}</>
      <div className='img-cover' style={{width:"63.5%"}}>
        <Image  src={progressBallHighlight2} 
                objectFit="contain"
                alt='progress ball highlight'
                priority={true}
                />
      </div>
    </div>
    </>
  )
}