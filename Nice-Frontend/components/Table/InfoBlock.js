import React from 'react';
import Image from 'next/image';
import ProgressBar from "@ramonak/react-progress-bar";
import StudentProgressBall from './StudentProgressBall';
import myPlanReflect from "../images/SVG/myPlanReflect.svg";

export default function InfoBlock({isFold, uppCredit, totalHours, progress}) {
  return (
    isFold
    ?
    <div className='box-expand-horizontal'>
        <div className='row text-white bg-black pt-2 pb-3 box-expand-horizontal'>
            <div className='col-6'>
                <form className='pt-3 ms-5 ps-5'>
                    <div className='row mb-2'>
                        <div className='col-12'> Major(s): </div>
                    </div>
                    <div className='row'>
                        <div className='col-12'> Minor(s): </div>
                    </div>
                </form>
            </div>
            <div className='pt-4 col-2' style={{textAlign: "right"}}> My Progress: </div>
            <div className='pt-4 col-4' > 
                <ProgressBar completed={progress} maxCompleted={100} animateOnRender={true} barContainerClassName="bg-gradient-grey rounded-corners" className='glowing-border-purple rounded-corners'/> 
            </div>
            
        </div>
        
        <div className='gradient-border-down'></div>
    </div>
    :
    <div className='box-expand-horizontal bg-black ps-3'>
      <div className='d-flex text-white'>
        <div className='row text-white pt-5 box-expand-horizontal'>
          <div className='col-12 col-xl-4 d-flex flex-column justify-content-center'>
            <h1 className='m-0 p-0 text-center sans text-largest'> MY <br/>
                PLANNNING 
            </h1>
            <Image src={myPlanReflect} className="m-0 p-0" priority={true}/>
            <form className='pt-3 ps-5 ms-4'>
              <div className='row mb-2'>
                <div className='col-12'> Major(s): </div>
              </div>
              <div className='row'>
                <div className='col-12'> Minor(s): </div>
              </div>
            </form>
          </div>
          <div className='col-12 col-xl-8 text-center'>
            <div className='text-center mt-3 mt-xl-0'>
              <h6> In the following plan, I have {<font className="color-orange text-bold text-larger">{uppCredit}</font>} hours of upper level credit 
              and {<font className="color-orange text-bold text-larger">{totalHours}</font>} TOTAL hours.</h6>
              <div className='d-flex align-items-center justify-content-center'>
                <h4 className='mx-4'> My Progress:  </h4>
                    <StudentProgressBall progress={progress}/>
              </div>
            </div>
          </div>
        </div>
      </div>  
    </div>
  )
}