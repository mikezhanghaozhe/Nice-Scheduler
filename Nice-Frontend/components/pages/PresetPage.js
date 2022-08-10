import React, { useEffect, useState, useRef } from 'react';
import Image from 'next/image';
import { Scrollbars } from 'react-custom-scrollbars';
import { useRouter } from 'next/router';
import { spacing } from '@mui/system';
import {getSession} from 'next-auth/react';
import homeBalls2 from '../images/SVG/homeBalls2.png';
import presetBg2 from "../images/SVG/presetBg2.svg";
import * as CONSTANTS from '../../components/Constants';
import SearchBarDegree from '../BackgroundElements/coolstart/SearchBarDegree';
import SearchBarClass from '../BackgroundElements/coolstart/SearchBarClass'
import ChartYearTable from '../Table/ChartTable/ChartYearTable';
import Skip from '../BackgroundElements/coolstart/Skip';
import MySpinner from '../BackgroundElements/Spinner';

export default function PresetPage() {
    const router = useRouter();
    const [bgTransparent, setBgTransparent] = useState("")
    const [startPlanBtn, setStartPlanBtn] = useState("Start My Planning")

    const [studentGrade, setStudentGrade] = useState();
    const [studentSemester, setStudentSemester] = useState();
    const [studentCategory, setStudentCategory] = useState();
    const [studentGraduateYears, setStudentGraduateYears] = useState();

    const [planMajor, setPlanMajor] = useState([]);
    const [planMinor, setPlanMinor] = useState([]);
    const [transferCredit, setTransferCredit] = useState();
    const [transferCreditMajor, setTransferCreditMajor] = useState();
    const [transferCreditMinor, setTransferCreditMinor] = useState();

    const [courseTaken, setCourseTaken] = useState([]);
    
    const [move, setMove] = useState(0);
    const ref = useRef(null);

    const stateRef = useRef();
    stateRef.planMajor = planMajor;
    stateRef.planMinor = planMinor;
    stateRef.courseTaken = courseTaken;
    stateRef.studentGrade = studentGrade;
    stateRef.studentSemester = studentSemester;
    stateRef.studentCategory = studentCategory;
    stateRef.studentGraduateYears = studentGraduateYears;
    stateRef.transferCredit = transferCredit;
    stateRef.transferCreditMajor = transferCreditMajor;
    stateRef.transferCreditMinor = transferCreditMinor;

    async function onFormSubmit(e){
        e.preventDefault();
        setStartPlanBtn(<MySpinner color="white" size="sm"/>)

        let planMajor = stateRef.planMajor;
        let planMinor = stateRef.planMinor;
        let studentGrade = stateRef.studentGrade;
        let studentSemester = stateRef.studentSemester;
        let studentCategory = stateRef.studentCategory;
        let studentGraduateYears = stateRef.studentGraduateYears;
        let transferCredit = stateRef.transferCredit;
        let transferCreditMajor = stateRef.transferCreditMajor;
        let transferCreditMinor = stateRef.transferCreditMinor;

        let courseTaken = stateRef.courseTaken.filter(({yearPos, semesterPos}) => yearPos < studentGrade || 
                                                            (yearPos == studentGrade && semesterPos < studentSemester));

        for(let year = 1; year <= studentGrade ; year++){
            for(let semester = 1 ; semester <= (year == studentGrade ? studentSemester - 1 : 3); semester++){
                if(courseTaken.findIndex(({yearPos, semesterPos}) => yearPos === year && semesterPos === semester) === -1){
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
              major: planMajor,
              minor: planMinor,
              courseTaken: courseTaken,
              gradute_year: studentGraduateYears,
              student_category: studentCategory,
              student_grade: studentGrade,
              student_semester: studentSemester,
              transfer_credit: transferCredit,
              transfer_credit_major: transferCreditMajor,
              transfer_credit_minor: transferCreditMinor
            })
          })
        setStartPlanBtn("You are all set!")
        setTimeout(()=>{
            router.push('/degreetable')
        }, 500)
    }

    function onExplore(e){
        e.preventDefault();
        router.push("/")
    }

    useEffect(()=>{
        setTimeout(()=>{
            setBgTransparent("bg-transparent")
        }, 1900)
    }, [])

    return (
        <div className="text-white bg-black p-0 degree-scrollbar-wrapper">
            <div style={{position: "absolute", left: "0px", top: "15%", width: "100%", opacity: 0.5}}>
                <Image src={presetBg2} priority={true}/>
            </div>
            <div style={{position: "absolute", left: "0px", top: "0px"}}>
                <div className={'box-black move-right ' + bgTransparent}></div>
            </div>
            <div className='d-flex flex-column justify-content-center align-items-center box-expand-vertical position-relative'>
                <h1>We customize.</h1>
                <h5 className='appear'>Please fill in the information below to customize your plan.</h5>
                <div className="container rounded-corners appear-up-delay" 
                style={{backgroundColor: "rgba(50, 50, 50, 0.7)", width: "50vw", height: "50vh", overflow: "hidden"}}>
                    <Scrollbars style={{ width: "100%", height: "100%"}} universal autoHide ref={ref}
                        renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}
                        renderTrackVertical={({style, ...props}) => <div {...props} style={{...style}} className="track-vertical"/>}
                    >
                        <div className='d-flex'  style={{transform:`translateX(${move}vw)`, transitionDuration: "1s", width: "300vw"}}>
                            <div className='ppt-list-item p-5'>
                                <form className='ppt-list-item'
                                    onSubmit={(e)=> {
                                    e.preventDefault();
                                    setStudentCategory(e.target.elements['student category'].value);
                                    setMove(move - 50)} }>
                                    <div className="d-flex mb-2 align-items-center">
                                        <div className="my-3">I am a(n) <font className="color-light-red ms-2 me-1">*</font></div>
                                        <select name='student category' className="form-select mx-1" style={{width: "13vw"}} required >
                                            <option value="">Please Select</option>
                                            <option value="Undergraduate">Undergraduate</option>
                                            <option value="Graduate">Graduate</option>
                                        </select>
                                    </div>
                                    <div className='d-flex justify-content-end mt-4'>
                                        <button type = "submit"
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">Next {">>"}</button>
                                    </div>
                                </form>
                            </div>

                            <div className='ppt-list-item p-5'>
                                <form onSubmit={(e)=> {
                                    e.preventDefault();
                                    setMove(move - 50)} }>
                                    <div className="d-flex mb-2 align-items-center">
                                        <div className="my-3">I'm about to start my <font className="color-light-red ms-2 me-1">*</font></div>
                                        <select name='student grade' className="form-select mx-1" style={{width: "13vw"}} required 
                                            onChange={(e)=> {setStudentGrade(e.target.value)}}>
                                            <option value="">Please Select</option>
                                            <option value={1}>Freshman</option>
                                            <option value={2}>Sophomore</option>
                                            <option value={3}>Junior</option>
                                            <option value={4}>Senior</option>
                                        </select>
                                        <select name='student semester' className="form-select mx-1" style={{width: "13vw"}} required 
                                            onChange={(e)=> {setStudentSemester(e.target.value)}}>
                                            <option value="">Please Select</option>
                                            <option value={1}>Fall</option>
                                            <option value={2}>Spring</option>
                                            <option value={3}>Summer</option>
                                        </select>
                                    </div>
                                    <div className='d-flex justify-content-end mt-4'>
                                        <button type = "button" onClick={()=>setMove(move + 50)}
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 mx-2 glowing-border-purple border-transparent"> {"<<"} Back</button>
                                        <button type = "submit"
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">Next {">>"}</button>
                                    </div>
                                </form>
                            </div>
                            <div className='ppt-list-item p-5'>
                                <form onSubmit={(e)=> {
                                    e.preventDefault();
                                    setMove(move - 50);
                                    ref.current.scrollToTop()}}>
                                    <div className='mb-3'>
                                    <div>Courses I have taken:</div>
                                    {
                                        Array.from({length: studentGrade}, (_, i) => i + 1).map((yearPos, idx)=>
                                            <div className='d-flex mb-1 justify-content-between align-items-center' key={idx}>
                                                {
                                                    Array.from({length: (yearPos == studentGrade ? studentSemester - 1 : 3)}, (_, i) => i + 1).map((semesterPos, jdx)=>
                                                        <div key={jdx} style={{width: "100%"}}>
                                                            <SearchBarClass courseTaken = {courseTaken} setCourseTaken = {setCourseTaken} yearPos = {yearPos} semesterPos={semesterPos}/>
                                                        </div>
                                                    )
                                                }
                                            </div>
                                        )
                                    }
                                    </div>
                                    <div className='d-flex justify-content-end mt-4'>
                                        <Skip/>
                                        <button type = "button" onClick={()=>setMove(move + 50)}
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 mx-2 glowing-border-purple border-transparent"> {"<<"} Back</button>
                                        <button type = "submit"
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">Next {">>"}</button>
                                    </div>
                                </form>
                            </div>

                            <div className='ppt-list-item p-5'>
                                <form className='ppt-list-item'
                                    onSubmit={(e)=> {
                                    e.preventDefault();

                                    setTransferCredit(e.target.elements['transfer credit'].value);
                                    setTransferCreditMajor(e.target.elements['transfer credit major'].value);
                                    setTransferCreditMinor(e.target.elements['transfer credit minor'].value);

                                    setMove(move - 50)} }>
                                    <div className="d-flex">
                                        <div className="my-3">I have</div>
                                        <div className='input-group-sm mx-3 d-flex align-items-center'>
                                        <input name='transfer credit' type="number" className="form-control rounded text-center" defaultValue={0}/>
                                        </div>
                                        <div className="my-3"> transfer credits. Among them,</div>
                                        </div>
                                    <div>
                                        <div className="d-flex ps-3">
                                            <div className='input-group-sm mx-3 d-flex align-items-center'>
                                            <input name='transfer credit major' type="number" className="form-control rounded text-center" defaultValue={0}/>
                                            </div>
                                            <div className="my-3"> credits can fulfill my major requirement, and</div>
                                        </div>
                                        <div className='d-flex mb-3 ps-3'>
                                            <div className='input-group-sm mx-3 d-flex align-items-center'>
                                            <input name='transfer credit minor' type="number" className="form-control rounded text-center" defaultValue={0}/>
                                            </div>
                                            <div className="my-3"> credits can fulfill my minor requirement.</div>
                                        </div>
                                    </div>
                                    <div className='d-flex justify-content-end mt-4'>
                                        <Skip/>
                                        <button type = "button" onClick={()=>setMove(move + 50)}
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 mx-2 glowing-border-purple border-transparent"> {"<<"} Back</button>
                                        <button type = "submit"
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">Next {">>"}</button>
                                    </div>
                                </form>
                            </div>

                            <div className='ppt-list-item p-5'>
                                <form className='ppt-list-item'
                                    onSubmit={(e)=> {
                                    e.preventDefault();
                                    setStudentGraduateYears(e.target.elements['gradute year'].value);
                                    setMove(move - 50)} }>
                                    <div className="d-flex mb-3">
                                        <div className="my-3">I plan to graduate using <font className="color-light-red ms-2 me-1">*</font></div>
                                        <input name='gradute year' type="number" className="my-2 me-3 rounded text-center" required/>
                                        <div className="my-3">year(s). </div>
                                    </div>
                                    <div className='d-flex justify-content-end mt-4'>
                                        <button type = "button" onClick={()=>setMove(move + 50)}
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 mx-2 glowing-border-purple border-transparent"> {"<<"} Back</button>
                                        <button type = "submit"
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">Next {">>"}</button>
                                    </div>
                                </form>
                            </div>

                            <div className='ppt-list-item p-5'>
                                <form className='ppt-list-item'
                                    onSubmit={(e)=> {
                                        onFormSubmit(e); 
                                    }}>
                                    <div className="d-flex mb-3 justify-content-between align-items-center">
                                        <div> My Planned Major(s): </div>
                                        <div style={{width: "100%"}}>
                                            <SearchBarDegree planMajor = {planMajor} planMinor = {planMinor} setPlanMajor = {setPlanMajor}/>
                                        </div>
                                    </div>
                                    <div className="d-flex mb-3 justify-content-between align-items-center">
                                        <div> My Planned Minor(s): </div>
                                        <div style={{width: "100%"}}>
                                            <SearchBarDegree planMajor = {planMajor} planMinor = {planMinor} setPlanMinor = {setPlanMinor}/>
                                        </div>
                                    </div>
                                
                                    <div className='d-flex justify-content-end align-items-center mt-4'>
                                        <Skip/>
                                        <button type = "button" onClick={()=>setMove(move + 50)}
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 mx-2 glowing-border-purple border-transparent"> {"<<"} Back</button>
                                        <button type = "submit"
                                        className="rounded-corners bg-mid-purple text-white px-3 py-2 glowing-border-purple border-transparent">{startPlanBtn}</button>
                                    </div>
                                </form>
                            </div>
                        </div>

                    </Scrollbars>
                </div>
                <div className='color-mid-grey'>All info can be changed later in User Setting.</div>
            </div>

            
        </div>
    );
}