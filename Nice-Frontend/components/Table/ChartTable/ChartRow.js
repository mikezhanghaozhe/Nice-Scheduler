import React, {useMemo} from 'react';
import ChartCellDraggable from '../../Cell/ChartCell/ChartCellDraggable.js';

export default function ChartRow(props){
        return (
                props.filled ?
                
                <tr>
                        <td>
                                <ChartCellDraggable
                                                isAlreaTaken = {props.isAlreaTaken}
                                                setInQueueF = {props.setInQueueF}
                                                setYearSemF = {props.setYearSemF}
                                                destructCourRow = {props.destructCourRow} 
                                                cField = {props.cField}
                                                cNum = {props.cNum}
                                                primaryColorIdx = {props.primaryColorIdx}
                                        />
                        </td>
                        <td></td>
                        <td></td>
                        <td></td>
                </tr>
                :
                <tr>
                        <td></td>
                        <td></td>
                        <td></td>
                        <td></td>
                </tr>
        );

}