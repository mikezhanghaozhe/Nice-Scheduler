import React, {useState} from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import QueueCell from './QueueCell';

export default function QueueCellDraggable(props){
    const [isInQueue, setInQueue] = useState(true);

    const [{isDragging}, drag] = useDrag(() => ({
        type: CONSTANTS.DRAGTYPE_QUEUECELLDRAGGABLE,
        item: {cField: props.cField, cNum: props.cNum, colorIdx: props.colorIdx, setInQueue: setInQueue},
        end: (item, monitor) => {
          if(monitor.didDrop()){
            if(monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_QUEUETRASHDROPPABLE){
              // if dropped in queueTrash
              props.removeItSelf();
            }else if(monitor.getDropResult().DROPTYPE  === CONSTANTS.DROPTYPE_CHARTTABLEDROPPABLE){
              // if dropped in chartTable
              setInQueue(false);
            }
          }
        },
        collect: monitor => ({
          isDragging: !!monitor.isDragging(),
        }),
      }));


    return (
        isInQueue
        ?
          <div ref={drag}>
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