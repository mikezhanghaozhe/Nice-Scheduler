import React, { useState } from 'react';
import Typography from "@mui/material/Typography";
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import { blue } from '@mui/material/colors';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess';

export default function Description({catalogInfo}){
    const [isCollapse, setCollapse] = useState(false);

    return (
        <>
            <Typography color="white">
                <span style={{      fontSize: '14pt',
                                    paddingTop: '25pt',
                                    marginLeft: '0',
                                    marginRight: '0',
                                    marginBottom: 0,
                                    paddingBottom: 0,
                                    fontWeight: 'bold',
                            }}>
                    Course Description
                </span>
                <Tooltip style={{color: blue[50]}} title= {isCollapse ? "Expand" : "Collapse"}>
                    <IconButton style={{color: blue[50]}} onClick={() => setCollapse(! isCollapse)} size="small">
                        {isCollapse ? <UnfoldMoreIcon /> : <UnfoldLessIcon />}  
                    </IconButton>
                </Tooltip>
            </Typography>
            {
                isCollapse
                ?
                <></>
                :
                <div>
                    <div style={{marginLeft: '.5cm', fontSize: '12pt', paddingRight: 10}} className="mb-3 mt-2">
                        <strong>Course Name: </strong>{catalogInfo.Name}<br/>
                        <strong>Long Title: </strong>{catalogInfo.LTitle}<br/>
                        <strong>Credit Hours: </strong>{catalogInfo.Credit}<br/>
                        <strong>Course Department: </strong>{catalogInfo.Department}<br/>
                        <strong>Language of Instruction: </strong>{catalogInfo.Linstruct}<br/>
                        <strong>Course Description: </strong><br/>
                        <span style={{marginLeft: '1cm'}}>{catalogInfo.Description}</span>
                    </div>
                </div>
            }
        </>
      )
}