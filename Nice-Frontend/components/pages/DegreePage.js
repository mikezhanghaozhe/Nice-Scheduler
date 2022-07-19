import React, {useState} from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import QueueTableDroppable from '../Table/QueueTable/QueueTableDroppable';
import UpperBlock from '../Table/UpperBlock';
import ChartTable from '../Table/ChartTable/ChartTable';
import * as UserInfo from '../UserInfo/UserInfo';

export default function DegreePage() {
  const queueDegreePacks = UserInfo.queueDegreePacks;
  const nonDegreePackClass = UserInfo.nonDegreePackClass;
  const historySemesters = UserInfo.historySemesters;
  const [zoom, setZoom] = useState(false);

  return (
    <div className='container-fluid bg-black p-0'>
      <div className="appear">
          <UpperBlock zoom={zoom}/>
          <div className='d-flex position-relative'>
            <DndProvider backend={HTML5Backend}>
              <QueueTableDroppable/>
              <ChartTable historySemesters = {historySemesters} zoom ={zoom} setZoom={setZoom}/>
            </DndProvider>
          </div>
        </div>
    </div>
  )
}