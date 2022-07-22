import React, {useState} from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Scrollbars } from 'react-custom-scrollbars';
import QueueTableDroppable from '../Table/QueueTable/QueueTableDroppable';
import UpperBlock from '../Table/UpperBlock';
import ChartTable from '../Table/ChartTable/ChartTable';
import * as UserInfo from '../UserInfo/UserInfo';

export default function DegreePage() {
  const degreePacks = UserInfo.degreePacks;
  const queueCells = UserInfo.queueCells;
  const chartTableCourses = UserInfo.chartTableCourses;
  const [zoom, setZoom] = useState(false);
  const [change, setChange] = useState(false);

  const [searchDeg, setSearchDeg] = useState();
  const [searchClass, setSearchClass] = useState();

  return (
    <div className='container-fluid bg-black p-0'>
      <div className="appear">
          <UpperBlock setSearchDeg = {setSearchDeg} setSearchClass = {setSearchClass} zoom={zoom} change={change} setChange={setChange}/>
          <div className='d-flex position-relative'>
            <DndProvider backend={HTML5Backend}>
              <QueueTableDroppable  searchDeg = {searchDeg}
                                    searchClass = {searchClass}
                                    degreePacks = {degreePacks} 
                                    queueCells = {queueCells} 
                                    change={change} 
                                    zoom={zoom}/>
              <ChartTable chartTableCourses = {chartTableCourses} zoom ={zoom} setZoom={setZoom}/>
            </DndProvider>
          </div>
        </div>
    </div>
  )
}