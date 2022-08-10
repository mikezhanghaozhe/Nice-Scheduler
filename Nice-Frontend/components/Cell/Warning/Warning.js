import React, {useEffect, useState} from 'react';
import WarningMsg from './WarningMsg';

export default function Warning(props) {
    const [warning, setWarning] = useState(<></>);

    useEffect(()=>{
        switch(props.type){
            case "None":
                setWarning(<></>)
                break;
             default:
                setWarning(
                <div className="warning">
                    <div>
                        <h4 className='text-bold mx-2 poppins'> WARNING</h4>
                        {/* <i className="bi bi-exclamation-triangle-fill fs-5"></i> */}
                    </div>
                    <div style={{borderBottom: "3.5px solid black", position: "absolute", top: "40px", left:"-13px", width: "105%"}}/>
                    {/* <div style={{borderBottom: "3px solid black", position: "absolute", top: "45px", left:"-13px", width: "105%"}}/> */}
                    
                    <div className='my-2'>

                        {
                            props.warningMsg.map((msg, idx)=>
                                <div key={idx}>
                                    <WarningMsg msg = {msg}/>
                                </div>
                            )
                        }

                    </div>
                    

                    <div className='d-flex justify-content-end align-items-center open-sans'>
                        <i className="bi bi-arrow-counterclockwise color-dark-grey fs-5 me-2" style={{cursor: "pointer"}}></i>
                        <button className='btn me-2 bg-mid-grey color-light-purple text-bold' style={{fontSize: "9pt"}}>Override Selected</button>
                        <button className='btn btn-outline-dark text-bold border-mid-grey color-dark-grey' style={{fontSize: "9pt"}}>Override All</button>
                    </div>
                </div>)
                break;

        }
    }, [props.type])
  return (
    <>
        {warning}
    </>
  )
}
