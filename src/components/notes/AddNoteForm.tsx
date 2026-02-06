import { useForm } from "react-hook-form"
import ErrorMessage from "../ErrorMessage"
import type { NoteFormDataType } from "@/types/index"
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { createNote } from "@/api/NoteApi"
import { toast } from "react-toastify"
import { useLocation, useParams } from "react-router-dom"

export default function AddNoteForm() {
    const initialValues : NoteFormDataType = {
        content: ''
    }

    const params = useParams()
    const localtion = useLocation()

    const queryParams = new URLSearchParams(localtion.search)

    const projectId = params.projectId!
    const taskId = queryParams.get('viewTask')!

    const { register, handleSubmit, reset, formState: {errors} } = useForm({defaultValues: initialValues}) 

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: createNote,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data)
            reset()
            queryClient.invalidateQueries({queryKey: ['getTask', taskId]})
        }
    })

    const handleAddNote = (formData: NoteFormDataType) => {
        mutate({projectId, taskId, formData})
    }

  return (
    <form 
        onSubmit={handleSubmit(handleAddNote)}
        className="space-y-3"
        noValidate
    >

        <div className=" flex flex-col gap-2">
            <label htmlFor="content" className="font-bold">Crear Nota</label>
            <input 
                type="text" id="content" 
                placeholder="Contenido da la nota"
                className="w-full p-3 border border-gray-300"
                {...register('content', {
                    required: 'El contenido de la nota es obligatorio'
                })}
            />
            {errors.content && (
                <ErrorMessage>{errors.content.message}</ErrorMessage>
            )}
        </div>

        <input 
            type="submit" 
            value="Crear Nota"
            className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-2 text-white font-bold cursor-pointer" 
        />

    </form>
  )
}
