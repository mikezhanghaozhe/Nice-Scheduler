import React, {useState, useMemo, useEffect} from 'react';
import SchedualTable from '../SchedualTable/SchedualTable';
import ChartYearTable from './ChartYearTable';

export default function ChartTable(props) {

  const zoom = props.zoom;

  const setZoom = props.setZoom;
  
  const isFutureDic = useMemo(()=>{
    let result = {};
    for (let { semesterPos, yearPos, isFuture } of props.chartTableCourses) {
      result[`${yearPos} ${semesterPos}`] = isFuture;
    }
    return result;
  })

  /**
   * Process the pre-loaded user info: previous taken courses & planned to take courses
   */
   const chartTableCourses = useMemo(() => {
    let result = [];
    for (let { courses, semesterPos, yearPos, isFuture } of props.chartTableCourses) {
      for (let { cField, cNum, colorIdx } of courses) {
        result.push({
          isFuture: isFuture,
          courseInfo: { cField: cField, cNum: cNum,  colorIdx: colorIdx, isAlreadyTaken: !isFuture },
          yearPos: yearPos,
          semesterPos: semesterPos,
        });
      }
    }
    return result;
  }, []);

  /**
   * specification:
   * [
   *    {
   *      isFuture: true/false
   *      courseInfo: {cField: string, cNum: string, isAlreadyTaken: true/false, colorIdx: int},
   *      semesterPos: int,
   *      yearPos: int,
   *    },
   *    ...
   * ]
   * isFuture is false iff the semester where the course is in has happend
   * course is already taken iff course is not in the future
   */
  const [chartCourses, setChartCourses] = useState(chartTableCourses)

  const ChartTable_Supervisor = useEffect(() => {
    // console.log("chartCourses change", chartCourses);
    const ChartTable_Supervisor = require("../../Supervisor/ChartTable_Supervisor");
    // TODO:
    // ChartTable_Supervisor.checkCourse(chartCourses);
  }, [chartCourses]);

  return (
    <div style={{position: "relative", left: "19%", width: "79vw"}}>
      {
        zoom ?
        <SchedualTable zoom = {zoom}  setZoom = {setZoom} year={1} semester = {"Spring"}/>
      :
        <div className='container p-1 text-white'>
          <ChartYearTable key={1}
                          yearPos={1}
                          setChartCourses={setChartCourses}
                          isFutureDic = {isFutureDic}
                          chartCourses={chartCourses}
                          zoom = {zoom}   
                          setZoom = {setZoom}
            />
  
          <ChartYearTable key={2}
                          yearPos={2}
                          setChartCourses={setChartCourses}
                          isFutureDic = {isFutureDic}
                          chartCourses={chartCourses}
                          zoom = {zoom}   
                          setZoom = {setZoom}
            />
  
          <ChartYearTable key={3}
                          yearPos={3}
                          setChartCourses={setChartCourses}
                          isFutureDic = {isFutureDic}
                          chartCourses={chartCourses}
                          zoom = {zoom}
                          setZoom = {setZoom}
            />
          
          <ChartYearTable key={4}
                          yearPos={4}
                          setChartCourses={setChartCourses}
                          isFutureDic = {isFutureDic}
                          chartCourses={chartCourses}
                          zoom = {zoom}   
                          setZoom = {setZoom}
            />
        </div>
      }
    </div>
  )
}
