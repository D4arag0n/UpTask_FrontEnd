//Modal para mostrar los detalles de una tarea seleccionada
import { Fragment } from 'react';
import { Dialog, Transition } from '@headlessui/react';
import { Navigate, useLocation, useNavigate, useParams } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { getTaskById, updateStatus } from '@/api/TaskApi';
import { toast } from 'react-toastify';
import { formatDate } from '@/utils/utils';
import { statusTranslation } from '@/locales/es';
import type { TaskType } from '@/types/index';
import NotesPanel from '../notes/NotesPanel';

export default function TaskModalDetails() {
  
    //Obtenemos el projectId
    const params = useParams()
    const projectId = params.projectId!

    //Obtenemos el id de la tarea
    const location = useLocation()
    const queryParams = new URLSearchParams(location.search)
    const taskId = queryParams.get('viewTask')!
    const show = taskId ? true : false

    const navigate = useNavigate()

    //Consultamos en la BD para obtener los detalles de la tarea
    const { data, isError, error } = useQuery({
        queryKey: ['getTask', taskId],
        queryFn: () => getTaskById({projectId, taskId}),
        enabled: !!taskId, //Volvemos a usar el deoble !! para verificar que si existe esta variable, se haga la consulta
        retry: false
    })

    const queryClient = useQueryClient()
    const { mutate } = useMutation({
        mutationFn: updateStatus,
        onError: (error) => {
            toast.error(error.message)
        },
        onSuccess: (data) => {
            toast.success(data),
            //Este lo usamos para que todo el componente DetailsProjectView se actualice
            queryClient.invalidateQueries({queryKey: ['getProject', projectId]})
            //Este es para que el Card de la tarea seleccionada se actualice
            queryClient.invalidateQueries({queryKey: ['getTask', taskId]})
        }
    })

    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const status = e.target.value as TaskType['status']
        const data = {
            projectId,
            taskId,
            status
        }

        mutate(data)
    }

    if(isError){
        //LE agregamos {toastId: 'error'} para que no se muestre dos veces por el doble render que hace React
        toast.error(error.message, {toastId: 'error'})  
        //Usamos Navigate para redireccionar, ya que si usamos el metodo navigate(location.pathname, {replace: true})}
        //nos da error React
        return <Navigate to={`/projects/${projectId}`}/> 
    }
    if(data) return (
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
                                    <p className='text-sm text-slate-400'>Agregada el: {formatDate(data.createdAt)}</p>
                                    <p className='text-sm text-slate-400'>Última actualización: {formatDate(data.updatedAt)}</p>
                                    <Dialog.Title
                                        as="h3"
                                        className="font-black text-4xl text-slate-600 my-5"
                                    >{data.name}
                                    </Dialog.Title>
                                    <p className='text-lg text-slate-500 mb-2'>Descripción: {data.description}</p>
                                    {data.completedBy && (
                                        <>
                                            <p className='font-bold text-2xl text-slate-600 my-5'>Historial de movimientos</p>
                                            <ul className=' list-decimal'>
                                                {data.completedBy.map(activityLog => (
                                                    <li key={activityLog._id}>
                                                            <span className=' font-bold text-slate-500'>
                                                                {statusTranslation[activityLog.status]} por: {' '}
                                                            </span>
                                                            {activityLog.user.name}
                                                        </li>
                                                )) }
                                            </ul>
                                        </>
                                    )}
                                    
                                    <div className='my-5 space-y-3'>
                                        <label className='font-bold'>Estado Actual:</label>
                                        
                                        
                                        <select 
                                            name="status" 
                                            id="status"
                                            className='w-full p-3 bg-white border border-gray-300'
                                            defaultValue={data.status}
                                            onChange={handleChange}
                                        >
                                            {Object.entries(statusTranslation).map(([key, value]) => (
                                                <option key={key} value={key}>
                                                    {value}
                                                </option>
                                            ))}
                                        </select>

                                        <NotesPanel 
                                            notes={data.notes}
                                        />
                                    </div>
                                </Dialog.Panel>
                            </Transition.Child>
                        </div>
                    </div>
                </Dialog>
            </Transition>
        </>
    )
}
