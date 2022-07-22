import React, {useMemo, useState} from 'react';
import DeleteIcon from '@mui/icons-material/Delete';
import IconButton from '@mui/material/IconButton';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';
import { useAppContext } from '../../../context/AppContext';
import SelectionCellProducer from '../../Cell/SelectionCell/SelectionCellProducer';

const processDegreeName = (degreeName) => degreeName
                                            .replace("Bachelor of Science", "")
                                            .replace("Bachelor of Arts", "")
                                            .replaceAll(" in ", " ")
                                            .replace("with a Major", "")
                                            .replace("Degree", "")
                                            .replace(/  +/g, ' ')


export default function DegreePack(props){
    const [isCollapse, setCollapse] = useState(false);

    const context = useAppContext();
    const degreeInfo = useMemo(()=>context.degreereq_data.filter(({name}) => name === props.degreeName)[0],[])

    return (
        <>
            <span style={{color: 'rgb(237, 191, 255)'}}>{processDegreeName(props.degreeName)}</span>
            
            <IconButton color='secondary' onClick={() => setCollapse(! isCollapse)}>
                {isCollapse ? <UnfoldMoreIcon /> : <UnfoldLessIcon />}  
            </IconButton>

            <IconButton color='secondary' onClick={props.removeItSelf}>
                <DeleteIcon/>
            </IconButton>

            <div style={{display: isCollapse ? 'none' : 'inline'}}>
                <SelectionCellProducer colorIdx = {props.colorIdx} isChild = {false} requirement = {degreeInfo}/>
            </div>
        </>
    );
}