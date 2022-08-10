import React, { useEffect, useState } from 'react'

export default function Checkbox(props) {
  const [checked, setChecked] = useState(false)
  useEffect(()=>{
    if (checked){
      props.setSelectAll(true)
    } else{
      props.setSelectAll(false)
    }
  }, [checked])

  return (
    <div className="form-check">
        <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" 
          checked={checked} onChange={()=>{setChecked(!checked)}}/>
        <label className="form-check-label" htmlFor="flexCheckDefault">
            {props.label} 
        </label>
    </div>
  )
}
