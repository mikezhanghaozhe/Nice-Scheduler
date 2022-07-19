import React from 'react';

export default function EvalComment({comment, num}) {

  return (
    <div className='mb-2'>
        <p className='mb-0 color-purple fw-bold'>{`Student ${num+1}:`}</p>
        <p>{comment}</p>
    </div>
    )
}