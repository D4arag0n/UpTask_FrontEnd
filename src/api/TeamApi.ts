import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { TeamMembersSchema, type ProjectType, type TeamMemberFormType, type TeamMemberType } from "../types"; 

type findUserByEmailType = {
    formData: TeamMemberFormType
    projectId: ProjectType['_id']
}
export async function findUserByEmail({formData, projectId}: findUserByEmailType) {
    try {
        const url = `/projects/${projectId}/team/find`
        const { data } = await api.post(url, formData)
        console.log(data)
        return data
        
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

type addMemberToProjectType = {
    id: TeamMemberType['_id']
    projectId: ProjectType['_id']
}

export async function addMemberToProject({id, projectId}: addMemberToProjectType){
    try {
        const url = `/projects/${projectId}/team`
        const { data } = await api.post(url, {id})
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
            
        }
    }

}

export async function getProjectTeam(projectId: ProjectType['_id']){
    try {
        const url = `/projects/${projectId}/team`
        const { data } = await api(url)
        const response = TeamMembersSchema.safeParse(data)
        if(response.success){
            return response.data
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error)
        }
    }
}
type removeProjectMemberType = {
    projectId: ProjectType['_id']
    id: TeamMemberType['_id']
}
export async function removeProjectMember({ projectId, id }: removeProjectMemberType){
    try {
        const url = `/projects/${projectId}/team`
        const { data } = await api.delete(url, {
            data: { id } // en este caso en el delete se tiene que mandar asi, para que el valor pueda ir en el body 
        })
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
            
        }
    }
}