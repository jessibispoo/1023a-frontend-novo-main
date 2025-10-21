import axios from 'axios'

const api = axios.create({
    baseURL:import.meta.env.VITE_BASE_URL
})

//Middleware  ->  interceptadores

//Adicionar um interceptor de requisição: inclui o token em todas as requisições
api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token")
    if (token) 
        config.headers.Authorization = `Bearer ${token}`
    return config
})

//interceptor de resposta: trata erros globais
api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error?.response?.status
        if (status === 401 && !(error?.response?.config?.url?.endWith("/login"))) {
            localStorage.removeItem("token")
            window.location.href = "/login?mensagem=Token expirado"
            // Redirecionar para a página de login ou mostrar uma mensagem de erro
        }
        return Promise.reject(error)
    }
)

export default api
    