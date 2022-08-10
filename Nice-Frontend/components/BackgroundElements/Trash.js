import React, { useEffect, useState } from 'react'

export default function Trash(props) {
  const [lid, setLid] = useState("")
  const [trash, setTrash] = useState("")
  useEffect(()=>{
    if (props.isOver){
      setLid("open-lid")
      setTrash("scale-up")
    } else{
      setLid("close-lid")
      setTrash("scale-origin")
    }
  }, [props.isOver])
  return (
    <div className={"position-relative " + trash} style={{height: "fit-content", width: "0.9em"}}> 
        {/* <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512">
            <path fill="#fff" d="M135.2 17.69C140.6 6.848 151.7 0 163.8 0H284.2C296.3 0 307.4 6.848 312.8 17.69L320 32H416C433.7 32 448 46.33 448 64C448 81.67 433.7 96 416 96H32C14.33 96 0 81.67 0 64C0 46.33 14.33 32 32 32H128L135.2 17.69zM31.1 128H416V448C416 483.3 387.3 512 352 512H95.1C60.65 512 31.1 483.3 31.1 448V128zM111.1 208V432C111.1 440.8 119.2 448 127.1 448C136.8 448 143.1 440.8 143.1 432V208C143.1 199.2 136.8 192 127.1 192C119.2 192 111.1 199.2 111.1 208zM207.1 208V432C207.1 440.8 215.2 448 223.1 448C232.8 448 240 440.8 240 432V208C240 199.2 232.8 192 223.1 192C215.2 192 207.1 199.2 207.1 208zM304 208V432C304 440.8 311.2 448 320 448C328.8 448 336 440.8 336 432V208C336 199.2 328.8 192 320 192C311.2 192 304 199.2 304 208z"/>
        </svg> */}
      <div style={{height: "11px"}}>
        <div className={lid}>
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 96"><g id="a"/><g id="b"><g id="c"><path fill="#fff" d="M32,96H416c17.7,0,32-14.33,32-32s-14.3-32-32-32h-96l-7.2-14.31c-5.4-10.84-16.5-17.69-28.6-17.69h-120.4c-12.1,0-23.2,6.85-28.6,17.69l-7.2,14.31H32C14.33,32,0,46.33,0,64s14.33,32,32,32Z"/></g></g></svg>
        </div>
      </div>
      <div style={{paddingLeft: "1px", paddingRight: "1px"}}>
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384.9 384"><g id="a"/><g id="b"><g id="c"><path fill="#fff" d="M0,320c0,35.3,29.55,64,64,64H320.9c35.3,0,64-28.7,64-64V0H0V320ZM272.9,80c0-8.8,7.2-16,16-16s16,7.2,16,16v224c0,8.8-7.2,16-16,16s-16-7.2-16-16V80Zm-96.9,0c0-8.8,8.1-16,16-16,9.7,0,16.9,7.2,16.9,16v224c0,8.8-7.2,16-16.9,16-7.9,0-16-7.2-16-16V80Zm-96,0c0-8.8,8.1-16,16-16,9.7,0,16,7.2,16,16v224c0,8.8-6.3,16-16,16-7.9,0-16-7.2-16-16V80Z"/></g></g></svg>
      </div>
    </div>
  )
}
