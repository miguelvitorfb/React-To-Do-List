import { useNavigate, useSearchParams } from "react-router-dom"
import { ChevronLeftIcon } from "lucide-react";
import Title from "../components/Title";

function TaskPage(){
    const [searchParams] = useSearchParams();
    const title = searchParams.get("title");
    const description = searchParams.get("description")

    const navigate = useNavigate()

    function backToBack(){
        navigate(-1)
    }

    return (
        <div className="w-screen h-screen bg-slate-500 flex flex-col items-center p-6">
              <div className="w-[500px] space-y-4">
                <button onClick={()=>backToBack()} className="absolute cursor-pointer bg-slate-400 rounded-md top-8 text-white">
                    <ChevronLeftIcon />
                </button>
      <Title>Detalhes da Tarefa</Title>
        <div className="bg-slate-400 p-4 rounded-b-md flex flex-col items-center">
        <h2 className="text-xl text-white font-bold text-center">{title ?? "Não foi adicionado título"}</h2>
        <p className="text-white text-center">{description ?? 'Não foi adicionado descrição'}</p>
        </div>
     </div>
        </div>
    )
}

export default TaskPage