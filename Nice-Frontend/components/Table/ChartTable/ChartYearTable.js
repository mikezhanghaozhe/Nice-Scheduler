import React, { useMemo } from 'react';
import ChartSemesterTableDroppable from './ChartSemesterTableDroppable';

const processYearLable = (yearPos) => {
    switch(yearPos){
        case 1:
            return 'Freshman';
        case 2:
            return 'Sophomore';
        case 3:
            return 'Junior';
        default:
            return 'Senior';
    }
}

export default function ChartYearTable({setChartCourses, yearPos, historyCourses, zoom, setZoom}){
    const processedHistoryCourses = useMemo(()=>{
        /**
         * API specification
         * {
         *      courseInfo: {cField: string, cNum: string, isAlreadyTaken: true/false},
         *      semesterPos: int,
         *      yearPos: int,
         * }
         */
        let result = []; 
        for (let historyCourseInfo of historyCourses) {
            if(historyCourseInfo.yearPos === yearPos){
                result.push(historyCourseInfo);
            }
        }
        return result;
    }, []);

    return (
        <>
            <h3>{processYearLable(yearPos)}</h3>
            <div className="row p-2">
                <ChartSemesterTableDroppable    key = {1}
                                                yearPos = {yearPos}
                                                semesterPos = {1}
                                                historyCourses = {processedHistoryCourses}
                                                setChartCourses = {setChartCourses}
                                                zoom = {zoom}   
                                                setZoom = {setZoom}
                />

                <ChartSemesterTableDroppable    key = {2}
                                                yearPos = {yearPos}
                                                semesterPos = {2}
                                                historyCourses = {processedHistoryCourses}
                                                setChartCourses = {setChartCourses}
                                                zoom = {zoom}   
                                                setZoom = {setZoom}
                />

                <ChartSemesterTableDroppable    key = {3}
                                                yearPos = {yearPos}
                                                semesterPos = {3}
                                                historyCourses = {processedHistoryCourses}
                                                setChartCourses = {setChartCourses}
                                                zoom = {zoom}   
                                                setZoom = {setZoom}
                />
            </div>
        </>
    );
}