import React from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import ChartCell from './ChartCell';

export default function ChartCellDraggable(props){
    const [{isDragging}, drag] = useDrag(() => ({
      type: CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE,
      /**
       * Send over to queueTable / chartTable
       * course info:
       *    cField
       *    cNum
       *    colorIdx
       * cell info:
       *    cellId
       * cell function:
       *    setInQueue
       */
      item: {cField: props.cField, cNum: props.cNum, colorIdx: props.colorIdx, cellId: props.cellId, setInQueue: props.setInQueue},
      canDrag: () => !props.isAlreadyTaken,
      end: (item, monitor) => {
        if(monitor.didDrop()){
          // if drop did happen, either in queueTable, queueTrash, chartTable
          
          // if drop happened in queuetable
          if(monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_QUEUETABLEDROPPABLE){
            
          }

          // if drop happened in charttable
          else if(monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_CHARTTABLEDROPPABLE){

          }

          // if drop happened in queuetrash
          else if(monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_QUEUETRASHDROPPABLE){

          }

          // destroy row
          props.destrCourRow();
        }
      },
      collect: monitor => ({
        isDragging: !!monitor.isDragging(),
      }),
    }), [props.isAlreadyTaken]);

    return (
        <div ref={drag} style={{width: "fit-content"}} className="bg-transparent">
          <ChartCell  isDragging = {isDragging} 
                      cField = {props.cField} 
                      cNum = {props.cNum}
                      colorIdx = {props.colorIdx}
                      chartErr = {props.chartErr}
                      />
        </div>
    );
}