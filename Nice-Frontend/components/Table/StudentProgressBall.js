import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import ProgressBall from "rc-progress-ball";
import progressBallBg from "../images/SVG/progressBallBg.svg";
import progressBallHighlight2 from "../images/SVG/progressBallHighlight2.svg";

export default function StudentProgressBall({progress}) {
  const [ball, setBall] = useState(null);

  useEffect(()=>{
    setTimeout(() => {
      const ball = <ProgressBall value = {progress} color="#7D54A2" 
      textColor="white" className="text-cover" size = {190}
      waveHeight={10} waveWidth={0.04}/>
      setBall(ball);
    }, 1000);
  }, [])

  return (
    <>
    <div className='bg-img-wrap d-flex justify-content-center align-items-center' style={{width: 202}}>
      <div className='bg-img-wrap box-expand-horizontal'>
        <Image  src={progressBallBg} 
                  className='bg-img'
                  alt='progress ball'
                  priority={true}      
                  />
      </div>
      <div>
        {ball}
      </div>
      <div className='img-cover'>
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