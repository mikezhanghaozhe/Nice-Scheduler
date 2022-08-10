import React, {useEffect, useState} from 'react';

export default function ArrangeCourseCheckBoxGroup() {
    const [checked, setChecked] = useState([false, false, false])
    function updateCheck(idx){
        if (checked[idx] == true){
            setChecked([false, false, false])
        } else {
            const checkUpdate = Array.of(checked)
            checkUpdate[idx] = true
            checkUpdate[(idx + 1) % 3] = false
            checkUpdate[(idx + 2)% 3] = false
            setChecked(checkUpdate)
        }
    }

    useEffect(()=>{setChecked(checked)}, [checked])
  return (
    <div className='row'>
        <div className='col-4'>
            <div className="form-check">
                <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" checked={checked[0]} onChange={()=>{updateCheck(0)}}/>
                <label className="form-check-label" htmlFor="flexCheckDefault">
                    Queue Block 
                </label>
            </div>
        </div>

        <div className='col-4'>
            <div className="form-check">
                <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" checked={checked[1]} onChange={()=>{updateCheck(1)}}/>
                <label className="form-check-label" htmlFor="flexCheckDefault">
                    Major and Minor requirements 
                </label>
            </div>
        </div>

        <div className='col-4'>
            <div className="form-check">
                <input className="form-check-input" type="checkbox" value="" id="flexCheckDefault" checked={checked[2]} onChange={()=>{updateCheck(2)}}/>
                <label className="form-check-label" htmlFor="flexCheckDefault">
                    Both 
                </label>
            </div>
        </div>
    </div>
  )
}
