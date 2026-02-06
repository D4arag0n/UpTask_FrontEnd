import type { ProjectType, TaskProjectType, TaskStatusType } from "@/types/index"
import TaskCard from "./TaskCard"
import DropTask from "./DropTask"
import { DndContext, type DragEndEvent } from '@dnd-kit/core'
import { useMutation, useQueryClient } from "@tanstack/react-query"
import { updateStatus } from "@/api/TaskApi"
import { toast } from "react-toastify"
import { useParams } from "react-router-dom"

type TaskListProps = {
    tasks: TaskProjectType[]
    canEdit: boolean
}

type GroupesTaksType = {
    [key: string]: TaskProjectType[]
}

const initialGroups: GroupesTaksType = {
    pending: [],
    onHold: [],
    inProgress: [],
    underReview: [],
    completed: []
}

const statusStyles: { [key: string]: string } = {
    pending: "border-t-slate-500",
    onHold: "border-t-red-500",
    inProgress: "border-t-blue-500",
    underReview: "border-t-amber-500",
    completed: "border-t-emerald-500"
}

const statusTranslation: { [key: string]: string } = {
    pending: "Pendiente",
    onHold: "En espera",
    inProgress: "En progreso",
    underReview: "En revisión",
    completed: "Completada"
}

export default function TaskList({ tasks, canEdit }: TaskListProps) {

    //console.log(tasks)
    const groupedTasks = tasks.reduce((acc, task) => {
        let currentGroup = acc[task.status] ? [...acc[task.status]] : [];
        currentGroup = [...currentGroup, task]
        return { ...acc, [task.status]: currentGroup };
    }, initialGroups);
    //console.log(initialGroups)
    //console.log(Object.entries(groupedTasks))


    //esta funcion se copia de TaskModalDetails.tsx, ya que al hacer drag n drop,  se usa la misma funcion
    const queryClient = useQueryClient()
    const params = useParams()
    const projectId = params.projectId!
    const { mutate } = useMutation({
        mutationFn: updateStatus,
        onError: (error) => {
            toast.error( error.message )
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['getProject', projectId] })
            toast.success(data)
        }
    })

    //esta funcion se manda a llamar en el DndContext
    const handleDragEnd = (e: DragEndEvent) => {
        const { over, active } = e

        if(over && over?.id){//Aqui revisamos si al soltar el elemento, lo hizo en una zona válida
            const taskId = active.id.toString()
            const status = over.id as TaskStatusType

            mutate({projectId, taskId, status})

            //Esta es una funcion de queryClient que nos permite hacer manejo de los datos ya cachados
            queryClient.setQueryData(['getProject', projectId], (prevData: ProjectType) => {
                //prevData contiene lo que ya ha sido consultado, lo que hacemos es manejarlo
                const updatedTask = prevData.tasks.map((task) => {
                    if(task._id === taskId){//Verificamos si alguna de las tareas coincide con la que modificamos su status
                        return {
                            ...task,
                            status
                        }
                    }
                    return task
                })

                //Este return es para lo que hay en prevData
                //Es como decirle actualiza ya lo cacheado manteniendo lo ya consultado, y actualizamos dentro de este 
                //las tareas 
                return {
                    ...prevData,
                    tasks: updatedTask
                }
            })

        }
    }
    return (
        <>
            <h2 className="text-5xl font-black my-10">Tareas</h2>

            <div className='flex gap-5 overflow-x-scroll 2xl:overflow-auto pb-32'>
                <DndContext onDragEnd={handleDragEnd}>
                    {Object.entries(groupedTasks).map(([status, tasks]) => (
                        <div key={status} className='min-w-[300px] 2xl:min-w-0 2xl:w-1/5'>
                            <h3
                                className={`capitalize text-xl font-light border border-slate-300 bg-white p-3 border-t-8 ${statusStyles[status]}`}
                            >{statusTranslation[status]}</h3>
                            <DropTask status={status}/>
                            <ul className='mt-5 space-y-5'>
                                {tasks.length === 0 ? (
                                    <li className="text-gray-500 text-center pt-3">No Hay tareas</li>
                                ) : (
                                    tasks.map(task => <TaskCard key={task._id} task={task} canEdit={canEdit} />)
                                )}
                            </ul>
                        </div>
                    ))}
                </DndContext>
            </div>
        </>
    )
}
