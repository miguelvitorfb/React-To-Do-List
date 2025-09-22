import { ChevronRightIcon } from "lucide-react";
import { TrashIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Button from "./Button";

function Tasks(props){
    const navigate = useNavigate();
    
    function onSeeDetailsClick(task){
        const query = new URLSearchParams()
        query.set("title", task.title || "Não foi adicionado título")
        query.set("description", task.description || "Não foi adicionado descrição")
        navigate(`/task?${query.toString()}`)
    }

    return(
        <ul className="space-y-4 p-6 bg-slate-200 rounded-md shadow">{props.tasks.map(task=>(
            <li key={task.id} className="flex gap-2">
            <Button onClick={()=>props.onTaskClick(task.id)} className={`bg-slate-400 w-full text-white p-2 rounded-md cursor-pointer ${task.isCompleted && "line-through"} ${task.isCompleted && "opacity-50"}`}>{task.title}</Button>
            <Button onClick={()=>onSeeDetailsClick(task)}> 
                <ChevronRightIcon />
            </Button>
            <Button>
                <TrashIcon onClick={()=>props.onDeleteTaskClick(task.id)}/>
            </Button>
            </li>
            
        ))}</ul>
    )
}

export default Tasks;