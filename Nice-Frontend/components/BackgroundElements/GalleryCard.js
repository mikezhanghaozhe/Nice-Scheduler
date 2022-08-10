import React, {useState} from 'react'

export default function GalleryCard({title = "title", text=["text"]}) {
    const [scale, setScale] = useState("");
  return (
    <div className={"card gallery-card mx-2 my-2 border-0 " + scale} 
    onMouseEnter={()=>setScale("scale-slight-up glowing-border-white-shadow")} onMouseLeave={()=>{setScale("scale-origin")}}>
        <div className="card-body">
            <h5 className="card-title">{title}</h5>
            <ul>
                {text.map((link)=>
                    <li key={link}>
                        <a className="card-text color-light-grey">{link}</a>
                    </li>
                )}
            </ul>
            
        </div>
    </div>
  )
}
