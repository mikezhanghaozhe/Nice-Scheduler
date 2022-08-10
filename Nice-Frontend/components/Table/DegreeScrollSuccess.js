import React, {useEffect, useState, useRef, useMemo} from 'react';
import { useTour } from '@reactour/tour';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import { Scrollbars } from 'react-custom-scrollbars';
import QueueTableDroppable from '../Table/QueueTable/QueueTableDroppable';
import UpperBlock from './UpperPart/UpperBlock';
import ChartTable from '../Table/ChartTable/ChartTable';
import { useAppContext } from '../../context/AppContext';

export default function DegreeScrollSuccess(props) {
    const { setIsOpen } = useTour()
    const ref = useRef(null);

    const delta1 = 50;
    const delta2 = 150;
    const [opacity, setOpacity] = useState(1);

    let instantScrollPos = 0;
  
    const [zoom, setZoom] = useState(false);
    const [change, setChange] = useState(false);
    
    useEffect(()=>{
        const interval = setInterval(()=>{
            instantScrollPos = ref.current.getScrollTop()
            checkScroll(instantScrollPos)
          }, 50)
        return ()=>clearInterval(interval);
    }, [])

    function checkScroll(instantScrollPos){
      if (delta1 <instantScrollPos && instantScrollPos<delta2){
          setOpacity(0.5)
          setChange(false)
      } else if (instantScrollPos > delta2) {
          setOpacity(0)
          setChange(true)
      } else if (instantScrollPos < delta1){
          setOpacity(1)
          setChange(false)
      }
    }

    /**
     * student's loaded setting from db
     */
    const degreePacks = props.degreePacks;
    const queueCells = props.queueCells;
    const chartTableCourses = props.courseTaken;
    const transfer_credit = parseInt(props.transfer_credit);
    const transfer_credit_major = parseInt(props.transfer_credit_major);
    const transfer_credit_minor = parseInt(props.transfer_credit_minor);
    /**
     * used to trigger search degree and search class events
     */
    const [searchDeg, setSearchDeg] = useState();
    const [searchClass, setSearchClass] = useState();

    /**
     * used to remove row after page is refreshed, because multiple rows could be simultaneously
     * removed, use an array to store the rowId to remove
     */
    const [rowIdToRemove, setRowIdToRemove] = useState([]);

    /**
     * used to calculate credit hours
     */
    const context = useAppContext();
    const catalog_data = context.catalog_data;
    const [chartCourseUpdate, setChartCourseUpdate] = useState([]);

    const uppCredit = useMemo(()=>{
      // find how many courses are 300 levels / above
      let uppCredit = 0;

      for(let { courseInfo } of chartCourseUpdate){
        let {cField, cNum} = courseInfo;
        
        if(parseInt(cNum) >= 300){
          let credit = catalog_data.filter(({Field, Num}) => Field === cField && Num === cNum)[0].Credit;

          if(parseInt(credit)){
            uppCredit += parseInt(credit);
          }
        }
      }

      return uppCredit;
    },[chartCourseUpdate])

    const totalHours = useMemo(()=>{
      // this includes both past and future courses
      let totalHours = 0;

      for(let { courseInfo } of chartCourseUpdate){
        let {cField, cNum} = courseInfo;
        
        let credit = catalog_data.filter(({Field, Num}) => Field === cField && Num === cNum)[0].Credit;

        if(parseInt(credit)){
          totalHours += parseInt(credit);
        }
      }

      return totalHours;
    },[chartCourseUpdate])

    const progress = useMemo(()=>{
      // this includes only past courses
      let pastCreditHours = 0;

      // determine the number of majors: if double major / dual degree
      let major = props.major;
      let minor = props.minor;

      let isBA = false;
      let isBS = false;


      for(let {degreeName} of major){
        if(degreeName.indexOf('BA') != -1){
          isBA = true;
        }else if(degreeName.indexOf('BS') != -1){
          isBS = true;
        }
      }

      const degreeRequireHours = isBA && isBS ? 160 : 120;      

      for (let { courses, isFuture } of chartTableCourses) {
        if(! isFuture){
          for (let { cField, cNum } of courses) {
            let credit = catalog_data.filter(({Field, Num}) => Field === cField && Num === cNum)[0].Credit;

            if(parseInt(credit)){
              pastCreditHours += parseInt(credit);
            }
          }
        }
      }

      // console.log(transfer_credit, transfer_credit_major, transfer_credit_minor, pastCreditHours, transfer_credit + pastCreditHours);
      return Math.min((transfer_credit + pastCreditHours) / degreeRequireHours * 100 , 100);
    },[])


  return (
    <Scrollbars style={{ width: "100%", height: "100%"}} universal autoHide 
                renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}
                renderTrackVertical={({style, ...props}) => <div {...props} style={{...style}} className="track-vertical"/>}
                ref={ref}
                >
          <div className='container-fluid bg-black p-0'>
            <div className="appear">

              <button onClick={() => setIsOpen(true)}>
                Test user guide
              </button>

              <UpperBlock uppCredit = {uppCredit}
                          totalHours = {totalHours}
                          progress = {progress}

                          setSearchDeg = {setSearchDeg} 
                          setSearchClass = {setSearchClass} 
                          zoom={zoom} 
                          change={change} 
                          opacity={opacity}/>
              
              <div className='d-flex position-relative'>

                <DndProvider backend={HTML5Backend}>
                    <QueueTableDroppable  degreePacks = {degreePacks}
                                          queueCells = {queueCells}

                                          searchDeg = {searchDeg}
                                          searchClass = {searchClass}
                                          setRowIdToRemove = {setRowIdToRemove}

                                          change={change}
                                          zoom={zoom}
                    />
                    <ChartTable chartTableCourses = {chartTableCourses} 
                                rowIdToRemove = {rowIdToRemove}
                                setChartCourseUpdate = {setChartCourseUpdate}
                                zoom ={zoom} 
                                setZoom={setZoom}
                    />
                </DndProvider>

              </div>
            </div>
          </div>
      </Scrollbars>
  )
}
