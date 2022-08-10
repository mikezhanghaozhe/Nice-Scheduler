import React, { useEffect, useMemo, useState } from 'react';
import { useDrop } from 'react-dnd';
import ReactTooltip from 'react-tooltip';
import uuid from 'react-uuid';
import * as CONSTANTS from '../../Constants';
import ChartRow from './ChartRow';

const processSemesterLable = (semesterPos) => {
  return semesterPos === 1 ? "Fall" : (semesterPos === 2 ? "Spring" : "Summer")
}

export default function ChartSemesterTableDroppable(props) {
  const [border, setBorder] = useState("card box-black-white-border p-1");
  const [borderHover, setBorderHover] = useState(false);
  const [isMounted,setIsMounted] = useState(false);
  const toolTipId = String(Math.random());
  
  function onBorderHover(e){
    if (e.target !== e.currentTarget){
      if (border.includes("glowing-border-white")){
        setBorder(border.replace(" glowing-border-white", ""));
        setBorderHover(false);
      }
      return;
    }
    setBorder(border + " glowing-border-white");
    setBorderHover(true);
  }

  function onBorderLeave(e){
    setBorder(border.replace(" glowing-border-white", ""));
    setBorderHover(false);
  }

  function onZoom(e){
    e.preventDefault();
    if (borderHover){
      props.setZoom(true);
      props.setSchYS({yearPos: props.yearPos, semesterPos: props.semesterPos});
    } else {
      return;
    }
  }

  useEffect(()=>{
    setIsMounted(true);
  },[])

  /**
   * rows
   */
  const [rows, setRows] = useState([]);

  const constrCourRow = (newRow) => {
    props.setChartCourses(chartCourses => [...chartCourses, newRow]);
  }

  const destrCourRow = (rowDelete) => {    
    props.setChartCourses(chartCourses => chartCourses.filter(chartCourse => chartCourse != rowDelete));
  }

  useEffect(()=>{
    // update rows once chartYearCourses changes
    setRows(props.chartYearCourses.filter(({semesterPos})=>semesterPos === props.semesterPos));
  },[props.chartYearCourses])

  useEffect(()=>{
    if(props.rowIdToRemove){
      // remove based on rowId: this bypass the need to store deleteRow function
      props.setChartCourses(chartCourses => chartCourses.filter(chartCourse => props.rowIdToRemove.findIndex((rowId) => rowId === chartCourse.rowId) === -1 ));
    }
  },[props.rowIdToRemove])
  
  /**
   * Determine if this semester is future
   */
  const isFuture = useMemo(()=>
    ! props.pastSet.has(`${props.yearPos} ${props.semesterPos}`)
  ,[props.pastSet]);

  /**
   * Droppable setting, rerenders whenever isFuture changes
   */
  const [{ isOver }, drop] = useDrop(() => ({
    accept: [CONSTANTS.DRAGTYPE_QUEUECELLDRAGGABLE, CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE , CONSTANTS.DRAGTYPE_SELECTIONCELLDRAGGABLE],
    canDrop: () => isFuture,
    drop: ({cField, cNum, colorIdx, setInQueue, cellId}, monitor) => {
      // construct row

      const rowId =  uuid();
      const rowInfo = {
                        rowId: rowId,
                        cellId: cellId, 
                        isFuture: true, 
                        courseInfo: {
                                      cField: cField, 
                                      cNum: cNum, 
                                      isAlreadyTaken: false, 
                                      colorIdx: colorIdx
                                    }, 
                        semesterPos: props.semesterPos, 
                        yearPos: props.yearPos, 
                        setInQueue: setInQueue
                      };
      constrCourRow(rowInfo);

      // rowId in order to give control of delete row to selectionCell
      return {DROPTYPE: CONSTANTS.DROPTYPE_CHARTTABLEDROPPABLE, rowId: rowId}
    },
    collect: monitor => ({
      isOver: monitor.isOver(),
    }),
  }), [isFuture]);

  return (
      <div className="col-12 col-xl-4 mb-3">
        <h5 className='fs-5'> {processSemesterLable(props.semesterPos)} </h5>
        <div onClick={(e)=>{onZoom(e)}} onMouseOver={(e)=>{onBorderHover(e)}}
             onMouseLeave={onBorderLeave}
             className={border + " " + (isOver ? "scale-slight-up" : "scale-origin")}>

            {
              isFuture
              ?
              <></>
              :
              <div className='position-relative'>
                  <i className={"bi bi-lock-fill text-white fs-5 " + (isOver && ! isFuture ? "lock-shake" : "")}
                    style={{transform: "rotate(-30deg)", position: "absolute", top: "-0.5vh", left:"24.6vw", zIndex: 1000}}
                    data-tip = "This semester has happened already."
                    data-for = {toolTipId}
                    data-effect = "solid"
                    data-background-color = "rgba(0, 0, 0, 0.1)"
                    data-arrow-color = "transparent">
                  </i>
                  {isMounted && <ReactTooltip id={toolTipId}/>}
              </div>
            }

          <div ref={drop} className="card-body" >
            <table className="table table-borderless text-white text-smallest">
              <thead>
                <tr>
                  <th scope="col">Course</th>
                  <th scope="col">
                    <div className='lg-view'>Distr</div>
                    <div className='sm-view'>Distribution</div>
                  </th>
                  <th scope="col">
                    <div className='lg-view'>REQ</div>
                    <div className='sm-view'>Requirement</div>
                  </th>
                  <th scope="col">
                    <div className='lg-view'>Hrs</div>
                    <div className='sm-view'>Hours</div>
                  </th>
                </tr>
              </thead>
              <tbody>
                  {rows.map((row, _) => <ChartRow key={row.rowId}
                                                  cField = {row.courseInfo.cField} 
                                                  cNum = {row.courseInfo.cNum}
                                                  isAlreadyTaken = {row.courseInfo.isAlreadyTaken}
                                                  colorIdx = {row.courseInfo.colorIdx}
                                                  setInQueue = {row.setInQueue}
                                                  destrCourRow = {()=>destrCourRow(row)}
                                                  cellId = {row.cellId}
                                                  rowIdToRemove = {props.rowIdToRemove}
                                                  chartErr = {props.chartErr}
                                          />
                            )
                  }
              </tbody>
            </table>
            <div className='d-flex ps-2' style={{fontSize: "9pt"}}>
                  <div className='text-bold'>Total Hours :</div>
                  <div className='mx-1'>0</div>
                  <div className='ms-3 text-bold'>Hour Limit : </div>
                  <div className='mx-1'>18</div>
            </div>
          </div>
        </div>
      </div>
  )
}
