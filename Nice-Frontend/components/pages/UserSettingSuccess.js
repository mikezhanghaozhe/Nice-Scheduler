import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { Scrollbars } from 'react-custom-scrollbars';
import { useRouter } from 'next/router';
import ReactTooltip from 'react-tooltip';
import { spacing } from '@mui/system';
import {getSession} from 'next-auth/react';
import homeBalls2 from '../images/SVG/homeBalls2.png';
import presetBg from "../images/SVG/presetBg.png";
import * as CONSTANTS from '../../components/Constants';
import SearchBarDegree from '../BackgroundElements/coolstart/SearchBarDegree';
import SearchBarClass from '../BackgroundElements/coolstart/SearchBarClass'
import { useAppContext } from '../../context/AppContext';
import MySpinner from '../BackgroundElements/Spinner';
import Check from '../BackgroundElements/Check';
import UserSettingCard from '../BackgroundElements/UserSettingCard';

export default function UserSettingSuccess(props) {
    const [readOnly, setReadOnly] = useState(true);
    const [submitBtn, setSubmitBtn] = useState("Submit");
    const [submitSuccess, setSubmitSuccess] = useState(false);

    const router = useRouter();
    const [txtAppear, setTxtAppear] = useState(<h3 style={{position: "relative", visibility: "hidden"}} > Plan your time at Rice.</h3>);
    const [bgTransparent, setBgTransparent] = useState("")
    const [bgBallImg, setBallImg] = useState(<Image src={homeBalls2} priority={true} style={{visibility: "hidden"}}/>)
    const [ballScale, setBallScale] = useState("")
    const [hoverExplore, setExplore] = useState("hidden");

    const [studentGrade, setStudentGrade] = useState(props.student_grade);
    const [studentSemester, setStudentSemester] = useState(props.student_semester);

    const [planMajor, setPlanMajor] = useState(props.major);
    const [planMinor, setPlanMinor] = useState(props.minor);
    const [courseTaken, setCourseTaken] = useState(props.courseTaken);
    const stateRef = useRef();
    stateRef.planMajor = planMajor;
    stateRef.planMinor = planMinor;
    stateRef.courseTaken = courseTaken;

    const context = useAppContext();
    const userName = context.session.user.name;
    const email = context.session.user.email;

    const [isMounted,setIsMounted] = useState(false); 

    useEffect(()=>{
        setIsMounted(true);
    }, [])

    async function onFormSubmit(e){
        e.preventDefault();
        setSubmitBtn(<MySpinner color="white" size='sm'/>)
        const gradute_year = e.target.elements['gradute year'].value;
        const student_category = e.target.elements['student category'].value;
        const student_grade = e.target.elements['student grade'].value;
        const student_semester = e.target.elements['student semester'].value;
        const transfer_credit = e.target.elements['transfer credit'].value;
        const transfer_credit_major = e.target.elements['transfer credit major'].value;
        const transfer_credit_minor = e.target.elements['transfer credit minor'].value;

        let courseTaken = stateRef.courseTaken.filter(({yearPos, semesterPos}) => yearPos < student_grade || 
                                                                                    (yearPos == student_grade && semesterPos < student_semester));

        for(let year = 1; year <= student_grade ; year++){
            for(let semester = 1 ; semester <= (year == student_grade ? student_semester - 1 : 3); semester++){
                if(courseTaken.findIndex(course => course.yearPos === year && course.semesterPos === semester) === -1){
                    courseTaken = [...courseTaken, {courses: [], semesterPos: semester, yearPos: year, isFuture: false}]
                }
            }
        }

        const {user} = await getSession();
        const {id} = user;
        
        fetch(process.env.NEXT_PUBLIC_MONGO_USERINFO_REQUEST_URL, {
            method: 'PUT',
            body: JSON.stringify({
              requestType: CONSTANTS.REQUESTTYPE_USERINFO_UPLOADUSERSETTING,
              userId: id,
              major: stateRef.planMajor,
              minor: stateRef.planMinor,
              courseTaken: courseTaken,
              gradute_year: gradute_year,
              student_category: student_category,
              student_grade: student_grade,
              student_semester: student_semester,
              transfer_credit: transfer_credit,
              transfer_credit_major: transfer_credit_major,
              transfer_credit_minor: transfer_credit_minor
            })
          })
        setSubmitBtn(<Check/>);
        setSubmitSuccess(true);
        setTimeout(()=>{
            setReadOnly(true);
            setSubmitBtn("Submit");
            setSubmitSuccess(false);
        }, 1000)

        router.reload();
    }

    function onExplore(e){
        e.preventDefault();
        router.push("/")
    }

    useEffect(()=>{
        const txt = <h4 className="appear-down" style={{position: "relative"}}>Plan your time at Rice.</h4>
        const ballImg = <Image src={homeBalls2} priority={true} className={"appear-down"}/>
        setTimeout(()=>{
            setBgTransparent("bg-transparent")
        }, 1400)
        setTimeout(()=>{
            setBallImg(ballImg)
        }, 400)
        setTimeout(()=>{
            setTxtAppear(txt)
        }, 900)

    }, [])

    return (
        <div className="text-white bg-black p-0 degree-scrollbar-wrapper" style={{width: "100vw"}}>
            <h1 className='appear' style={{position: "absolute", top: "22%", left: "14%"}}>My Account Info</h1>
            <div style={{position: "absolute", left: "0px", top: "0px", width: "100%", opacity: 0.7}}>
                <Image src={presetBg} priority={true}/>
            </div>
            <div style={{position: "absolute", left: "0px", top: "0px"}}>
                <div className={'box-black move-right ' + bgTransparent}></div>
            </div>
            <div className="row position-relative box-expand-horizontal">
                <div className="text-center box-expand-vertical col-12 col-sm-6 d-flex flex-column justify-content-center align-items-center p-5 mt-5">
                    <div className='mt-4'>{txtAppear}</div>
                    <div className={'px-5 pt-0 overflow-show ' + ballScale} 
                        onMouseEnter={()=>{setBallScale("scale-up"); setExplore("visible")}} 
                        onMouseLeave={()=>{setBallScale("scale-origin"); setExplore("hidden")}}
                        onClick={(e)=>{onExplore(e)}}
                        style={{cursor: "pointer"}}>
                        {bgBallImg}
                    </div>
                    <div className='move-text-spotlight' style={{visibility: hoverExplore}}> <font style={{letterSpacing: "-4px", fontWeight: "bold", paddingRight: "5px"}}> {"<<"}</font> Go Explore </div>
                </div>
                <div className="col-12 col-sm-6 d-flex align-items-end pb-5">
                    <div style={{position: "relative", height: "88vh", overflow: "hidden", width: "100%", backgroundColor: "rgba(50, 50, 50, 0.5)"}} 
                    className="p-1 pb-5 mb-4 sm-rounded-corners appear-up-delay">
                      <div className='d-flex justify-content-end color-light-purple mx-3 mt-2'>
                        <div style={{width: "fit-content",cursor: "pointer"}} onClick={()=>setReadOnly(false)} className="d-flex">
                            <div className='mx-2' style={{fontSize:"10pt"}}>Edit my Account Info</div>
                            <i className="bi bi-pen"></i>
                        </div>
                      </div>
                        <Scrollbars style={{ width: "100%", height: "100%"}} universal autoHide 
                        renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}
                        renderTrackVertical={({style, ...props}) => <div {...props} style={{...style}} className="track-vertical"/>}
                        >
                            <form onSubmit = {onFormSubmit} className = "px-4"> 
                                <div className='mb-2 d-flex'><b>My Name :</b> <div className='mx-3'>{userName}</div></div>
                                <div className='mb-2 d-flex'><b>My GMail account :</b> <div className='mx-3'>{email}</div></div>
                                <div className="d-flex mb-2 align-items-center">
                                    <div className="my-3">I am a <font className="color-light-red ms-2 me-1">*</font></div>
                                    <select name='student category' className="form-select mx-1" style={{width: "13vw"}} required disabled={readOnly} defaultValue={props.student_category}>
                                        <option value="">Please Select</option>
                                        <option value="Undergraduate">Undergraduate</option>
                                        <option value="Graduate">Graduate</option>
                                    </select>
                                </div>
                                <div className="d-flex mb-2 align-items-center">
                                    <div className="my-3">I am at my <font className="color-light-red ms-2 me-1">*</font></div>
                                    <select name='student grade' className="form-select mx-1" style={{width: "13vw"}} required disabled={readOnly}
                                        onChange={(e)=> {setStudentGrade(e.target.value)}} defaultValue={studentGrade}>
                                        <option value="">Please Select</option>
                                        <option value={1}>Freshman</option>
                                        <option value={2}>Sophomore</option>
                                        <option value={3}>Junior</option>
                                        <option value={4}>Senior</option>
                                    </select>
                                    <select name='student semester' className="form-select mx-1" style={{width: "13vw"}} required disabled={readOnly}
                                        onChange={(e)=> {setStudentSemester(e.target.value)}} defaultValue={studentSemester}>
                                        <option value="">Please Select</option>
                                        <option value={1}>Fall</option>
                                        <option value={2}>Spring</option>
                                        <option value={3}>Summer</option>
                                    </select>
                                </div>

                                <div className="mb-3">
                                    <div className="mt-3 mb-1">Courses I have taken: </div>
                                    {
                                        Array.from({length: studentGrade}, (_, i) => i + 1).map((yearPos, idx)=>
                                            <div className='d-flex mb-1 justify-content-between align-items-center' key={idx}>
                                                {
                                                    Array.from({length: (yearPos == studentGrade ? studentSemester - 1 : 3)}, (_, i) => i + 1).map((semesterPos, jdx)=>
                                                        <div key={jdx} style={{width: "100%"}}>
                                                            <SearchBarClass readOnly = {readOnly} courseTaken = {courseTaken} setCourseTaken = {setCourseTaken} yearPos = {yearPos} semesterPos={semesterPos}/>
                                                        </div>
                                                    )
                                                }
                                            </div>
                                        )
                                    }
                                </div>

                                <div className="d-flex">
                                    <div className="my-3">I have</div>
                                    <div className='input-group-sm mx-3 d-flex align-items-center'>
                                      <input name='transfer credit' type="number" className="form-control rounded text-center" readOnly={readOnly} defaultValue = {props.transfer_credit}/>
                                    </div>
                                    <div className="my-3"> transfer credits. Among them,</div>
                                </div>
                                <div>
                                    <div className="d-flex ps-3">
                                        <div className='input-group-sm mx-3 d-flex align-items-center'>
                                        <input name='transfer credit major' type="number" className="form-control rounded text-center" readOnly={readOnly} defaultValue = {props.transfer_credit_major}/>
                                        </div>
                                        <div className="my-3"> credits can fulfill my major requirement, and</div>
                                    </div>
                                    <div className='d-flex mb-3 ps-3'>
                                        <div className='input-group-sm mx-3 d-flex align-items-center'>
                                        <input name='transfer credit minor' type="number" className="form-control rounded text-center" readOnly={readOnly} defaultValue = {props.transfer_credit_minor}/>
                                        </div>
                                        <div className="my-3"> credits can fulfill my minor requirement.</div>
                                    </div>
                                </div>
                               
                                
                               <hr/>

                                <div className="d-flex mb-3">
                                    <div className="my-3">I plan to graduate using <font className="color-light-red ms-2 me-1">*</font></div>
                                    <div className='input-group-sm me-3 d-flex align-items-center'>
                                      <input name='gradute year' type="number" className="form-control rounded text-center" required readOnly={readOnly} defaultValue = {props.gradute_year}/>
                                    </div>
                                    <div className="my-3">year(s). </div>
                                </div>
                                <div className="d-flex mb-3 justify-content-between align-items-center">
                                    <div> My Planned Major(s): </div>
                                    <div style={{width: "100%"}}>
                                        <SearchBarDegree readOnly = {readOnly} planMajor = {planMajor} planMinor = {planMinor} setPlanMajor = {setPlanMajor}/>
                                    </div>
                                </div>
                                <div className="d-flex mb-3 justify-content-between align-items-center">
                                    <div> My Planned Minor(s): </div>
                                    <div style={{width: "100%"}}>
                                        <SearchBarDegree readOnly = {readOnly} planMajor = {planMajor} planMinor = {planMinor} setPlanMinor = {setPlanMinor}/>
                                    </div>
                                </div>
                                


                                {readOnly ? <></> : 
                                <div className='d-flex justify-content-end align-items-center'>
                                    {submitSuccess? <div className='mx-2'>Changes successfully saved.</div> : <></>}
                                    <button type="submit" className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">{submitBtn}</button>
                                </div>
                                }
                            
                            </form>
                        </Scrollbars>

                        <div className='user-setting-gradient-border-up' style={{width: "100%", height: "10px", position: "absolute", left: 0, bottom: 15}}></div>

                    </div>
                    
                </div>
            </div>

            
        </div>
    );
}
