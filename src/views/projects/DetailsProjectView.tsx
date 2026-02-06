import { getProjectFullDetails } from "@/api/ProjectApi"
import AddTaskModal from "@/components/tasks/AddTaskModal"
import EditTaskCard from "@/components/tasks/EditTaskCard"
import TaskList from "@/components/tasks/TaskList"
import TaskModalDetails from "@/components/tasks/TaskModalDetails"
import { useAuth } from "@/hooks/useAuth"
import { isManager } from "@/utils/policies"
import { useQuery } from "@tanstack/react-query"
import { useMemo } from "react"
import { Link, Navigate, useNavigate, useParams } from "react-router-dom"

export default function DetailsProjectView() {

  //Obtenemos los datos del usuario 
  const { data: user, isLoading: authLoading, isError: errorAuth } = useAuth()

  const params = useParams()
  const projectId = params.projectId!
  const navigate = useNavigate()

  const {data, isLoading, isError} = useQuery({
    queryKey: ['getProject', projectId],
    queryFn: () => getProjectFullDetails(projectId),
    retry: false
  })

  console.log(isError)
  const canEdit = useMemo(() => data?.manager === user?._id, [data, user])

  if(isLoading && authLoading) return 'Cargando...'
  if(isError || errorAuth) return <Navigate to={'/404'}/>

  if(data && user) return (
    <>
      <h1 className=" text-5xl font-black">{data.projectName}</h1>
      <p className=" text-2xl font-light text-gray-500 mt-5">{data.description}</p>

      {isManager(data.manager, user._id) && (
          <nav className="my-5 flex gap-3">
            <button 
              type="button" 
              className=" bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white font-bold text-xl 
                cursor-pointer transition-colors"
              onClick={() => navigate(location.pathname + '?newTask=true')}
            >
              Agregar Tarea
            </button>
            <Link 
              to={'team'}
              className=" bg-fuchsia-600 hover:bg-fuchsia-700 px-10 py-3 text-white font-bold text-xl 
                cursor-pointer transition-colors"
            >
              Colaboradores
            </Link>
        </nav>
      )}
      

      <TaskList 
        tasks={data.tasks}
        canEdit={canEdit}
      />

      <AddTaskModal />
      <EditTaskCard />
      <TaskModalDetails />
    </>
  )
}
