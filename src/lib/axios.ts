import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_URL
})

//Este interceptor nos ayuda a que en los EndPoints que ocupen el token se agregue por default
//sin necesidad de que se repita el codigo de configuracion en cada EndPoint donde se requiera el token
api.interceptors.request.use( config => {
    //Obtenemos el token de local storage
    const token = localStorage.getItem('AUTH_TOKEN')
    if(token){
        config.headers.Authorization = `Bearer ${token}`
    }

    return config
})

export default api