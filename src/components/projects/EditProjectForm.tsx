
import { Link, useNavigate } from 'react-router-dom'
import ProjectForm from './ProjectForm'
import type { ProjectFormDataType, ProjectType } from '@/types/index'
import { useForm } from 'react-hook-form'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateProject } from '@/api/ProjectApi'
import { toast } from 'react-toastify'

type EditProjectFormProps = {
    data: ProjectFormDataType,
    projectId: ProjectType['_id']
}

export default function EditProjectForm({data, projectId} : EditProjectFormProps) {
    
    const initialValues : ProjectFormDataType = {
        projectName: data.projectName,
        clientName: data.clientName,
        description: data.description
    }

    const navigate = useNavigate()

    const {register, handleSubmit, formState: {errors}} = useForm({
        defaultValues: initialValues
    })

    const queryClient = useQueryClient()//useQueryClient lo que hace es inhabilitar el almacenado de la informacion guardada
    
    const { mutate } = useMutation({
        mutationFn: updateProject,
        onError: (error) => {
            toast.error(error.message) //Este es el mensaje de alerta que se muestra si hay un error
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({queryKey: ['projects']}) //Aqui inhabilitamos el cache de la informacion
            //Y le decimos que haga nuevamente las consultas por asi decirlo
            queryClient.invalidateQueries({queryKey: ['editProject', projectId]})
            toast(data) //Este es el mensaje de alerta que se muestra si se realizo correctamente
            navigate('/')
        }
    })

    const handleForm = async (formData: ProjectFormDataType) => {
        const data = {
            formData, 
            projectId
        }
        mutate(data)
    }

    return (
        <>
            <h1 className=" text-5xl font-black">Editar Proyecto</h1>
            <p className="text-2xl font-light text-gray-500 mt-5">LLena el siguiente formulario para crear tu proyecto</p>
    
            <nav className="my-5">
                <Link
                    className="bg-purple-400 hover:bg-purple-500 px-10 py-3 text-white text-xl font-bold cursor-pointer 
                    transition-colors"
                    to="/"
                >
                Volver a Dashboard
                </Link>
            </nav>
    
            <form
                className=" max-w-2xl mx-auto mt-5 bg-white shadow-lg, p-10 rounded-lg"
                onSubmit={handleSubmit(handleForm)}
                noValidate
            >
                <ProjectForm 
                    register={register}
                    errors={errors}
                />
                <input 
                    type="submit" 
                    value="Editar Proyecto" 
                    className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold 
                    cursor-pointer transition-colors"
                />
    
            </form>
        </>
      )
}
