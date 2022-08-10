import React, { useEffect, useState } from 'react'

export default function SemesterRangeBtn(props) {
    const [selected, setSelected] = useState(false);
    useEffect(()=>{
        if (props.selectAll){
            setSelected(true)
        } else {
            setSelected(false)
        }
    }, [props.selectAll])
  return (
    <button type='button' className={'btn btn-modal-select-semester ' + `${selected? "btn-light" : "btn-outline-light"}`}
        style={{opacity: "0.95"}}
        onClick={()=>{setSelected(!selected)}}
    >
        {props.semester}
    </button>
  )
}
