import React, { useEffect, useState } from 'react';
import CourseBtnGeneral from '../CourseBtnGeneral';

export default function ChartCellWarning(props) {
    const [warning, setWarning] = useState(<></>);
    useEffect(()=>{
        switch(props.warning){
            case "None":
                setWarning(<></>)
                break;
            case "mixed":
                setWarning(<i className="bi bi-exclamation-circle color-orange"></i>)
                break;
            case "override":
                setWarning(<i className="bi bi-exclamation-circle color-light-grey"></i>)
                break;
            case "prerequisite":
                setWarning(<i className="bi bi-exclamation-circle color-light-purple"></i>)
                break;
            case "timeConflict":
                setWarning(<i className="bi bi-exclamation-circle color-red"></i>)
                break;
            default:
                setWarning(<></>)
                break;

        }
    }, [props.warning])
  return (
    <div className='d-flex bg-transparent'>
        <CourseBtnGeneral btnType={'chart'} color={props.color} name={props.name}/>
        <div className='ps-1' style={{fontSize: "10pt"}}>
            {warning}
        </div>
        
    </div>
  )
}
