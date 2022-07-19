import React from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import ChartCell from './ChartCell';

export default function ChartCellDraggable(props){
    const [{isDragging}, drag] = useDrag(() => ({
      type: CONSTANTS.DRAGGABLECELL,
      item: {cField: props.cField, cNum: props.cNum, setInQueueF: props.setInQueueF, setYearSemF: props.setYearSemF, isAlreadyTaken: props.isAlreaTaken, primaryColorIdx: props.primaryColorIdx},
      end: (item, monitor) => {
        if(monitor.getDropResult() && 
            (monitor.getDropResult().dropResult === CONSTANTS.QueueTableDroppable_DROPRESULT_SUCCESS 
              || monitor.getDropResult().dropResult ===  CONSTANTS.ChartSemesterTableDroppable_DROPRESULT_SUCESS)){
          props.destructCourRow(props.cField, props.cNum);
          
          // setInqueue = true, after successfully dropped into QueueTable
          if(monitor.getDropResult().dropResult === CONSTANTS.QueueTableDroppable_DROPRESULT_SUCCESS){
            props.setInQueueF(true);
          }
        }
      },
      collect: monitor => ({
        isDragging: !!monitor.isDragging(),
      }),
    }));

    return (
        <div
          ref={drag}
          style={{
            userSelect: 'none',
            opacity: isDragging ? 0 : 1,
            cursor: isDragging ? 'move' : 'grab',
          }}
        >
          <ChartCell  isDragging = {isDragging} 
                      cField = {props.cField} 
                      cNum = {props.cNum}
                      primaryColorIdx = {props.primaryColorIdx}
                      />
        </div>
    );
}