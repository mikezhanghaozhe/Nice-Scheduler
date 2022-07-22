import React from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import ChartCell from './ChartCell';

export default function ChartCellDraggable(props){
    const [{isDragging}, drag] = useDrag(() => ({
      type: CONSTANTS.DRAGTYPE_CHARTCELLDRAGGABLE,
      item: {cField: props.cField, cNum: props.cNum, colorIdx: props.colorIdx, setInQueue: props.setInQueue},
      canDrag: () => {
        return !props.isAlreadyTaken;
      },
      end: ({setInQueue}, monitor) => {
        if(monitor.didDrop()){
          props.destrCourRow();

          if(monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_QUEUETABLEDROPPABLE){
            if(setInQueue){
              setInQueue(true);
            }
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
                      colorIdx = {props.colorIdx}
                      />
        </div>
    );
}