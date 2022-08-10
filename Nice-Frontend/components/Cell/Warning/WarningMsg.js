import React, { useState } from 'react'

export default function WarningMsg(props) {
    const [select, setSelect] = useState(false)
  return (
    <div className="d-flex mx-3 fs-6">
        <i className={"bi color-dark me-2 " + `${select ? "bi-check-circle-fill" : "bi-circle"}`} style={{cursor: "pointer"}}
            onClick={()=>setSelect(!select)}></i>
        <label className="form-check-label" htmlFor="flexRadioDefault1">
            {props.msg}
        </label>
    </div>
  )
}
