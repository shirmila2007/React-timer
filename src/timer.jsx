import React, { useEffect,useState } from 'react'

export default function Timer() {
    const [isRunning, setIsrunning]=useState(true);
    const [time,setTime]=useState(0);
    const [speed,setSpeed]=useState(1000);

useEffect(()=>{
    let interval;

    if(isRunning){
        interval=setInterval(()=>{
            setTime(prevTime=> prevTime+1);
        },1000)
    }else{
        clearInterval(interval);
    }

    return()=>clearInterval(interval);
},[isRunning]);

function togglerun(){
    setIsrunning(!isRunning);
};
function speedchange(e){
    const newspeed=Number(e.target.value);
    if(newspeed>0){
        setSpeed(newspeed);
    }
}


  return (
    <div>
      <div className='time'>{time}s.</div>
      <p1><center>Timer</center></p1>
      <div className='time'>
        <button onClick={togglerun}>{isRunning?"pause":"resume"}</button>
        <input type="number" value={speed} onChange={speedchange} step="1"></input>
        </div>
      
    </div>
  )
}
