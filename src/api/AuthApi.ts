import api from "@/lib/axios";
import { isAxiosError } from "axios";
import { UserSchema, type CheckPasswordFormType, type ConfirmTokenType, type ForgotPasswordFormType, type LoginFormDataType, type NewPasswordFormType, type RegisterFormDataType, type RequestConfirmationCodeFormType } from "../types";

export async function createAccount(formData: RegisterFormDataType){
    try {
        const url = `/auth/create-account`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function confirmAccount(formData: ConfirmTokenType){
    try {
        const url = `/auth/confirm-account`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function requestCode(formData: RequestConfirmationCodeFormType){
    try {
        const url = `/auth/request-code`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function login(formData: LoginFormDataType){
    try {
        const url = `/auth/login`
        const { data } = await api.post<string>(url, formData)
        localStorage.setItem('AUTH_TOKEN', data)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function forgotPassword(formData: ForgotPasswordFormType){
    try {
        const url = `/auth/forgot-password`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function validateToken(formData: ConfirmTokenType){
    try {
        const url = `/auth/validate-token`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

type updatePasswordType = {
    formData: NewPasswordFormType
    token: ConfirmTokenType['token']
}

export async function updatePassword({formData, token} : updatePasswordType){
    try {
        const url = `/auth/update-password/${token}`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function getUser(){
    try {
        const url = `/auth/user`
        const { data } = await api(url)
        const response = UserSchema.safeParse(data)
        if(response.success){
            return response.data 
        }
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
        }
    }
}

export async function checkPassword(formData: CheckPasswordFormType){
    try {
        const url = `/auth/check-password`
        const { data } = await api.post<string>(url, formData)
        return data
    } catch (error) {
        if(isAxiosError(error) && error.response){
            throw new Error(error.response.data.error);
            
        }
    }
}