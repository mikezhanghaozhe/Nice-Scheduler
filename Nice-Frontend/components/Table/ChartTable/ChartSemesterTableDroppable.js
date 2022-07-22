import React, { useState } from 'react';
import { useDrop } from 'react-dnd';
import uuid from 'react-uuid';
import * as CONSTANTS from '../../Constants';
import ChartRow from './ChartRow';

const processSemesterLable = (semesterPos) => {
  return semesterPos === 1 ? "Fall" : (semesterPos === 2 ? "Spring" : "Summer")
}

export default function ChartSemesterTableDroppable(props) {
  const [border, setBorder] = useState("card box-black-white-border p-1");
  const [borderHover, setBorderHover] = useState(false);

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
      console.log(props.zoom);
    } else {
      return;
    }
  }

  const [rows, setRows] = useState(props.chartYearCourses.filter(({semesterPos})=>semesterPos === props.semesterPos));
  
  const destrCourRow = (rowDelete) => {
    setRows(rows=>rows.filter(row=>row!=rowDelete));
    
    props.setChartCourses(chartCourses => chartCourses.filter(chartCourse => chartCourse != rowDelete));
  }

  const constrCourRow = (newRow) => {
    setRows(rows=>[...rows, newRow])

    props.setChartCourses(chartCourses => [...chartCourses, newRow]);
  }

  const [{ isOver }, drop] = useDrop(() => ({
    accept: [CONSTANTS.DRAGTYPE_QUEUECELLDRAGGABLE, CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE , CONSTANTS.DRAGTYPE_SELECTIONCELLDRAGGABLE],
    canDrop: () => {
        const isFuture = props.isFutureDic[`${props.yearPos} ${props.semesterPos}`];
        return isFuture === undefined || isFuture;
    },
    drop: ({cField, cNum, colorIdx, setInQueue}, monitor) => {
      const rowInfo = {isFuture: true, courseInfo: {cField: cField, cNum: cNum, isAlreadyTaken: false, colorIdx: colorIdx}, semesterPos: props.semesterPos, yearPos: props.yearPos, setInQueue: setInQueue};      
      constrCourRow(rowInfo);

      return {DROPTYPE: CONSTANTS.DROPTYPE_CHARTTABLEDROPPABLE, destrCourRow: ()=>destrCourRow(rowInfo)}
    },
    collect: monitor => ({
      isOver: !!monitor.isOver(),
    }),
  }));

  return (
      <div className="col-12 col-xl-4 mb-3">
        <h5 className='fs-5'> {processSemesterLable(props.semesterPos)} </h5>
        <div onClick={(e)=>{onZoom(e)}} onMouseOver={(e)=>{onBorderHover(e)}}
             onMouseLeave={onBorderLeave}
             className={border}>
          <div ref={drop} className="card-body">
            <table className="table table-borderless text-white text-smallest">
              <thead>
                <tr>
                  <th scope="col">Course</th>
                  <th scope="col">Distribution</th>
                  <th scope="col">Requirement</th>
                  <th scope="col">Hours</th>
                </tr>
              </thead>
              <tbody>
                  {rows.map((row, _) => <ChartRow key={uuid()}
                                                    cField = {row.courseInfo.cField} 
                                                    cNum = {row.courseInfo.cNum}
                                                    isAlreadyTaken = {row.courseInfo.isAlreadyTaken}
                                                    colorIdx = {row.courseInfo.colorIdx}
                                                    setInQueue = {row.setInQueue}
                                                    destrCourRow = {()=>destrCourRow(row)}
                                          />
                            )
                  }
              </tbody>
            </table>

              {isOver && <div style={{  position:'absolute', 
                                        height: '100%',
                                        width: '100%',
                                        top: '0',
                                        left: '0',
                                        zIndex: '1',
                                        opacity: '0.5',
                                        backgroundColor: 'yellow'}}/>}
          </div>
        </div>
      </div>

    
  )
}
