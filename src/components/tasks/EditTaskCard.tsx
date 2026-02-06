import { getTaskById } from "@/api/TaskApi"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useLocation, useParams } from "react-router-dom"
import EditTaskModal from "./EditTaskModal"
//Usamos este componente para obtener los datos de la tarea que se quiere editar
//Lo renderizamos en el componente donde se muestran todas las tareas DetailsProjectView
export default function EditTaskCard() {

    const params = useParams()
    const projectId = params.projectId!

    const location = useLocation() //Nos da acceso a funciones para obtener las variables de la url
    const queryParams = new URLSearchParams(location.search) //Obtenemos lo que hay en location.search
    const taskId = queryParams.get('editTask')! //y le decimos queremos obtener el valor de editTask

    const { data, isError } = useQuery({
        queryKey: ['task', taskId],
        queryFn: () => getTaskById({projectId, taskId}),
        enabled: !!taskId //En este caso el !! lo que hace es comprobar si hay elgo en taskId si tiene algo devuelve true
        //Si no, devuelve false, "enabled" solo recibe un boolean, Es como decirle que se habilite en caso de existir "taskId"
    })

    if(isError) return <Navigate to={'/404'}/>
    if(data) return <EditTaskModal data={data} taskId={taskId}/>
}
