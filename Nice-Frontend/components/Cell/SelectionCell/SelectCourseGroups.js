import React, { useEffect, useState } from 'react';
import uuid from 'react-uuid';
import processDesc from './ReqDesc';
import CourseBtnGeneral from '../CourseBtnGeneral';
import Tooltip from '@mui/material/Tooltip';

export default function SelectCourseGroups(props) {
  const [rotate, setRotate] = useState(0)
  const [longDesc, setLongDesc] = useState(false);

  const selectDesc = processDesc(props.description);

  useEffect(()=>{
    if (selectDesc=="longDesc"){
      setLongDesc(true);
    }
  }, [])

  

  function collapse(){
    if (rotate==0){
      setRotate(-90)
    } else{
      setRotate(0)
    }
  }

  return (
    <>
      {
            props.indentLevel !== 0
            ?
            (
              props.indentLevel < 2
              ?
                <div style={{width: "fit-content"}}>
                  <div className="title-box sm-rounded-corners mt-3 mb-3 px-3 pb-2">
                      <div className="d-flex title-box-title p-1">
                        <div>
                          {longDesc ?
                          <div className='d-flex'>
                            <div>{processDesc(props.description.slice(0, 9))}</div>
                            <Tooltip title={props.description} placement="top-end">
                              <i className="bi bi-info-circle-fill color-light mx-1"
                              style={{cursor:"pointer"}}
                              ></i>
                            </Tooltip>
                          </div>
                          :
                          <div className='me-1'>{selectDesc}</div>
                          }
                        </div>
                        <i onClick={()=>{props.setRecall(uuid())}} 
                          className="bi bi-arrow-clockwise color-light-purple" 
                          style={{cursor:"pointer"}}></i>
                        
                      </div>
                      <div>
                          {props.children}
                      </div>
                  </div>
                </div>
              :
              <div style={{marginBottom: "10px"}}>
                <div className='d-flex align-items-center'> 
                  <div onClick={collapse}><CourseBtnGeneral btnType={'special'} color={props.colorIdx} 
                    name={longDesc ?
                        <div className='d-flex'>
                          <div>{processDesc(props.description.slice(0, 9))}</div>
                            <Tooltip title={props.description}>
                              <i className="bi bi-info-circle-fill color-light mx-1"
                              style={{cursor:"pointer"}}
                              ></i>
                            </Tooltip>
                        </div>
                          :
                          <div className='me-1'>{selectDesc}</div>}/></div>
                  <div style={{width: "0.5em", height: "fit-content", transform: `rotate(${rotate}deg)`}} className="ms-2"
                    onClick={collapse}>
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 256 512">
                      <path fill="#99DBFF" d="M137.4 406.6l-128-127.1C3.125 272.4 0 264.2 0 255.1s3.125-16.38 9.375-22.63l128-127.1c9.156-9.156 22.91-11.9 34.88-6.943S192 115.1 192 128v255.1c0 12.94-7.781 24.62-19.75 29.58S146.5 415.8 137.4 406.6z"/>
                    </svg>
                  </div>
                  <div style={{height: "fit-content"}}>
                    <i 
                      onClick={()=>{props.setRecall(uuid())}} 
                      className="bi bi-arrow-clockwise color-light-purple mx-1" 
                      style={{cursor:"pointer"}}></i>
                  </div>
                  
                  
                </div>

                <div style={{display: rotate===0 ?  'none' : ''}} className='mt-2 ms-4 mb-1'>
                  {props.children}
                </div>
              </div>
            )
            :
            props.children
      }
    </>
  )
}