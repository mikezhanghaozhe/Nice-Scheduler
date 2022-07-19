import React, { useState, useMemo } from 'react';
import uuid from 'react-uuid';
import { useDrop } from 'react-dnd';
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

  const processedHistoryCourses = useMemo(()=>{
    /**
     * API specification
     * {
     *      courseInfo: {cField: string, cNum: string, isAlreadyTaken: true/false},
     *      semesterPos: int,
     *      yearPos: int,
     * }
     */
    let result = []; 
    for (let historyCourseInfo of props.historyCourses) {
        if(historyCourseInfo.semesterPos === props.semesterPos){
            result.push(historyCourseInfo);
        }
    }
    return result;
}, []);

  const historyCourseRowInfo = useMemo(()=>{
    return processedHistoryCourses.map(historyCourseInfo=> 
        ({
          rowInfo: {
            rowId: uuid(),
            canBeFilled: false,
            primaryColorIdx: CONSTANTS.History_Course_Primary_Color_Idx,
          },
          courseInfo: {
            isAlreaTaken: historyCourseInfo.courseInfo.isAlreadyTaken,
            cField: historyCourseInfo.courseInfo.cField,
            cNum: historyCourseInfo.courseInfo.cNum,
          }
        })
    )
  }, []);

  const [rows, setRows] = useState(()=>{
    let rows = historyCourseRowInfo;
    while(rows.length < 7){
      rows.push({   
        rowInfo: {
            rowId: uuid(),
            canBeFilled: true,
        },
        courseInfo: {}
      });
    }
    return rows;
  });
  const destrCourRow = (cField, cNum) => {
    var idx = rows.findIndex(row => (row.courseInfo.cField && row.courseInfo.cNum)
                                      && row.courseInfo.cField == cField 
                                      && row.courseInfo.cNum == cNum)

    if(idx != -1){
      let newRows = [...rows];
      let newRow =  newRows[idx];
      newRow.rowInfo = {
        rowId: uuid(),
        canBeFilled: true
      };
      newRow.courseInfo = {};
      
      props.setChartCourses(chartCourses => chartCourses.filter(chartCourse =>  chartCourse.yearPos != props.yearPos || 
                                                                                chartCourse.semesterPos != props.semesterPos || 
                                                                                chartCourse.courseInfo.cField != cField ||
                                                                                chartCourse.courseInfo.cNum != cNum
                                              ));

      newRows[idx] = newRow;
      setRows(newRows);
    }
  }
  const constrCourRow = (dropCellInfo) => {
    if(rows.findIndex(row => row.rowInfo.canBeFilled) !== -1){
      let newRows = [...rows];
      let idx = rows.findIndex(row => row.rowInfo.canBeFilled);
      let newRow = newRows[idx];

      newRow.rowInfo = {
        rowId: uuid(),
        canBeFilled: false,
        setInQueueF: dropCellInfo.setInQueueF,
        setYearSemF: dropCellInfo.setYearSemF,
        primaryColorIdx: dropCellInfo.primaryColorIdx,
      };
      newRow.courseInfo = {
        isAlreaTaken: false,
        cField: dropCellInfo.cField,
        cNum: dropCellInfo.cNum,
      };

      props.setChartCourses(chartCourses => [...chartCourses, 
                                              {
                                                yearPos: props.yearPos,
                                                semesterPos: props.semesterPos,
                                                courseInfo: {cField: dropCellInfo.cField, cNum: dropCellInfo.cNum, isAlreadyTaken: false}
                                              }]);
      
      newRows[idx] = newRow;

      setRows(newRows);
      return true;
    }
    return false;
  }

  const [{ isOver }, drop] = useDrop(() => ({
      accept: CONSTANTS.DRAGGABLECELL,
      drop: (dropCellInfo, monitor) => {
        if(dropCellInfo.isAlreadyTaken){
          return {dropResult: CONSTANTS.ChartSemesterTableDroppable_DROPRESULT_FAIL_PREV_TAKEN}
        }

        if(constrCourRow(dropCellInfo)){
          dropCellInfo.setYearSemF([[props.yearPos, props.semesterPos]]);
          return {dropResult: CONSTANTS.ChartSemesterTableDroppable_DROPRESULT_SUCESS, desCouRowF: ()=>destrCourRow(dropCellInfo.cField, dropCellInfo.cNum)};
        }else{
          return {dropResult: CONSTANTS.ChartSemesterTableDroppable_DROPRESULT_FAIL_FULLY_OCCUPIED};
        }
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
                  {rows.map((row, _) => row.rowInfo.canBeFilled 
                                                ?
                                                <ChartRow key={row.rowInfo.rowId} 
                                                          filled={! row.rowInfo.canBeFilled}/>
                                                :
                                                <ChartRow key={row.rowInfo.rowId}     
                                                          filled={! row.rowInfo.canBeFilled} 
                                                          cField = {row.courseInfo.cField} 
                                                          cNum = {row.courseInfo.cNum}
                                                          isAlreaTaken = {row.courseInfo.isAlreaTaken}
                                                          setInQueueF = {row.rowInfo.setInQueueF}
                                                          setYearSemF = {row.rowInfo.setYearSemF}
                                                          destructCourRow = {destrCourRow}
                                                          primaryColorIdx = {row.rowInfo.primaryColorIdx}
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
