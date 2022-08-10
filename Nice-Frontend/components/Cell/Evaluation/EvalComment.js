import React from 'react';

export default function EvalComment({comment, num}) {
  const commentWithoutDate = comment.slice(0, -21)
  const date = comment.slice(-21)
  return (
    <div className='mb-2'>
        <p className='mb-0 color-light-purple fw-bold'>{`Student ${num+1}:`}</p>
        <p className='mb-0'>{commentWithoutDate}</p>
        <div className='d-flex justify-content-end color-mid-grey'>{date}</div>
    </div>
    )
}