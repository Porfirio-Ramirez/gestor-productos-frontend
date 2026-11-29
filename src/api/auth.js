import api from './axios'

export async function login(email, password) {
    const response = await api.post('/auth/login', {
        email,
        password
    })
    return response.data
}

export async function register(email, password, confirmPassword) {
    const response = api.post('/auth/register',{
        email,
        password,
        confirmPassword
})
    return response.data
}

export async function verifyEmail(token) {
    const response = await api.post('/auth/verify-email', {token})
    return response.data
    
}

export async function forgotPassword(email) {
    const response = await api.post('/auth/forgot-password', {email})
    return response.data
    
}

export async function resetPassword(token, newPassword, confirmNewPassword) {
    const response = await api.post('/auth/reset-password', {
        token, 
        newPassword,
        confirmNewPassword
    })
    return response.data
    
}