import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import ErrorMessage from "../ErrorMessage";
import type { TeamMemberFormType } from "@/types/index";
import { findUserByEmail } from "@/api/TeamApi";
import SearchResult from "./SearchResult";

export default function AddMemberForm() {
    const initialValues: TeamMemberFormType = {
        email: ''
    }
    const params = useParams()
    const projectId = params.projectId!

    const { register, handleSubmit, formState: { errors } } = useForm({ defaultValues: initialValues })

    //aqui usamos mutation en lugar de mutate para que podamos usar las funciones correspondientes como se ve el la 
    //linea 72, 73, 74, donde se ve que usamos sus funciones para mostrar codigo Html y usar datos y mandarlos
    //a otros componentes
    const mutation = useMutation({
        mutationFn: findUserByEmail
    })

    const handleSearchUser = async (formData: TeamMemberFormType) => {
        const data = {
            formData,
            projectId
        }
        mutation.mutate(data)
    }

    return (
        <>

            <form
                className="mt-10 space-y-5"
                onSubmit={handleSubmit(handleSearchUser)}
                noValidate
            >

                <div className="flex flex-col gap-3">
                    <label
                        className="font-normal text-2xl"
                        htmlFor="name"
                    >E-mail de Usuario</label>
                    <input
                        id="name"
                        type="text"
                        placeholder="E-mail del usuario a Agregar"
                        className="w-full p-3  border-gray-300 border"
                        {...register("email", {
                            required: "El Email es obligatorio",
                            pattern: {
                                value: /\S+@\S+\.\S+/,
                                message: "E-mail no válido",
                            },
                        })}
                    />
                    {errors.email && (
                        <ErrorMessage>{errors.email.message}</ErrorMessage>
                    )}
                </div>

                <input
                    type="submit"
                    className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3  text-white font-black  text-xl cursor-pointer"
                    value='Buscar Usuario'
                />
            </form>

            <div className=" mt-10">
                {mutation.isPending && <p className=" text-center">Cargando...</p>}
                {mutation.error && <p className=" text-center">{mutation.error.message}</p>}
                {mutation.data && <SearchResult user={mutation.data}/>}
            </div>
        </>
    )
}