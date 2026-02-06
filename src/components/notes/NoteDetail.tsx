import { deleteNote } from "@/api/NoteApi"
import { useAuth } from "@/hooks/useAuth"
import type { NoteType } from "@/types/index"
import { formatDate } from "@/utils/utils"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useMemo } from "react"
import { useLocation, useParams } from "react-router-dom"
import { toast } from "react-toastify"


type NoteDetailProps = {
    note: NoteType
}
export default function NoteDetail({note} : NoteDetailProps) {

    const { data, isLoading } = useAuth()

    const params = useParams()
    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)

    const projectId = params.projectId!
    const taskId = queryParams.get('viewTask')!

    const canDelete = useMemo(() => data?._id === note.createdBy._id, [data])

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: deleteNote,
        onError: (error) => toast.error(error.message),
        onSuccess: (data) => {
            toast.success(data)
            queryClient.invalidateQueries({queryKey: ['getTask', taskId]})
        }
    })

    const handleDeleteNote = () => {
        mutate({projectId, taskId, noteId: note._id})
    }

    if(isLoading) return 'Cargando...'
  return (
    <div className="p-3 flex justify-between items-center">
        <div>
            <p className="">
                {note.content} por: <span className=" font-bold">{note.createdBy.name}</span>
            </p>
            <p className=" text-xs text-slate-300">{formatDate(note.createdAt)}</p>
        </div>
        {canDelete && (
            <button
                type="button"
                className=" bg-red-400 hover:bg-red-500 p-2 text-xs text-white font-bold cursor-pointer transition-colors"
                onClick={handleDeleteNote}
            >Eliminar</button>
        )}
    </div>
  )
}
