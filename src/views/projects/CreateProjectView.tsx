import { Link, useNavigate } from "react-router-dom";
import { useForm } from 'react-hook-form'
import { useMutation } from "@tanstack/react-query";
import ProjectForm from "@/components/projects/ProjectForm";
import type { ProjectFormDataType } from "@/types/index";
import { createProject } from "@/api/ProjectApi";

import { toast } from "react-toastify";

export default function CreateProjectView() {

    const initialValues : ProjectFormDataType = {
        projectName: "",
        clientName: "",
        description: ""
    }
    const navigate = useNavigate()

    const {register, handleSubmit, formState: {errors}} = useForm({
        defaultValues: initialValues
    })

    const mutation = useMutation({
        mutationFn: createProject,
        onError: (error) => {
            toast.error(error.message) //Este es el mensaje de alerta que se muestra si hay un error
        },
        onSuccess: (data) => {
            toast(data) //Este es el mensaje de alerta que se muestra si se realizo correctamente
            navigate('/')
        }
    })

    //Esta funcion se manda a llamar en el handleSubmit del formulario onSubmit={handleSubmit(handleForm)}
    const handleForm = async (formData: ProjectFormDataType) => mutation.mutate(formData)

  return (
    <>
        <h1 className=" text-5xl font-black">Crear Proyecto</h1>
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
                value="Crear Proyecto" 
                className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold 
                cursor-pointer transition-colors"
            />

        </form>
    </>
  )
}
