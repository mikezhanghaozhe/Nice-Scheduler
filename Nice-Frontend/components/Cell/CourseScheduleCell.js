import React from 'react'

export default function CourseScheduleCell({children = null}) {
  return (
    <td className='box-right-dashed-border pb-0 ps-3' style={{width: "calc(100%/7)"}}>{children}</td>
  )
}
