import React from 'react'

export default function CourseScheduleCell({children = [], rightBorder = true}) {
  return (
    <td className={'pb-0 ps-3 ' + `${rightBorder ? "box-right-dashed-border" : ""}`} style={{width: "calc(100%/7)"}}>
      {children.map((course, idx)=>{return <div key={idx} className="my-1">{course}</div>})}
    </td>
  )
}
