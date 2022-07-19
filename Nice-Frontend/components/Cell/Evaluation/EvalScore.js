import React from 'react';

export default function EvalScore({text, classmean, ricemean, responses}){
    return (
        <tr className='align-middle'>
            <td style={{fontWeight: "bold"}}>{text}</td>
            <td className={classmean <= ricemean ? "rate-better" : "rate-worse"}>{classmean}</td>
            <td style={{color: "#D3D3D3"}}>{ricemean}</td>
            <td style={{color: "#D3D3D3", textAlign: "center"}}>{responses}</td>
        </tr>
    );
}