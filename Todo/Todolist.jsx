import React,{useState,useEffect} from 'react';
import './Todo.css'

function Todolist(){
    const [task, setTask] = useState(() => {
  const saved = localStorage.getItem("tasks");
  return saved ? JSON.parse(saved) : [];
});
    const [newtask,setNewtask]=useState("")
 
    useEffect(()=>{
        localStorage.setItem("tasks",JSON.stringify(task));

    },[task])

    
    function Assigntask(event){
        setNewtask(event.target.value)

    }

    function Addtask(){
    if(task.length<11){
        if(newtask.trim()!==""){
        const updatedtask=[...task,newtask]
        setTask(updatedtask)
        setNewtask("")
        }
    }
    else{
        console.log("Your Task list reached maximum of 10.Inorder to add a list delete the completed one")
    }
    }
    function DeleteTask(i){
        const update=task.filter((_,index)=> index!==i)
        setTask(update)
    }
    function MoveUp(i){
        if (i>0){
        const update=[...task];
        [update[i],update[i-1]]=   [update[i-1],update[i]]
        setTask(update)
        }
        console.log("moveup")

    }
    function MoveDown(i){
        if (i!=task.length-1){
        const update=[...task];
        [update[i],update[i+1]]=   [update[i+1],update[i]]
        setTask([...update])
        }
                console.log("movedown")

    }


    return(
        <div id="main">
            <h1>TodoList</h1>    
            <div>
                <input
                className='input-style'
                type="text"
                placeholder='Enter a list...'
                value={newtask}
                onChange={Assigntask}
                onKeyDown={(e)=>{
                    if(e.key=="Enter"){
                        Addtask();
                    }                }}
                />
                <button className='btn' onClick={Addtask}>
                    Add
                </button>
                </div>  
                <ol>
                    {task.map((task,i)=>
                    <li key={i}>

                        <div className="task-items">
                        
                        	
                        <span>     ➤	{task}</span>
                        <div className="btn-items">
                        <button className='btn' onClick={()=>DeleteTask(i)}>Delete</button>
                        <button className='btn' onClick={()=>MoveUp(i)}>MoveUp</button>
                        <button className='btn' onClick={()=>MoveDown(i)}>MoveDown</button>
                    </div> 
                    </div>                       

                    </li>)}
                </ol>
          </div>
    );
}
export default Todolist;