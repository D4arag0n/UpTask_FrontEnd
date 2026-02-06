import api from "@/lib/axios";
import { dashboardProjectEschema, editProjectSchema, projectSchema, type ProjectFormDataType, type ProjectType } from "@/types/index";
import { isAxiosError } from "axios";

export async function createProject(formData: ProjectFormDataType){
    try {
        const { data } = await api.post('/projects', formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}

export async function getProjects(){
    try {
        //Aqui se ocupa un Interceptor, que esta definido en la carpeta lib->axios.ts linea 9
        const { data } = await api('/projects')
        const response = dashboardProjectEschema.safeParse(data)

        if(response.success){
            return response.data
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}

export async function getProjectById(projectId: ProjectType['_id']){
    try {
        const { data } = await api(`/projects/${projectId}`)
        const response = editProjectSchema.safeParse(data)
        if(response.success){
            return response.data
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}

export async function getProjectFullDetails(projectId: ProjectType['_id']){
    try {
        const { data } = await api(`/projects/${projectId}`)
        console.log(data)
        const response = projectSchema.safeParse(data)
        if(response.success){
            return response.data
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}

type UpdateProjectType = {
    formData: ProjectFormDataType,
    projectId: ProjectType['_id']
}
export async function updateProject({formData, projectId}: UpdateProjectType){
    try {
        const { data } = await api.put<string>(`/projects/${projectId}`, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}

export async function deleteProject(projectId: ProjectType['_id']){
    try {
        const { data } = await api.delete<string>(`/projects/${projectId}`)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}