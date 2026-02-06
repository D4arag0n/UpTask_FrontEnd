import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import TaskForm from './TaskForm';
import type { TaskFormDataType } from '@/types/index';
import { useForm } from 'react-hook-form';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'react-toastify';
import { createTask } from '@/api/TaskApi';

export default function AddTaskModal() {

    const navigate = useNavigate()

    //Con estas lineas podemos obtener la informacion de la URL
    const location = useLocation()
    //location.search nos da la informacion que hay dentro de la url despues del simbolo ? en este caso ?newTask=true
    //URLSearchParams nos da en forma de array todos los parametros de busqueda 
    const queryParams = new URLSearchParams(location.search) 
    //queryParams.get('newTask') nos devuelve true si la variable de la url newTask existe y null si no existe
    const modalTask = queryParams.get('newTask') 
    //Verificamos si existe y si no lo mandamos como false ya que devuelve null
    const show = modalTask ? true : false 

    //Obteniendo el projectId de la URL
    const params = useParams()
    const projectId = params.projectId!

    const initialValues : TaskFormDataType= {
        name: '',
        description: ''
    }

    const {register, handleSubmit, reset, formState: {errors}} = useForm({defaultValues: initialValues})

    const queryClient = useQueryClient()

    const { mutate } = useMutation({
        mutationFn: createTask,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            //Este se agrega para que se actualicen las tareas en la vista
            queryClient.invalidateQueries( {queryKey: ['getProject', projectId]} ) 
            toast.success(data)
            reset() //Reiniciamos el formulario
            navigate(location.pathname, {replace: true}) //Cerramos el model
        }
    })

    const handleCreateTask = (formData: TaskFormDataType) => {
        mutate({
            formData,
            projectId
        })
    }

    return (
        <>
            <Transition appear show={show} as={Fragment}>
                <Dialog as="div" className="relative z-10" onClose={() => navigate(location.pathname, {replace: true})}>
                    <Transition.Child
                        as={Fragment}
                        enter="ease-out duration-300"
                        enterFrom="opacity-0"
                        enterTo="opacity-100"
                        leave="ease-in duration-200"
                        leaveFrom="opacity-100"
                        leaveTo="opacity-0"
                    >
                        <div className="fixed inset-0 bg-black/60" />
                    </Transition.Child>

                    <div className="fixed inset-0 overflow-y-auto">
                        <div className="flex min-h-full items-center justify-center p-4 text-center">
                            <Transition.Child
                                as={Fragment}
                                enter="ease-out duration-300"
                                enterFrom="opacity-0 scale-95"
                                enterTo="opacity-100 scale-100"
                                leave="ease-in duration-200"
                                leaveFrom="opacity-100 scale-100"
                                leaveTo="opacity-0 scale-95"
                            >
                                <Dialog.Panel className="w-full max-w-4xl transform overflow-hidden rounded-2xl bg-white text-left align-middle shadow-xl transition-all p-16">
                                    <Dialog.Title
                                        as="h3"
                                        className="font-black text-4xl  my-5"
                                    >
                                        Nueva Tarea
                                    </Dialog.Title>

                                    <p className="text-xl font-bold">Llena el formulario y crea  {''}
                                        <span className="text-fuchsia-600">una tarea</span>
                                    </p>

                                    <form
                                        className='mt-10 space-y-5'
                                        onSubmit={handleSubmit(handleCreateTask)}
                                        noValidate
                                    >

                                        <TaskForm 
                                            register={register}
                                            errors={errors}
                                        />


                                        <input 
                                            type="submit" 
                                            value="Guardar Tarea" 
                                            className=" bg-fuchsia-600 hover:bg-fuchsia-700 w-full p-3 text-white uppercase font-bold 
                                                        cursor-pointer transition-colors"
                                            />
                                    </form>

                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}
