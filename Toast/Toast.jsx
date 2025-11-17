import React, { useEffect } from 'react'
import './Toast.css'
import { useState } from 'react'

const Toast = () => {
    const [add,setAdd]=useState([]);
    function Showfunction(i,msg,cl){
      setAdd(item=>[...item,{id:i,Message:msg,colour:cl}])
      setTimeout(()=>Closefunction(i),3000)

    }    
    function Closefunction(id){
      setAdd(prev=>prev.filter(item=>item.id!=id))  
    }
  return (<>
  <div className='container'>
    <div className='notificationContainer'>
       {add.map((item)=>
      <div key={item.id} className={`notification ${item.colour}`}>
    <div >{item.Message} </div>
    <span onClick={()=>Closefunction(item.id)}>x</span>
    </div>
     )}
     </div>
  
  <div className='btn-toast'>
    <button className='success' onClick={()=>Showfunction(Date.now(),"The message is from success","success")}>Success</button>
    <button className='warning'  onClick={()=>Showfunction(Date.now(),"The message is from Warning","warning")}>Warning</button>
    <button className='info' onClick={()=>Showfunction(Date.now(),"The message is from Info","info")}>Info</button>
    <button className='danger' onClick={()=>Showfunction(Date.now(),"The message is from Danger","danger")}>Danger</button>
  </div>
  </div>
  </>
  )
}

export default Toast