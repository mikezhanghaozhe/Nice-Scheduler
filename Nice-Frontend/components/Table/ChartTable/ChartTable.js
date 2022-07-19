import React, {useState, useMemo, useEffect} from 'react';
import SchedualTable from '../SchedualTable/SchedualTable';
import ChartYearTable from './ChartYearTable';

export default function ChartTable(props) {

  const zoom = props.zoom;

  const setZoom = props.setZoom;
  
  const processedHistoryCourses = useMemo(() => {
    /**
     * Serves as an adpater for user's history courses imported from outside
     * API specification
     * {
     *      courseInfo: {cField: string, cNum: string, isAlreadyTaken: true/false},
     *      semesterPos: int,
     *      yearPos: int,
     * }
     */
    let result = [];
    for (let { courses, semesterPos, yearPos } of props.historySemesters) {
      for (let { cField, cNum } of courses) {
        result.push({
          yearPos: yearPos,
          semesterPos: semesterPos,
          courseInfo: { cField: cField, cNum: cNum, isAlreadyTaken: true },
        });
      }
    }
    return result;
  }, []);

  const [chartCourses, setChartCourses] = useState(processedHistoryCourses);

  const ChartTable_Supervisor = useEffect(() => {
    // console.log("chartCourses change", chartCourses);
    const ChartTable_Supervisor = require("../../Supervisor/ChartTable_Supervisor");
    // TODO:
    // ChartTable_Supervisor.checkCourse(chartCourses);
  }, [chartCourses]);

  // temporary function to test endpoint api
  const planner = useEffect(()=>{
    // fetch(process.env.NEXT_PUBLIC_PLAN_URL,{
    //   method: 'POST',
    //   mode: 'no-cors', // no-cors, *cors, same-origin
    //   headers: {
    //     'Content-Type': 'text/plain'
    //   },
    //   body: JSON.stringify(chartCourses) 
    // }).then(res=>res.json())
    // .then(data=>console.log(data))
  }, [chartCourses])

  return (
    zoom ?
      <SchedualTable zoom = {zoom}  setZoom = {setZoom} year={1} semester = {"Spring"}/>
    :
      <div className='container p-3 text-white'>
        <ChartYearTable key={1}
                        yearPos={1}
                        setChartCourses={setChartCourses}
                        historyCourses={processedHistoryCourses}
                        zoom = {zoom}   
                        setZoom = {setZoom}
          />

        <ChartYearTable key={2}
                        yearPos={2}
                        setChartCourses={setChartCourses}
                        historyCourses={processedHistoryCourses}
                        zoom = {zoom}   
                        setZoom = {setZoom}
          />

        <ChartYearTable key={3}
                        yearPos={3}
                        setChartCourses={setChartCourses}
                        historyCourses={processedHistoryCourses}
                        zoom = {zoom}
                        setZoom = {setZoom}
          />
        
        <ChartYearTable key={4}
                        yearPos={4}
                        setChartCourses={setChartCourses}
                        historyCourses={processedHistoryCourses}
                        zoom = {zoom}   
                        setZoom = {setZoom}
          />
      </div>
  )
}
