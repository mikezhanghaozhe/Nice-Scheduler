import React, { useEffect, useMemo, useState } from 'react';
import Image from 'next/image';
import backFromSchedule from "../../images/SVG/backFromSchedule.svg";
import CourseScheduleCell from '../../Cell/CourseScheduleCell';
import CourseBtnGeneral from '../../Cell/CourseBtnGeneral';

function processTitle({yearPos, semesterPos}){
  let yearTitle = ["Student", "Freshman", "Sophomore", "Junior", "Senior"];
  let semesterTitle = ["Student", "Fall", "Spring", "Summer"];
  return `${yearTitle[yearPos]} ${semesterTitle[semesterPos]} `;
}

export default function ScheduleTable(props) {
  const courses = useMemo(()=>
    props.chartSch[`${props.schYearSem.yearPos-1}${props.schYearSem.semesterPos-1}`]
  ,[]);

  const [certainSchedule, setCertainSchedule] = useState([]);
  const [uncertainSchedule, setUncertainSchedule] = useState([]);

  /**
   * fetch history time for each course
   * partition courses into three parts: before noon, after noon, not certain
   * partition the upper and lower half independently into seven parts based on which day the course happens
   * in total there are 14 possible partitions of time
   * show possible time conflict that cannot be reconciled based on Historical data
   */
  useEffect(()=>{
    // certain[idx1][idx2]: idx1 ~= 0-6 monday to sunday
    //                      idx2 ~= 0-1 morning to afternoon
    // within the array elements are sorted based on chronological order
    let unCertain = [], certain = [[[],[]], [[],[]], [[],[]],
                                    [[],[]], [[],[]], [[],[]], [[],[]],];

    if(courses){
      for(let course of courses){
        let {time, timeArray} = course;
        
        if(time === 'not certain'){
          unCertain.push(course);
        }else{
          for(let timePiece of timeArray){
            let startTime = timePiece[0];
            let endTime = timePiece[1];

            // get which day 0-6 ~= monday to sunday
            let day = parseInt(startTime.substring(1, 2));

            // determine if the start time of course is before noon (<12) or afternoon (>=12)
            let startHour = parseInt(startTime.substring(2, 4));

            let courseObj = Object.assign({}, course);

            courseObj.timeMark = startHour;

            courseObj.displayTime = `${startTime.substring(2)}~${endTime.substring(2)}`

            // console.log(startTime, day, startHour);

            certain[day][+ (startHour >= 12)].push(courseObj);

            // sort array certain[day][ma] based on chronological order
            certain[day][+ (startHour >= 12)] = certain[day][+ (startHour >= 12)].sort((courseObj1, courseObj2) => courseObj1.timeMark - courseObj2.timeMark);
          }
        }
      }

      certain.unshift(certain.pop());

      setCertainSchedule(certain);
      setUncertainSchedule(unCertain);

      // console.log(certain);
      // console.log(unCertain)
    }
  },[courses])

  const gapi = window.gapi;
  var CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
  var API_KEY = process.env.GOOGLE_CLIENT_SECRET;
  // Discovery doc URL for APIs used by the quickstart
  const DISCOVERY_DOC = 'https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest';

  // Authorization scopes required by the API; multiple scopes can be
  // included, separated by spaces.
  const SCOPES = 'https://www.googleapis.com/auth/calendar.events';

  function handleGoogleCalendar(){
    gapi.load("client: auth2", ()=>{
      console.log("loading client")
      intializeGapiClient();
      gapi.client.load("calendar", "v3", ()=>console.log("loading calendar"));
      gapi.auth2.getAuthInstance().signIn().then(
        ()=>{
          var event = {
            'summary': 'Google I/O 2015',
            'location': '800 Howard St., San Francisco, CA 94103',
            'description': 'A chance to hear more about Google\'s developer products.',
            'start': {
              'dateTime': '2022-07-28T09:00:00-07:00',
              'timeZone': 'America/Los_Angeles'
            },
            'end': {
              'dateTime': '2022-07-28T17:00:00-07:00',
              'timeZone': 'America/Los_Angeles'
            },
            'recurrence': [
              'RRULE:FREQ=DAILY;COUNT=2'
            ],
            'attendees': [
              {'email': 'lpage@example.com'},
              {'email': 'sbrin@example.com'}
            ],
            'reminders': {
              'useDefault': false,
              'overrides': [
                {'method': 'email', 'minutes': 24 * 60},
                {'method': 'popup', 'minutes': 10}
              ]
            }
          };

          var request = gapi.client.calendar.events.insert({
            'calendarId': 'primary',
            'resource': event,
          });
          
          request.execute(event => {
            window.open(event.htmlLink)
          });
        }
      )

    })

  }

  async function intializeGapiClient() {
    await gapi.client.init({
      apiKey: API_KEY,
      clientId: CLIENT_ID,
      discoveryDocs: [DISCOVERY_DOC],
      scope: SCOPES
    });

  }

  return (
    <div className='container pt-3 px-5 pb-0 mb-0 text-white box-expand-vertical appear' style={{width: "78vw"}} data-tut="schedule">
      <div className='d-flex align-items-end justify-content-between' style={{width: "500px"}}>
        <h1 className='m-0 p-0'> {processTitle(props.schYearSem)} </h1>
        <Image src={backFromSchedule} alt = "go back button" priority={true} style={{height: "20px", cursor: 'pointer'}}
          onClick={() => props.setZoom(false)}
          />
      </div>
      <div className='box-underline mt-2 mb-4'></div>
      <div className='d-flex justify-content-end pe-5'>
        <button type="button" className='btn btn-outline-light' 
          // onClick={handleGoogleCalendar}
        >
          Add this schedule to my Google Calendar
        </button>
      </div>

      <div className='d-flex mb-0'>
        <div className='d-flex align-items-center justify-content-end pt-5 mt-3 ms-5 me-2 text-smallest'>
          <p>NOON</p>
        </div>
        <div className='box-expand-horizontal'>
          <div className='row me-5 mt-3 mb-2 text-center'>
              <div className='col'> SUN </div>
              <div className='col'> MON </div>
              <div className='col'> TUE </div>
              <div className='col'> WED </div>
              <div className='col'> THU </div>
              <div className='col'> FRI </div>
              <div className='col'> SAT </div>
          </div>
          <div className='me-5 rounded-corners table-box position-relative'>
            <table className="table table-borderless p-0 m-0" style={{height: "100%"}}>
                <tbody>
                    <tr style={{height: "50%"}}>
                      {
                        certainSchedule.reduce((morSch, daySch) => [...morSch, daySch[0]], [])
                                        .map((morSch, idx) => 
                                              <CourseScheduleCell key={idx} 
                                                                  children={
                                                                      morSch.map((course, jdx) => 
                                                                      <CourseBtnGeneral key = {jdx}
                                                                                        btnType={"schedule"}
                                                                                        color={0}
                                                                                        name = {course.name}
                                                                                        time={course.displayTime}
                                                                      />)
                                                                  }
                                              />
                                        )
                      }

                      {/* <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell rightBorder={false}/> */}
                    </tr>
                    <tr className='table-mid-line'></tr>
                    <tr style={{height: "50%"}}>
                    {
                        certainSchedule.reduce((aftSch, daySch) => [...aftSch, daySch[1]], [])
                                        .map((aftSch, idx) => 
                                              <CourseScheduleCell key={idx} 
                                                                  children={
                                                                    aftSch.map((course, jdx) => 
                                                                      <CourseBtnGeneral key = {jdx}
                                                                                        btnType={"schedule"}
                                                                                        color={0}
                                                                                        name = {course.name}
                                                                                        time={course.displayTime}
                                                                      />)
                                                                  }
                                              />
                                        )
                      }
                      
                      {/* <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell/>
                      <CourseScheduleCell rightBorder={false}/> */}
                    </tr>
                </tbody>
            </table>
            
          </div>
        </div>  
      </div>
    </div>
  )
}
