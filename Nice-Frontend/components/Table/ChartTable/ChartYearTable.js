import React from 'react';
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
                                                semesterPos = {1}

                                                chartErr = {props.chartErr}
                                                rowIdToRemove = {props.rowIdToRemove}
                                                yearPos = {props.yearPos}
                                                chartYearCourses = {props.chartCourses.filter(({yearPos})=>yearPos===props.yearPos)}
                                                pastSet = {props.pastSet}
                                                setChartCourses = {props.setChartCourses}
                                                setZoom = {props.setZoom}
                                                setSchYS = {props.setSchYS}
                />

                <ChartSemesterTableDroppable    key = {2}
                                                semesterPos = {2}

                                                chartErr = {props.chartErr}
                                                rowIdToRemove = {props.rowIdToRemove}
                                                yearPos = {props.yearPos}
                                                chartYearCourses = {props.chartCourses.filter(({yearPos})=>yearPos===props.yearPos)}
                                                pastSet = {props.pastSet}
                                                setChartCourses = {props.setChartCourses}
                                                setZoom = {props.setZoom}
                                                setSchYS = {props.setSchYS}
                />

                <ChartSemesterTableDroppable    key = {3}
                                                semesterPos = {3}

                                                chartErr = {props.chartErr}
                                                rowIdToRemove = {props.rowIdToRemove}
                                                yearPos = {props.yearPos}
                                                chartYearCourses = {props.chartCourses.filter(({yearPos})=>yearPos===props.yearPos)}
                                                pastSet = {props.pastSet}
                                                setChartCourses = {props.setChartCourses}
                                                setZoom = {props.setZoom}
                                                setSchYS = {props.setSchYS}
                />
            </div>
        </>
    );
}