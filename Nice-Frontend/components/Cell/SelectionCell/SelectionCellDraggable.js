import React, {useEffect, useState} from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import SelectionCell from './SelectionCell';

export default function SelectionCellDraggable(props){
    const [isInQueue, setInQueue] = useState(true);
    const [isSelect, setIsSelect] = useState(false);
    const [destrCourRow, setDestrCourRow] = useState({f: ()=>{}});

    useEffect(()=>{
      setInQueue(true);
      destrCourRow.f();
    },[props.recall])

    const [{isDragging}, drag] = useDrag(() => ({
        type: CONSTANTS.DRAGTYPE_SELECTIONCELLDRAGGABLE,
        item: {cField: props.cField, cNum: props.cNum, colorIdx: props.colorIdx, setInQueue: setInQueue, removeQueueCell: props.removeItSelf},
        end: (item, monitor) => {
          if(monitor.didDrop()){
            setInQueue(false);

            if(monitor.getDropResult().DROPTYPE === CONSTANTS.DROPTYPE_CHARTTABLEDROPPABLE){
              setDestrCourRow({f: monitor.getDropResult().destrCourRow});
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
          <div  ref={drag}
                onClick = {()=>{setIsSelect(!isSelect); console.log(isSelect)}}
                style={{
                  userSelect: 'none',
                  opacity: isDragging ? 0 : 1,
                  cursor: isDragging ? 'move' : 'grab',
                  width: "7.5em",
                  marginBottom: "1em"
                }}
            >
              <SelectionCell    isInQueue = {isInQueue}
                                isSelect = {isSelect}
                                isDragging = {isDragging}
                                cField = {props.cField} 
                                cNum = {props.cNum} 
                                colorIdx = {props.colorIdx}/>
          </div>
        :
          <></>
    )
}