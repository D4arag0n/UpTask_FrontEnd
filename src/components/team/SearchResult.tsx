import { addMemberToProject } from "@/api/TeamApi"
import type { TeamMemberType } from "@/types/index"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useNavigate, useParams } from "react-router-dom"
import { toast } from "react-toastify"

type SearchResultProps = {
    user: TeamMemberType
}

export default function SearchResult({user}: SearchResultProps) {

    const params = useParams()
    const projectId = params.projectId!

    const navigate = useNavigate()

    const queryClient = useQueryClient()
    const { mutate,reset } = useMutation({
        mutationFn: addMemberToProject,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['getProjectTeam']})
            toast.success(data)
            reset()
            navigate(location.pathname, {replace: true})
        }
    })

    const handleAddUserToProject = () => {
        const data = {
            id: user._id,
            projectId
        }

        mutate(data)
    }
  return (
    <>
        <p className=" mt-10 text-center font-bold">Resultado: </p>
        <div className=" flex justify-between items-center">
            <p>{user.name}</p>
            <button
                className="text-purple-600 hover:bg-purple-100 px-10 py-3 font-bold cursor-pointer"
                onClick={handleAddUserToProject}
            >
                Agregar al proyecto
            </button>
        </div>
    </>
  )
}
