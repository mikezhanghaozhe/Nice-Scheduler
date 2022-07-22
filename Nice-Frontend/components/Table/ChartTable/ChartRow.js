import React from 'react';
import ChartCellDraggable from '../../Cell/ChartCell/ChartCellDraggable.js';

export default function ChartRow(props){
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
                                />
                        </td>
                        <td></td>
                        <td></td>
                        <td></td>
                </tr>
        );

}