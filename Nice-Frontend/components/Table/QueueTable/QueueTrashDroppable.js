import React from 'react';
import { useDrop } from 'react-dnd';
import * as CONSTANTS from '../../Constants';

export default function QueueTrashDroppable(props) {
    const [{ isOver }, drop] = useDrop(() => ({
        accept: CONSTANTS.DRAGTYPE_QUEUECELLDRAGGABLE,
        drop: ({ removeQueueCell }, monitor) => {
          removeQueueCell();
          
          return {DROPTYPE: CONSTANTS.DROPTYPE_QUEUETRASHDROPPABLE}
        },
        collect: monitor => ({
          isOver: !!monitor.isOver(),
        }),
      }));

    return (
        <div ref = {drop} className='fixed-bottom'>
            <div className='gradient-border-up' style={{ height: "10px", width: "17vw"}}></div>
            <div className='box-inner py-3 pe-3 text-center bg-black'>
                <i className="bi bi-trash2 color-white"></i>
            </div>
        </div>
    )
}
