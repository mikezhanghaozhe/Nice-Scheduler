import React, {useEffect, useState} from 'react';
import { useDrag } from 'react-dnd';
import * as CONSTANTS from '../../Constants';
import SelectionQueuecell from './SelectionQueuecell';

export default function SelectionQueuecellDraggable(props){
    const [isInQueue, setInQueue] = useState(true);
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
                style={{
                  userSelect: 'none',
                  opacity: isDragging ? 0 : 1,
                  cursor: isDragging ? 'move' : 'grab',
                }}
            >
              <SelectionQueuecell   isDragging = {isDragging}
                                    cField = {props.cField} 
                                    cNum = {props.cNum} 
                                    colorIdx = {props.colorIdx}
                                    setSelect = {props.setSelect}
                                    />
          </div>
        :
          <></>
    )
}