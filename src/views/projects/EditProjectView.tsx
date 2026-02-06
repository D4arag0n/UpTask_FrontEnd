import { getProjectById } from "@/api/ProjectApi"
import EditProjectForm from "@/components/projects/EditProjectForm"
import { useQuery } from "@tanstack/react-query"
import { Navigate, useParams } from "react-router-dom"

export default function EditProjectView() {
    const params = useParams()
    const projectId = params.projectId! //Le ponemos el signo "!" para indicarle que ese valor va a existir o no va a ser undefined
    console.log(projectId)

    const { data, isLoading, isError } = useQuery({
        queryKey: ['editProject', projectId],
        queryFn: () => getProjectById(projectId),
        retry: false //Esta funcion se usa para omitir que haga intentos de consulta en caso de que no pueda obtenerla
    })

    if(isLoading) return 'Cargando...'
    if(isError) return <Navigate to='/404' />
    if(data) return <EditProjectForm data={data} projectId={projectId}/>
}
