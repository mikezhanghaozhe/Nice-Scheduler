import React from 'react';
import uuid from 'react-uuid';
import ReqDesc from './ReqDesc';

export default function SelectCourseGroups(props) {
  return (
    <>
      {
            props.isChild
            ?
            <div style={{width: "fit-content"}}>
              <div className="title-box sm-rounded-corners mt-3 mb-3 px-3">
                  <div className="title-box-title p-1">
                    <ReqDesc description = {props.description}/> <i onClick={()=>{props.setRecall(uuid())}} className="bi bi-arrow-clockwise color-light-purple"></i>
                  </div>
                  <div>
                      {props.children}
                  </div>
              </div>
            </div>
            :
            props.children
      }
    </>
  )
}