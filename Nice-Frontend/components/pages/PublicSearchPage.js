import React, { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import { Scrollbars } from 'react-custom-scrollbars';
import {getSession} from 'next-auth/react';
import logoGlow from "../images/SVG/logoGlow.svg";
import logoReflect from "../images/SVG/logoReflect.svg";
import niceGlow from "../images/SVG/niceGlow.svg";
import niceReflect from "../images/SVG/niceReflect.svg";
import orangeBall from "../images/SVG/orangeBall.png";
import orangeBallReflect from "../images/SVG/orangeBallReflect.svg";
import pinkBall from "../images/SVG/pinkBall.png";
import pinkBallReflect from "../images/SVG/pinkBallReflect.svg";
import purpleBall from "../images/SVG/purpleBall.png";
import purpleBallReflect from "../images/SVG/purpleBallReflect.png";
import blueBall from "../images/SVG/blueBall.png";
import blueBallReflect from "../images/SVG/blueBallReflect.png";
import cyanBall from "../images/SVG/cyanBall.png";
import cyanBallReflect from "../images/SVG/cyanBallReflect.png";
import greenBall from "../images/SVG/greenBall.png";
import greenBallReflect from "../images/SVG/greenBallReflect.png";
import yellowBall from "../images/SVG/yellowBall.png";
import yellowBallReflect from "../images/SVG/yellowBallReflect.png";
import GalleryBall from '../BackgroundElements/GalleryBall';
import SearchBar from '../BackgroundElements/SearchBar';
import { useAppContext } from '../../context/AppContext';
import { Classcard } from '../BackgroundElements/Classcard';
import ClasscardRender from '../BackgroundElements/ClasscardRender';

export default function PublicSearchPage() {
  const router = useRouter();
  const [move, setMove] = useState("");
  const [hide, setHide] = useState("visible")
  const guides = ["Search for Major/Minor requirement courses...", "Look up course evaluations...", 
  "Build my own Course Plan...", "Explore different departments...", 
  "Learn about professors with high course ratings..."]
  const [guide, setGuide] = useState("");
  const [guideStyle, setGuideStyle] = useState("");

  const [searchClass, setSearchClass] = useState();

  const [classCards, setClassCards] = useState([]);
  const scrollRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(()=>{
    setTimeout(()=>{setMove("move-right-slight")}, 500)
    setTimeout(()=>{setHide("hidden")}, 1900)
    setTimeout(()=>{placeGuide(), setGuideStyle("guide")}, 1000)
  }, [])

  useEffect(()=>{
    getSession().then((session)=>setUserSession(session));
  },[])

  const context = useAppContext();

  const [userSession, setUserSession] = useState();

  useEffect(()=>{
    if(searchClass){
      const {name} = searchClass;

      const cField = name.split(' ')[0];
      const cNum = name.split(' ')[1];

      const catalogInfo = context.catalog_data.filter(({Field, Num}) => cField === Field && cNum === Num)[0];
      
      const evalheader = context.evalheader_data.filter((header)=>cField===header.cField && cNum === header.cNum);

      let ysToInstrDic = {};

      for (let {year, semester, instructor} of evalheader) {
          if(! (`${year} ${semester}` in ysToInstrDic)){
              ysToInstrDic[`${year} ${semester}`] = new Set();
          }
  
          ysToInstrDic[`${year} ${semester}`].add(instructor);
      }  

      let instrToYsDic = {};

      for (let {year, semester, instructor} of evalheader) {
          if(! (instructor in instrToYsDic)){
              instrToYsDic[instructor] = new Set();
          }
    
          instrToYsDic[instructor].add(`${year} ${semester}`);
      }


      classCards.push(new Classcard(name, userSession, catalogInfo, ysToInstrDic, instrToYsDic))
      setClassCards([...classCards], classCards);

    }
  },[searchClass]);

  useEffect(()=>{
    if (classCards.length > 0){
      const scrollPos = scrollRef.current.getScrollHeight();
      // console.log(scrollPos)
      scrollRef.current.view.scroll({
        top: scrollPos,
        behavior: 'smooth',
      });
    } 
  }, [classCards])

  function placeGuide(){
    setInterval(()=>{
      const idx = Math.floor(Math.random() * 4);
      setGuide(guides[idx]);
    }, 5000)
  }

  function onBuildPlan(e){
    e.preventDefault();
    router.push('/degreetable'); 
  }

  function removeClassCard(className){
    console.log("before", classCards)
    const filteredCards = classCards.filter((classCard)=>{

      return classCard.className !== className})
    console.log("filter", filteredCards)
    setClassCards(filteredCards)
  }

  return (
    <div className='degree-scrollbar-wrapper' style={{position: "absolute", top: 0, left: 0}}>
    {/* <div style={{position: "absolute", top: 0, left: 0, paddingLeft: "60px", paddingRight: "60px"}} className = "mx-5 pb-5 mb-5">
      <Image src={aboutBgBalls} className="m-0 p-0 appear-down" priority={true}/>
    </div>
    <div style={{position: "absolute", top: 0, left: 0, paddingLeft: "60px", paddingRight: "60px", marginTop: "60px"}} className = "mx-5 pt-5">
      <Image src={aboutBgReflect} className="m-0 p-0 appear-up" priority={true}/>
    </div> */}

    <Scrollbars style={{maxWidth: "100vw", height: "100%"}} universal autoHide ref={scrollRef}
        renderThumbVertical={props => <div {...props} className="thumb-vertical"/>}
        renderTrackVertical={({style, ...props}) => <div {...props} style={{...style}} className="track-vertical"/>}
        renderTrackHorizontal={props => <div {...props} style={{display: 'none'}} className="track-horizontal"/>}
      >
      
      <GalleryBall top="43.5%" left="10.5%" width="13.1%" reflectTop="71%" ball={orangeBall} ballReflect={orangeBallReflect} zIndex={40} department={"architecture"}/>
      <GalleryBall top="17.6%" left="7.1%" width="13.1%" reflectTop="52%" ball={pinkBall} ballReflect={pinkBallReflect} zIndex={10} department={"humanities"}/>
      <GalleryBall top="6.5%" left="17.2%" width="10.3%" reflectTop="53.5%" ball={purpleBall} ballReflect={purpleBallReflect} zIndex={20} department={"music"}/>
      <GalleryBall top="25.6%" left="81%" width="11.8%" reflectTop="60%" ball={greenBall} ballReflect={greenBallReflect} zIndex={40} department={"social sciences"}/>
      <GalleryBall top="14.4%" left="77.4%" width="10%" reflectTop="52%" ball={cyanBall} ballReflect={cyanBallReflect} zIndex={50} department={"business"}/>
      <GalleryBall top="0.3%" left="61.7%" width="13.1%" reflectTop="52%" ball={blueBall} ballReflect={blueBallReflect} zIndex={20} department={"engineering"}/>
      <GalleryBall top="55.7%" left="76.1%" width="13.5%" reflectTop="64%" ball={yellowBall} ballReflect={yellowBallReflect} zIndex={40} department={"natural sciences"}/>

      <div style={{position: "absolute", top: "15%", left:"27%"}} className={guideStyle}>
        {guide}
      </div>
      <div className='box-expand-vertical d-flex flex-column justify-content-center align-items-center position-relative'>
        <div style={{width: "50%", position: "relative"}}>
          <div className='d-flex align-items-center justify-content-center'>
            <div className='mx-2'>
              <div style={{width: "80%"}}>
                <Image src={logoGlow} className="m-0 p-0 appear-down" priority={true}/>
              </div>
              <div style={{width: "80%"}}>
                <Image src={logoReflect} className="m-0 p-0 appear-up" priority={true}/>
              </div>
              
            </div>
            <div className='position-relative'>
              <div style={{width: "85%"}}>
                <Image src={niceGlow} className="m-0 p-0" priority={true} />
              </div>
              <div style={{width: "80%"}}>
                <Image src={niceReflect} className="m-0 p-0 ps-2" priority={true} />
              </div>
              <div style={{position: "absolute", top: 0, bottom: 0, width: "15em", visibility: hide}} className={"bg-black p-5 " + move}></div>
            </div>
          </div>
          
          <div className='text-white text-center appear-delay' style={{position: "absolute", top: "11.5em", width: "100%",paddingLeft: "5em", paddingRight: "5em", zIndex:9999}}>
            <div className='mx-3 mb-3 position-relative'>
              <SearchBar setSearchClass = {setSearchClass} placeholder="Search and check course descriptions and evaluations"/>
            </div>
            <div className='d-flex justify-content-center poppins'>
              <button className='buildPlanBtn mt-1 border-0'
                onClick={(e)=>onBuildPlan(e)}> Build My Own Plan 
              </button>
            </div>

          </div>
        </div>
      </div>

      <div style={{display: "flex",flexWrap:"wrap"}} ref={cardRef}>
        {classCards.map((classCard)=>{return <div key={classCard.id}>
          <ClasscardRender userSession={userSession} className={classCard.className} catalogInfo={classCard.catalogInfo} 
            ysToInstrDic={classCard.ysToInstrDic} instrToYsDic = {classCard.instrToYsDic} removeFunc={removeClassCard}/>
          </div>})}
      </div>

    </Scrollbars>
    
    </div>
    
  )
}
