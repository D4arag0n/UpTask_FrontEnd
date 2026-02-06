import { isAxiosError } from "axios";
import type { NoteFormDataType, NoteType, ProjectType, TaskType } from "../types";
import api from "@/lib/axios";

type NoteApiType = {
    formData: NoteFormDataType
    projectId: ProjectType['_id']
    taskId: TaskType['_id']
    noteId: NoteType['_id']
}

export async function createNote({projectId, taskId, formData} : Pick<NoteApiType, 'projectId' | 'taskId' | 'formData'>) {
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
            
        }
    }
}

export async function deleteNote({projectId,  taskId, noteId}: Pick<NoteApiType, 'projectId' | 'taskId' | 'noteId'>){
    try {
        const url = `/projects/${projectId}/tasks/${taskId}/notes/${noteId}`
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
            
        }
    }
}