import React from 'react';
import reflect from "../images/SVG/purpleBallReflectLarge.png";

export default function DegreeTablePurpleBall() {
    const d = "13vw"
  return (
    <div className='degree-purple-ball-wrapper d-flex justify-content-center align-items-center poppins'>
  
        <svg width="100%" height="100%">
            <defs>
                <linearGradient id="Gradient1" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor='#AE7BC9'stopOpacity={0}/>
                    <stop offset="100%" stopColor='#F7B977' stopOpacity={0.5}/>
                </linearGradient>
                <linearGradient id="Gradient2" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor='#AE7BC9' stopOpacity={0.7}/>
                    <stop offset="20%" stopColor='#AE7BC9' stopOpacity={0}/>
                    <stop offset="100%" stopColor='#AE7BC9'stopOpacity={0}/>
                </linearGradient>
                <filter id="blurMe">
                    <feGaussianBlur in="SourceGraphic" stdDeviation="3"/>
                </filter>
            </defs>
            <ellipse fill='#420042' cx="53%" cy="21.5%" rx={d} ry={d}></ellipse>
            <rect width="2vw" height="100%" fill="#f2ccff" x="40%" y="0" fillOpacity="1" filter='url(#blurMe)' className='degreeBallGlow'></rect>
            <rect className="knockout-text-bg" width="50vw" height="100%" fill="#000" x="0" y="0" fillOpacity="1" mask="url(#knockout-text)"/>
            <ellipse fill="#AE7BC9" cx="53%" cy="21.5%" rx={d} ry={d} mask="url(#knockout-text)"></ellipse>
            <ellipse fill="url(#Gradient1)" cx="53%" cy="21.5%" rx={d} ry={d} mask="url(#knockout-text)"></ellipse>
            <ellipse fill="url(#Gradient2)" cx="53%" cy="133%" rx={d} ry={d} mask="url(#knockout-text)"></ellipse>
            <mask id="knockout-text">
                <rect width="100%" height="100%" fill="#fff" x="0" y="0" />
                <text x="13.9%" y="35%" fill="#000">Help Me</text>
                <text x="40.5%" y="60.4%" fill="#000">ARRANGE</text>
                <text x="3.5%" y="85.9%" fill="#000">My Courses</text>
            </mask>
            
        </svg>
        
    </div>
  )
}
