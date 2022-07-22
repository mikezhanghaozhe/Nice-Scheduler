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

export default function ChartYearTable(props){
    return (
        <>
            <h3>{processYearLable(props.yearPos)}</h3>
            <div className="row p-2">
                <ChartSemesterTableDroppable    key = {1}
                                                yearPos = {props.yearPos}
                                                semesterPos = {1}
                                                chartYearCourses = {props.chartCourses.filter(({yearPos})=>yearPos===props.yearPos)}
                                                isFutureDic = {props.isFutureDic}
                                                setChartCourses = {props.setChartCourses}
                                                zoom = {props.zoom}   
                                                setZoom = {props.setZoom}
                />

                <ChartSemesterTableDroppable    key = {2}
                                                yearPos = {props.yearPos}
                                                semesterPos = {2}
                                                chartYearCourses = {props.chartCourses.filter(({yearPos})=>yearPos===props.yearPos)}
                                                isFutureDic = {props.isFutureDic}
                                                setChartCourses = {props.setChartCourses}
                                                zoom = {props.zoom}   
                                                setZoom = {props.setZoom}
                />

                <ChartSemesterTableDroppable    key = {3}
                                                yearPos = {props.yearPos}
                                                semesterPos = {3}
                                                chartYearCourses = {props.chartCourses.filter(({yearPos})=>yearPos===props.yearPos)}
                                                isFutureDic = {props.isFutureDic}
                                                setChartCourses = {props.setChartCourses}
                                                zoom = {props.zoom}   
                                                setZoom = {props.setZoom}
                />
            </div>
        </>
    );
}