import React, { useMemo } from 'react';
import ChartCellDraggable from '../../Cell/ChartCell/ChartCellDraggable.js';
import { useAppContext } from '../../../context/AppContext';

export default function ChartRow(props){
        const context = useAppContext();
        const catalog_data = context.catalog_data;

        const courseCatalog = useMemo(()=>
                catalog_data.filter(({Field, Num}) => Field === props.cField && Num === props.cNum)[0]
        , [props.cField, props.cNum])
        
        const distribution = useMemo(()=>{
                switch (courseCatalog.Distribution) {
                        case 0:
                                break;
                        case 1:
                                return 'I';
                        case 2:
                                return 'II';
                        case 3:
                                return 'III';
                        default:
                                break;
                }
        }, [courseCatalog])

        const creditHour = useMemo(()=>{
                if(courseCatalog.Credit){
                        return courseCatalog.Credit;
                }
        }, [courseCatalog])

        const requirement = useMemo(()=>{
                // major, minor, elective
        }, [courseCatalog])

        return (
                <tr>
                        <td>
                                <ChartCellDraggable
                                                cField = {props.cField}
                                                cNum = {props.cNum}
                                                isAlreadyTaken = {props.isAlreadyTaken}
                                                colorIdx = {props.colorIdx}
                                                setInQueue = {props.setInQueue}
                                                destrCourRow = {props.destrCourRow}
                                                cellId = {props.cellId}
                                                rowIdToRemove = {props.rowIdToRemove}
                                                chartErr = {props.chartErr}
                                />
                        </td>
                        <td>{distribution}</td>
                        <td></td>
                        <td>{creditHour}</td>
                </tr>
        );

}