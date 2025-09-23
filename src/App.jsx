import Tasks from "./components/Tasks"
import AddTask from "./components/AddTask"
import { useState } from "react"
import {v4 as uuidv4} from 'uuid'
import { useEffect } from "react"
import Title from "./components/Title"
import Test from "./components/Test"


function App(){
  const [tasks, setTasks] = useState(JSON.parse(localStorage.getItem("tasks")) || []);



  useEffect(()=>{
    localStorage.setItem("tasks", JSON.stringify(tasks))
  },[tasks])

//  useEffect(()=>{
//    //Chamar a api
//    async function fetchTasks(){
//      const response = await fetch('https://jsonplaceholder.typicode.com/todos?_limit=5', {
//      method:"GET"
//    })
//     const data = await response.json()
//     setTasks(data)
//    }
//    //Pegar os dados que ela retorna
//    fetchTasks()
//  },[])

  function onTaskClick(taskId){
      const newTasks = tasks.map(task =>{
        //Preciso atualizar essa tarefa
        if(task.id === taskId){
          return {...task,isCompleted: !task.isCompleted}
        }
        else{
          return task;
        }
      })

      setTasks(newTasks)
  }

  function onDeleteTaskClick(taskId){
    const newTasks = tasks.filter(task => task.id !== taskId)
    setTasks(newTasks)
  }

  function onAddTaskSubmit(title, description){
    const newTask = {
      id: uuidv4(),
      title,
      description,
      isCompleted: false
    };
    
    setTasks(prev => [...prev, newTask])
  }

  return(
    <div className='w-screen h-screen bg-slate-500 flex justify-center p-6'>
     <div className="w-[500px] space-y-4">
      <Title>Gerenciador de Tarefas</Title>
     <AddTask onAddTaskSubmit={onAddTaskSubmit}/>
     <Tasks tasks={tasks} onTaskClick={onTaskClick} onDeleteTaskClick={onDeleteTaskClick}/>
     </div>
    </div>
  )
}

export default App