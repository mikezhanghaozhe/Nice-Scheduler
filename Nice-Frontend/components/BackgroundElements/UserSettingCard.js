import React, { useState } from 'react';
import SearchBarClass from './coolstart/SearchBarClass';
import { useAppContext } from '../../context/AppContext';

export default function UserSettingCard(props) {
    const [readOnly, setReadOnly] = useState(true);
    
    const context = useAppContext();

    const userName = context.session.user.name;
    const email = context.session.user.email;

    function createInput(s){
        switch(s){
            case("Name"):
                return userName;
            case("Gmail"):
                return email;
            case ("studentTypeDropDown"):
                return (
                <select name='student category' className="form-select form-select-sm mx-1" style={{width: "13vw"}} required disabled={readOnly}>
                    <option value="Undergraduate">Undergraduate</option>
                    <option value="Graduate">Graduate</option>
                </select>)
            case("studentYearDropDown"):
                return(<select name='student grade' className="form-select form-select-sm mx-1" style={{width: "13vw"}} required disabled={readOnly}
                    >
                    <option value={1}>Freshman</option>
                    <option value={2}>Sophomore</option>
                    <option value={3}>Junior</option>
                    <option value={4}>Senior</option>
                </select>)
            case("studentClass"):
                    return(
                        <div style={{width: "15vh"}}>
                            <SearchBarClass/>
                        </div>
                    )
            default:
                return ""

        }

    }
  return (
    <div className={'mx-3 ' + props.className}>
        <div className='rounded-corners pb-4 user-setting-card'>
            <div className='d-flex justify-content-between'>
                <h5 className='p-3'> {props.title} </h5>
                <i className="bi bi-pen p-3" style={{cursor: "pointer"}} onClick={()=>setReadOnly(false)}></i>
            </div>
            <div className='px-4'>
                
                <div>
                    {props.childrenTitle.map((elem, key)=>{
                        return (
                        <div key={key}>
                            <div className='d-flex mb-1 justify-content-between'>
                                <div>{elem}</div>
                                <div>{createInput(props.childContent[key])}</div>
                            </div>
                        
                        </div>)

                    })}
                </div>
                {readOnly ? <></> : 
                <div className='d-flex justify-content-end mt-3'>
                    <button className='btn btn-dark' onClick={()=>{setReadOnly(true)}}>Submit</button>
                </div>
                }
            </div>
            
            
            
        </div>
        <div className='p-4 user-setting-card-reflect'>
        </div>
    </div>
    
  )
}
