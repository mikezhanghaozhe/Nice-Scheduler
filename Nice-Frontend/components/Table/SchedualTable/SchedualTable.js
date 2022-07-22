import React from 'react';
// import Timetable from 'react-timetable-events';
import Image from 'next/image';
import backFromSchedule from "../../images/SVG/backFromSchedule.svg";
import CourseScheduleCell from '../../Cell/CourseScheduleCell';
import CourseBtnGeneral from '../../Cell/CourseBtnGeneral';

export default function ScheduleTable(props) {
  const years = ["Student", "Freshman", "Sophomore", "Junior", "Senior"];
  return (
    <div className='container pt-5 px-5 pb-0 mb-0 text-white box-expand-vertical' style={{width: "78vw"}}>
      <div className='d-flex align-items-end justify-content-between' style={{width: "400px"}}>
        <h1 className='m-0 p-0'> {years[props.year] + " " + props.semester + "  "} </h1>
        <Image src={backFromSchedule} alt = "go back button" priority={true} style={{height: "20px", cursor: 'pointer'}}
          onClick={() => props.setZoom(false)}
          />
      </div>
      <div className='box-underline mt-2 mb-4'></div>

      <div className='d-flex mb-0'>
        <div className='d-flex align-items-center justify-content-end pt-5 mt-5 ms-5 me-2 text-smallest'>
          <p>NOON</p>
        </div>
        <div className='box-expand-horizontal'>
          <div className='row me-5 mt-5 mb-2 text-center'>
              <div className='col'> SUN </div>
              <div className='col'> MON </div>
              <div className='col'> TUE </div>
              <div className='col'> WED </div>
              <div className='col'> THU </div>
              <div className='col'> FRI </div>
              <div className='col'> SAT </div>
          </div>
          <div className='me-5 rounded-corners table-box position-relative'>
            {/* <Timetable 
              events={{
                sunday:[],
                monday: [
                  {
                    id: 1,
                    name: "COMP140",
                    type: "course",
                    startTime: new Date("2022-09-23T09:00:00"),
                    endTime: new Date("2022-09-23T09:45:00"),
                  },
                ],
                tuesday: [],
                wednesday: [],
                thursday: [],
                friday: [],
                saturday:[],
              }}
              style={{ height: '400px' }}
            /> */}
            <table className="table table-borderless p-0 m-0" style={{height: "50%"}}>
                <tbody>
                    <tr>
                      <CourseScheduleCell children={<CourseBtnGeneral btnType={"schedule"} color={0} name = "COMP140" time={"9:00-9:45"}/>}/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <td></td>
                    </tr>
                    <tr>
                      <CourseScheduleCell children={<CourseBtnGeneral btnType={"schedule"} color={1} name = "MATH212" time={"10:00-10:45"}/>}/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <td></td>
                    </tr>
                    <tr>
                      <CourseScheduleCell children={<CourseBtnGeneral btnType={"schedule"} color={2} name = "MATH212" time={"10:00-10:45"}/>}/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <td></td>
                    </tr>
                </tbody>
            </table>
            <div className='table-mid-line'></div>
            <table className="table table-borderless p-0 m-0" style={{height: "50%"}}>
                <tbody>
                    <tr>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <td></td>
                    </tr>
                    <tr>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <td></td>
                    </tr>
                    <tr>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <td></td>
                    </tr>
                </tbody>
            </table>
          </div>
        </div>  
      </div>
    </div>
  )
}
