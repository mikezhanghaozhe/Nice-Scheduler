import React from 'react';
import { Scrollbars } from 'react-custom-scrollbars';
// import SelectCourseGroups from '../courseCells/SelectCourseGroups';
import CourseBtnGeneral from "../../Cell/CourseBtnGeneral";

export default function QueueTableDroppable() {
    
  return (
    <div className='box-right-border py-3 px-4 my-3'>
        <div style={{width: "100%", height: "100%"}}>
            <div className='container p-0 pt-1 ps-1'>
                <CourseBtnGeneral name={"COMP140"} color={0} btnType="non-selected"/>
                {/* <SelectCourseGroups selectNum = {1}/> */}
            </div>
        </div>
        <div className='fixed-bottom'>
          <div className='gradient-border'></div>
          <div className='box-inner py-3  text-center bg-black'>
            <i className="bi bi-trash2 color-white"></i>
          </div>
        </div>
    </div>
  )
}
