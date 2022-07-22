import React, {useState} from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import QueueCell from './QueueCell';

export default function QueueCellDraggable(props){
    const [isInQueue, setInQueue] = useState(true);

    const [{isDragging}, drag] = useDrag(() => ({
        type: CONSTANTS.DRAGTYPE_QUEUECELLDRAGGABLE,
        item: {cField: props.cField, cNum: props.cNum, colorIdx: props.colorIdx, setInQueue: setInQueue, removeQueueCell: props.removeItSelf},
        end: (item, monitor) => {
          if(monitor.didDrop()){
            setInQueue(false);
          }
        },
        collect: monitor => ({
          isDragging: !!monitor.isDragging(),
        }),
      }));
    return (
        isInQueue
        ?
          <div  ref={drag}
                style={{
                  userSelect: 'none',
                  opacity: isDragging ? 0 : 1,
                  cursor: isDragging ? 'move' : 'grab',
                }}
            >
              <QueueCell  isInQueue = {isInQueue}
                          isDragging = {isDragging} 
                          cField = {props.cField} 
                          cNum = {props.cNum} 
                          colorIdx = {props.colorIdx}/>
          </div>
        :
          <></>
    )
}