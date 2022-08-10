import React from 'react';
import Image from 'next/image';
import ProgressBar from "@ramonak/react-progress-bar";
import StudentProgressBall from '../../BackgroundElements/StudentProgressBall';
import ArrangeCourseModal from '../../BackgroundElements/ArrangeCourseModal';

export default function InfoBlock({isFold, uppCredit, totalHours, progress}) {
  return (
    isFold
    ?
    <div className='box-expand-horizontal'>
        <div className='row text-white bg-black pt-2 pb-3 box-expand-horizontal'>
            <div className='col-6 d-flex align-items-center justify-content-center'>
              <div className='px-3'> Help me arrange my courses {">>"} </div>
              <ArrangeCourseModal className="btn-arrange-course-fold pt-3"/>
            </div>
            <div className='pt-4 col-2' style={{textAlign: "right"}}> My Progress: </div>
            <div className='pt-4 col-4' > 
                <ProgressBar completed={progress} maxCompleted={100} animateOnRender={true} barContainerClassName="bg-gradient-grey rounded-corners" className='glowing-border-purple rounded-corners'/> 
            </div>
            
        </div>
    </div>
    :
    <div className='box-expand-horizontal ps-3'>
      <div className='d-flex text-white'>
        <div className='row text-white pt-5 box-expand-horizontal'>

          <div className='col-12 col-xl-6 d-flex justify-content-end align-items-end pb-3'  style={{height: "300px"}} data-tut="arrangeCourse">
            <ArrangeCourseModal className="btn-arrange-course pt-3"/>
          </div>

          <div className='col-12 col-xl-6 pt-4' style={{zIndex: "999"}}>

            <div className='text-center mt-3 mt-xl-0 poppins' data-tut="progress">
              <h6> In the following plan, <br/> I have {<font className="color-orange text-bold text-larger">{uppCredit}</font>} hours of upper level credit 
              and {<font className="color-orange text-bold text-larger">{totalHours}</font>} TOTAL hours.</h6>
              <div className='d-flex align-items-center justify-content-center'>
                <h5 className='mx-4 poppins'> My Progress:  </h5>
                <div className='mt-3'>
                  <StudentProgressBall progress={progress}/>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>  
    </div>
  )
}