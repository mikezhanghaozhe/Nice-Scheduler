import React, {useState, useEffect} from 'react';
import Typography from "@mui/material/Typography";
import Tooltip from '@mui/material/Tooltip';
import IconButton from '@mui/material/IconButton';
import { blue } from '@mui/material/colors';
import UnfoldMoreIcon from '@mui/icons-material/UnfoldMore';
import UnfoldLessIcon from '@mui/icons-material/UnfoldLess'; 
import { DropdownButton, Dropdown, Button, ButtonGroup } from 'react-bootstrap';
import Table from 'react-bootstrap/Table';
import EvalScore from './EvalScore';

export default function EvalScoresSuccess(props){
    const [isCollapse, setCollapse] = useState(false);

    const [ifInsSet, setIfInsSet] = useState(false);
    const [instructor, setInstructor] = useState("");

    const [ifYsSet, setIfYsSet] = useState(false);
    const [yearSem, setYearSem] = useState("");

    const [specScore, setSpecScore] = useState();
    const [ifspecScoreSet, setIfspecScoreSet] = useState(false);

    useEffect(()=>{
        // load memorized instructor and year semester
        if(props.instructorYS){
            const {instructor, yearSem} = props.instructorYS;
            if(instructor && yearSem){
                setInstructor(instructor);
                setIfInsSet(true);
                
                setYearSem(yearSem);
                setIfYsSet(true);
            }
        }
    },[])
    
    useEffect(()=>{
        if(ifInsSet && ifYsSet){
            props.setCommentInsYS({instructor: instructor, yearSem: yearSem});
            
            const scores = props.scores.filter((score)=>score.instructor === instructor && yearSem === `${score.year} ${score.semester}`);

            for(let score of scores){
                if(score.instructor_evaluations){
                    setSpecScore(score);
                    setIfspecScoreSet(true);
                    return;
                }
            }
            
            setSpecScore(scores[0]);
            setIfspecScoreSet(true);
        }
    },[instructor, yearSem]);

    const onReset = () => {
        setInstructor("");
        setIfInsSet(false);
        
        setYearSem("");
        setIfYsSet(false);

        setIfspecScoreSet(false);

        props.setCommentInsYS({});
    }

    return (
        <>
            <Typography color="white">
                <span style={{      fontSize: '14pt',
                                    paddingTop: '25pt',
                                    fontFamily: 'Poppins',
                                    fontWeight: 'bold',}}>
                    Course Evaluation
                </span>
                <Tooltip style={{color: blue[50]}} title= {isCollapse ? "Expand" : "Collapse"}>
                    <IconButton onClick={() => setCollapse(! isCollapse)}>
                        {isCollapse ? <UnfoldMoreIcon /> : <UnfoldLessIcon />}  
                    </IconButton>
                </Tooltip>
            </Typography>
            {
                Object.keys(props.ysToInstrDic).length === 0
                ?
                <div className='color-light-grey d-flex flex-column justify-content-center align-items-center'>
                    <i className="bi bi-folder-x fs-2"></i>
                    <div>No past year evaluation available for this course.</div>
                </div>
                
                :
                <div style={{display: isCollapse ? 'none' : 'inline'}}>
                    <div style={{fontSize: '10pt'}} className="mx-3">
                        <div>
                            <div className='container-fluid d-flex p-0 open-sans'>
                                <>
                                    <Dropdown onSelect={(e)=>{setInstructor(e);setIfInsSet(true);}} as={ButtonGroup} className="d-inline me-3 mb-0" autoClose="inside">
                                        <Dropdown.Toggle className="drop-down-purple m-0 p-0 px-1" >
                                            {ifInsSet ? instructor : 'Instructor'}
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            {
                                                ifYsSet
                                                ?
                                                Array.from(props.ysToInstrDic[yearSem]).map((instructor, idx)=>
                                                    <Dropdown.Item key={idx} eventKey={`${instructor}`}>{`${instructor}`}</Dropdown.Item>
                                                )
                                                :
                                                Object.keys(props.instrToYsDic).map((instructor, idx)=>
                                                    <Dropdown.Item key={idx} eventKey={`${instructor}`}>{`${instructor}`}</Dropdown.Item>
                                                )
                                            }
                                        </Dropdown.Menu>
                                    </Dropdown>
                                    <Dropdown onSelect={(e)=>{setYearSem(e);setIfYsSet(true);}} as={ButtonGroup} className="d-inline me-3 mb-0" autoClose="inside">
                                        <Dropdown.Toggle className="drop-down-purple m-0 p-0 px-1" >
                                            {ifYsSet ? yearSem : 'Year'}
                                        </Dropdown.Toggle>
                                        <Dropdown.Menu>
                                            {
                                                ifInsSet
                                                ?
                                                Array.from(props.instrToYsDic[instructor]).map((yearSem, idx)=>
                                                    <Dropdown.Item key={idx} eventKey={`${yearSem}`}>{`${yearSem}`}</Dropdown.Item>
                                                )
                                                :
                                                Object.keys(props.ysToInstrDic).map((yearSem, idx)=>
                                                    <Dropdown.Item key={idx} eventKey={`${yearSem}`}>{`${yearSem}`}</Dropdown.Item>
                                                )
                                            }
                                        </Dropdown.Menu>
                                    </Dropdown>
                                    <i className="bi bi-arrow-counterclockwise color-light-purple fs-5" onClick={onReset} style={{cursor: "pointer"}}></i>
                                </>
                            </div>
                        </div>
                        {
                            ifspecScoreSet
                            ?
                            <>
                                <div>
                                    <h6 className='mt-3' style={{color:'white', fontWeight: "bold"}}>Course Evaluation</h6>
                                    <p>
                                        <font className="color-light-green">higher than average</font> 
                                        <font className="color-light-grey">{" | "}</font>
                                        <font className="color-light-red">lower than average, heavier workload</font>
                                    </p>
                                    <Table striped borderless={true} size="sm" className='mb-0 text-black'>
                                        <thead className='color-mid-grey'>
                                            <tr>
                                            <th>Ratings</th>
                                            <th>Class Mean</th>
                                            <th>Rice Mean</th>
                                            <th>Responses</th>
                                            </tr>
                                        </thead>

                                        <tbody>
                                            <EvalScore  text='Course Organization:' 
                                                        classmean={specScore.organization['Class Mean']} 
                                                        ricemean={specScore.organization['Rice Mean']}
                                                        responses={specScore.organization['Responses']}/>
                                            <EvalScore  text='Assignment Quality:' 
                                                        classmean={specScore.assignment['Class Mean']} 
                                                        ricemean={specScore.assignment['Rice Mean']}
                                                        responses={specScore.assignment['Responses']}/>
                                            <EvalScore  text='Overall Rating:' 
                                                        classmean={specScore.overall_quality['Class Mean']} 
                                                        ricemean={specScore.overall_quality['Rice Mean']}
                                                        responses={specScore.overall_quality['Responses']}/>
                                            <EvalScore  text='Course Challenge:' 
                                                        classmean={specScore.challenge['Class Mean']} 
                                                        ricemean={specScore.challenge['Rice Mean']}
                                                        responses={specScore.challenge['Responses']}/>
                                            <EvalScore  text='Course Workload:' 
                                                        classmean={specScore.workload['Class Mean']} 
                                                        ricemean={specScore.workload['Rice Mean']}
                                                        responses={specScore.workload['Responses']}/>
                                            <EvalScore  text='Expected Grade:' 
                                                        classmean={specScore.expected_grade['Class Mean']} 
                                                        ricemean={specScore.expected_grade['Rice Mean']}
                                                        responses={specScore.expected_grade['Responses']}/>
                                        </tbody>
                                    </Table>
                                    <div className='d-flex justify-content-end'>
                                        <Button onClick={()=>{props.setExpand();props.setCommentType("Course");}} className='btn btn-secondary btn-sm bg-transparent border-transparent color-light-purple mt-0'> Student comments {'>>'} </Button>
                                    </div>
                                </div>
                                {
                                    specScore.instructor_evaluations.map((instructor_evaluation,idx)=>
                                    <div key={idx}>
                                        <h6 className='mt-2' style={{color:'white', fontWeight: "bold"}}>{`Instructor Evaluation: ${instructor_evaluation.instructor}`}</h6>
                                        <p>
                                            <font className="color-light-green">higher than average, stronger agreement</font>
                                            <font className="color-light-grey">{" | "}</font>
                                            <font className="color-light-red">lower than average</font>
                                        </p>
                                        <Table striped borderless={true} size="sm" className='text-black'>
                                            <thead className='color-mid-grey'>
                                                <tr>
                                                <th>Ratings</th>
                                                <th>Class Mean</th>
                                                <th>Rice Mean</th>
                                                <th>Responses</th>
                                                </tr>
                                            </thead>

                                            <tbody>
                                                <EvalScore  text='Organization:' 
                                                            classmean={instructor_evaluation.Organization['Class Mean']} 
                                                            ricemean={instructor_evaluation.Organization['Rice Mean']}
                                                            responses={instructor_evaluation.Organization['Responses']}/>
                                                <EvalScore  text='Presentation:' 
                                                            classmean={instructor_evaluation.Presentation['Class Mean']} 
                                                            ricemean={instructor_evaluation.Presentation['Rice Mean']}
                                                            responses={instructor_evaluation.Presentation['Responses']}/>
                                                <EvalScore  text='Responsiveness:' 
                                                            classmean={instructor_evaluation.Responsiveness['Class Mean']} 
                                                            ricemean={instructor_evaluation.Responsiveness['Rice Mean']}
                                                            responses={instructor_evaluation.Responsiveness['Responses']}/>
                                                <EvalScore  text='Independence:' 
                                                            classmean={instructor_evaluation.Independence['Class Mean']} 
                                                            ricemean={instructor_evaluation.Independence['Rice Mean']}
                                                            responses={instructor_evaluation.Independence['Responses']}/>
                                                <EvalScore  text='Stimulation:' 
                                                            classmean={instructor_evaluation.Stimulation['Class Mean']} 
                                                            ricemean={instructor_evaluation.Stimulation['Rice Mean']}
                                                            responses={instructor_evaluation.Stimulation['Responses']}/>
                                                <EvalScore  text='Knowledge:' 
                                                            classmean={instructor_evaluation.Knowledge['Class Mean']} 
                                                            ricemean={instructor_evaluation.Knowledge['Rice Mean']}
                                                            responses={instructor_evaluation.Knowledge['Responses']}/>
                                                <EvalScore  text='Effectiveness:' 
                                                            classmean={instructor_evaluation.Effectiveness['Class Mean']} 
                                                            ricemean={instructor_evaluation.Effectiveness['Rice Mean']}
                                                            responses={instructor_evaluation.Effectiveness['Responses']}/>
                                                <EvalScore  text='Responsibility:' 
                                                            classmean={instructor_evaluation.Responsibility['Class Mean']} 
                                                            ricemean={instructor_evaluation.Responsibility['Rice Mean']}
                                                            responses={instructor_evaluation.Responsibility['Responses']}/>
                                                <EvalScore  text='Class Atmosphere:' 
                                                            classmean={instructor_evaluation.Class_Atmosphere['Class Mean']} 
                                                            ricemean={instructor_evaluation.Class_Atmosphere['Rice Mean']}
                                                            responses={instructor_evaluation.Class_Atmosphere['Responses']}/>
                                            </tbody>
                                        </Table>
                                        <div className='d-flex justify-content-end'>
                                            <Button onClick={()=>{props.setExpand();props.setCommentType(instructor_evaluation.instructor);}} className='btn btn-secondary btn-sm bg-transparent border-transparent color-light-purple mt-0'> Student comments {'>>'} </Button>
                                        </div>
                                    </div>)
                                }
                            </>
                            :
                            <></>
                        }


                    </div>
                </div>
            }
        </>
    )
}