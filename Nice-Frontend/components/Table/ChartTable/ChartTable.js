import React, {useState, useMemo, useEffect} from 'react';
import uuid from 'react-uuid';
import SchedualTable from '../SchedualTable/SchedualTable';
import ChartYearTable from './ChartYearTable';
import check from '../../../algos/check';

export default function ChartTable(props) {

  const zoom = props.zoom;
  const setZoom = props.setZoom;

  const [schedule, setSchedule] = useState(<></>)
  const [schYearSem, setSchYS] = useState();

  useEffect(()=>{
    if (zoom){
      setTimeout(()=>{
        setSchedule(<SchedualTable zoom = {zoom} chartSch = {chartSch} setZoom = {setZoom} schYearSem = {schYearSem}/>)
      }, 1000)
    }else{
      setSchedule(<></>)
    }
  }, [zoom, chartSch, schYearSem])

  /**
   * past semesters set
   */
  const pastSet = useMemo(()=>{
    let result = new Set();
    for (let { semesterPos, yearPos, isFuture } of props.chartTableCourses) {
      if(! isFuture){
        result.add(`${yearPos} ${semesterPos}`);
      }
    }
    return result;
  },[props.chartTableCourses])

  /**
   * Process the pre-loaded user info: previously taken courses
   */
   const chartTableCourses = useMemo(() => {
    let result = [];
    for (let { courses, semesterPos, yearPos, isFuture } of props.chartTableCourses) {
      for (let { cField, cNum, colorIdx } of courses) {
        result.push({
          rowId: uuid(),
          isFuture: isFuture,
          courseInfo: { cField: cField, cNum: cNum,  colorIdx: colorIdx, isAlreadyTaken: !isFuture },
          yearPos: yearPos,
          semesterPos: semesterPos,
        });
      }
    }
    return result;
  }, [props.chartTableCourses]);

  /**
   * Temporary function to test api
   */
  useEffect(() => {
    fetch("/api/modelDeploy", {
      method: "POST"
    })
        .then((res) => console.log(res.json()))
        .then((data) => console.log(data));
  }, [chartCourses]);

  /**
   * specification:
   * [
   *    {
   *      cellId: uuid
   *      isFuture: true/false
   *      courseInfo: {cField: string, cNum: string, isAlreadyTaken: true/false, colorIdx: int},
   *      semesterPos: int,
   *      yearPos: int,
   *    },
   *    ...
   * ]
   * cellId links the chartCell with the original selectionQueuecell / queueCell
   * isFuture is false iff the semester where the course is in has happend
   * course is already taken iff course is not in the future
   */
  const [chartCourses, setChartCourses] = useState([])
  const [isStoreLoad, setIfStoreLoad] = useState(false);

  useEffect(()=>{
    let server = chartTableCourses;
    let client = JSON.parse(window.localStorage.getItem("chartCourses"));

    if (client === null) {
      // use data from server & save a copy at client side
      window.localStorage.setItem("chartCourses", JSON.stringify(chartTableCourses));
    }else{
      // both server and local data exist
        // take past data from server
        // take future data from client
      let pastServer = server.filter(({isFuture})=>!isFuture)
      let futureClient = client.filter(({isFuture})=>isFuture)

      setChartCourses([...pastServer, ...futureClient]);
    }

    setIfStoreLoad(true);
  },[])

  useEffect(()=>{
    // if the chartTable has loaded from local
    if(isStoreLoad){
      // update local storage when the chartTable changes
      window.localStorage.setItem("chartCourses", JSON.stringify(chartCourses));
    }
  }, [chartCourses])
  
  /**
   * Error message
   */
  const [chartErr, setChartErr] = useState([]);
  const [chartSch, setChartSch] = useState({});

  useEffect(()=>{
    // if the chartTable has loaded from local
    if(isStoreLoad){
      var result = check(chartCourses, []);
      result.then((success) => {
        setChartErr(success[0]);
        setChartSch(success[1]);
      })
    }
  }, [chartCourses])

  useEffect(()=>{
    // if the chartTable has loaded from local
    if(isStoreLoad){
      props.setChartCourseUpdate(chartCourses)
    }
  },[chartCourses])

  return (
    <div style={{position: "relative", left: "18.2%", width: "81vw"}}>
      {
        zoom
        ?
        schedule
        :
        <div className='container p-1 text-white'>
          <div data-tut="chartBlock">
          <ChartYearTable key={1}
                          yearPos={1}
                          
                          chartErr = {chartErr}
                          rowIdToRemove = {props.rowIdToRemove}
                          setChartCourses={setChartCourses}
                          pastSet = {pastSet}
                          chartCourses={chartCourses}
                          setZoom = {setZoom}
                          setSchYS = {setSchYS}
            />
          </div>
          
          <ChartYearTable key={2}
                          yearPos={2}

                          chartErr = {chartErr}
                          rowIdToRemove = {props.rowIdToRemove}
                          setChartCourses={setChartCourses}
                          pastSet = {pastSet}
                          chartCourses={chartCourses}
                          setZoom = {setZoom}
                          setSchYS = {setSchYS}
            />
  
          <ChartYearTable key={3}
                          yearPos={3}

                          chartErr = {chartErr}
                          rowIdToRemove = {props.rowIdToRemove}
                          setChartCourses={setChartCourses}
                          pastSet = {pastSet}
                          chartCourses={chartCourses}
                          setZoom = {setZoom}
                          setSchYS = {setSchYS}
            />
          
          <ChartYearTable key={4}
                          yearPos={4}
                          
                          chartErr = {chartErr}
                          rowIdToRemove = {props.rowIdToRemove}
                          setChartCourses={setChartCourses}
                          pastSet = {pastSet}
                          chartCourses={chartCourses}
                          setZoom = {setZoom}
                          setSchYS = {setSchYS}
            />
        </div>
      }
    </div>
  )
}
