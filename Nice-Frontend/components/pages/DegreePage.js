import React from 'react';
import { TourProvider } from '@reactour/tour';
import DegreeScroll from '../Table/DegreeScroll';
import Image from 'next/image';
import queueGuide from "../images/SVG/queueGuide.png";
import queueCellGuide from "../images/SVG/queueCellGuide.png"

export default function DegreePage() {
  /**
   * cool start user tutotrial walkthrough guide
   */
  const steps = [
    {
      selector: '[data-tut="overall"]',
      content: <div className='p-2'>
        <h5><b>Welcome to NICE.</b></h5>
        <div>We help you plan and realize your college learning journey. Let's go!</div>
      </div>,

    },
    {
      selector: '[data-tut="searchBlock"]',
      content: <div className='p-2'>This is the <font className="text-bold color-mid-purple">Search Block</font>. 
      You may search for major(s), minor(s), and individual courses.</div>,
    },

    {
      selector: '[data-tut="queueBlock"]',
      content: <div className='p-2'>
        <div>
        This is the <font className="text-bold color-mid-purple">Queue Block</font>.
        Courses selected in the search block will be presented in the queue block.
        </div>
        <div className='mt-3 d-flex position-relative'>
          <div style={{width: "55%"}}>
            <Image src={queueGuide} priority></Image>
          </div>
          <div className='d-flex user-guide-queue-move' style={{position: "absolute", left: "33%", top: "13%", fontSize: "9pt", width: "80%"}}>
            <div className='color-light-purple' style={{width: "40%"}}>{"<-------"}</div>
            <div className='user-guide-queue-text'></div>
          </div>
        </div>
        
      </div>,

    },

    {
      selector: '[data-tut="queueBlock"]',
      content: <div className='p-2'>
        <div>
          You may hover on, select, and drag courses.
        </div>
        <div className='mt-4'>
          <div className='d-flex align-items-start mb-3'>
            <div>
              <div className='user-guide-btn position-relative'></div>
              <div className='user-guide-hover' style={{position: "absolute", top: "39%", left: "9vw", width: "fit-content"}}>
                <i className="bi bi-hand-index-thumb-fill color-purple fs-3 user-guide-hand"></i>
              </div>
            </div>
            <div className='user-guide-hover-info p-2 mx-2 text-white'> 
              <div style={{fontSize: "10pt"}}>HOVER:</div>
              <div style={{fontSize: "8pt"}}>See course description and evaluation.</div>
            </div>
          </div>
          <div className='d-flex justify-content-between align-items-end'>
            <div className='user-guide-drag'>
              <div className='user-guide-btn position-relative'></div>
              <div style={{position: "absolute", top: "43%", left: "4vw", width: "fit-content"}}>
                <i className="bi bi-hand-index-fill color-purple fs-3 user-guide-hand"></i>
              </div>
            </div>
            <div style={{fontSize: "10pt"}} className="pe-3 text-bold"><font className="color-purple text-bold">{" --->"}</font> DRAG:</div>
          </div>
          <div className='mt-4 d-flex justify-content-end' style={{fontSize: "9pt"}}>Arrange courses into different semesters.</div>

        </div>
      </div>,

    },
    {
      selector: '[data-tut="queueTrash"]',
      content: <div className='p-2'>Individual courses can be deleted from the queue block by <b>dragging and dropping</b> it into this trash bin</div>,

    },

    {
      selector: '[data-tut="chartBlock"]',
      content: <div className='p-2'>This is the <font className="text-bold color-mid-purple">Chart Block</font>. 
      It is where courses are planned and arranged into different semesters. Semesters that you have already taken will be locked up.</div>,

    },
    {
      selector: '[data-tut="chartBlock"]',
      content: <div className='p-2'> 
      If you hover and click on the border of an arbitrary semester... 
      <div className='text-center mt-3 color-mid-purple' style={{fontSize: "10pt"}}>Go and Try hovering on and click the border of <b>Freshman Fall</b></div>
      </div>,

    },
    {
      selector: '[data-tut="schedule"]',
      content: <div className='p-2'> ...you can check the schedule of your courses for that specific semester. </div>,

    },
    {
      selector: '[data-tut="schedule"]',
      content: <div className='p-2'> Now scroll up and click the "back" button to go back the main page. </div>,

    },
    {
      selector: '[data-tut="arrangeCourse"]',
      content: <div className='p-2'>This is the key function. 
      Click on the <font className="text-bold color-mid-purple">"GO"</font> button... </div>,

    },

    {
      selector: '[data-tut="arrangeCourseForm"]',
      content: <div className='p-2'>
        <div>
        ...select the <b>semesters</b> where you want course arrangement and the <b>course content</b> you want to arrrange, and we will <b>automatically arrange courses</b> into the chart block for you. 
        </div>
        <div className='text-center mt-3 color-mid-purple' style={{fontSize: "10pt"}}>You may explore this wonderful tool later, so now just <b>close the window</b> and go back to the main page.</div>
      
      </div>,

    },
    {
      selector: '[data-tut="progress"]',
      content: <div className='p-2'>This progress ball shows the completion of your college degree.</div>,

    },
    
    {
      selector: '[data-tut="userHeader"]',
      content: <div className='p-2'>You may access and update all of your <b>personal information</b> through this user header. </div>,

    },

    {
      selector: '[data-tut="goExplore"]',
      content: <div className='p-2'>You may go back to the home page and explore more resources.</div>,

    },
    {
      selector: '[data-tut="overall"]',
      content: <div className='p-2'>
        <div><b>Congrads, the guide is complete!</b> You may now close the guide and start your planning. </div>
      </div>,

    },
  ]

  return (
    <TourProvider steps={steps}
                  styles={{
                    badge: base => ({ ...base, background: '#a22bed' }),
                    dot: (base, { current }) => ({
                      ...base,
                      background: current ? '#a22bed' : '#ccc',
                    }),
                    popover: base => ({
                      ...base,
                      background: '#dedede',
                      borderRadius: 10,
                    }),
                  }}
    scrollSmooth>
        <div className='degree-scrollbar-wrapper' data-tut="overall">
          <DegreeScroll/>
        </div>
    </TourProvider>
    
  )
}