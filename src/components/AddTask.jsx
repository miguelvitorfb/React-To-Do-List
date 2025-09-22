import { useState } from "react";
import Input from "./Input";

function AddTasks({onAddTaskSubmit}){
    const [title, setTitle] = useState("")
    const [description, setDescription] = useState("")

    return(
        <div className="space-y-4 p-6 bg-slate-200 rounded-md shadow flex flex-col">
            <Input value={title} onChange={(event)=>setTitle(event.target.value)} type="text" placeholder="Digite o título da tarefa"/>
            <Input value={description} onChange={(event)=>setDescription(event.target.value)}  type="text" placeholder="Digite a descrição da tarefa"/>
            <button className="cursor-pointer bg-slate-500 text-white px-4 py-2 rounded-mb" onClick={()=>{
                if(!title.trim() || !description.trim()){
                    return alert(`Preencha corretamente os inputs`)
                }
                onAddTaskSubmit(title, description),
                setTitle(""),
                setDescription("")}
                }>Adicionar</button>
        </div>
    )
}

export default AddTasks;