import React, {useState, useEffect} from 'react';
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
    const [degreeInfo, setDegreeInfo] = useState(context.degreereq_data.filter(({name}) => name === props.degreeName)[0]);
    const [updateDegreeInfo, setUpdateDegreeInfo] = useState();

    useEffect(()=>{
        if (window.localStorage.getItem(`degreeInfo:${props.degreeName}`) === null) {
          // use data from server & save a copy at client side
          window.localStorage.setItem(`degreeInfo:${props.degreeName}`, JSON.stringify(degreeInfo));
        }else{
          // use data from client side
          setDegreeInfo(JSON.parse(window.localStorage.getItem(`degreeInfo:${props.degreeName}`)));
        }
    },[])

    useEffect(()=>{
        if(updateDegreeInfo){
            // update local data copy
            window.localStorage.setItem(`degreeInfo:${props.degreeName}`, JSON.stringify(degreeInfo));
        }
    }, [updateDegreeInfo])

    return (
        <div className='pt-1'>
            <div className='d-flex align-items-center justify-content-between'>
                <span style={{color: 'rgb(237, 191, 255)'}}>{processDegreeName(props.degreeName)}</span>
                <div className='d-flex'>
                    <div>
                        <IconButton color='secondary' onClick={() => setCollapse(! isCollapse)}>
                            {isCollapse ? <UnfoldMoreIcon /> : <UnfoldLessIcon />}  
                        </IconButton>
                    </div>
                    <div>
                        <IconButton color='secondary' onClick={props.removeItSelf}>
                            <DeleteIcon/>
                        </IconButton>
                    </div>
                </div>
            </div>

            <div style={{display: isCollapse ? 'none' : 'inline'}}>
                <SelectionCellProducer  setUpdateDegreeInfo = {setUpdateDegreeInfo}
                                        indentLevel = {0} 
                                        colorIdx = {props.colorIdx} 
                                        requirement = {degreeInfo}
                                        cellIdToInqueue = {props.cellIdToInqueue}
                                        setRowIdToRemove = {props.setRowIdToRemove}
                                        />
            </div>
        </div>
    );
}