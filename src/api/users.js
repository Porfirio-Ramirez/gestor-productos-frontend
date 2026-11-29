import api from "./axios";

export async function getUsers() {
    const response = await api.get('/auth/users')
    return response.data
    
}


export async function searchUserByEmail(email) {
    const response = await api.get('/auth/users/search',{
        params: {email}
    })
    
    return response.data
}

export async function updateUserStatus(id, enabled) {
    const response = await api.put(`/auth/users/${id}/enabled`, {enabled})
    return response.data
}

export async function deleteUser(id) {
 const response = await api.delete(`/auth/users/${id}`)
    return response.data
}

export async function updateUserRole(id, role) {
    const response = await api.put(`/auth/users/${id}/role`, { role })
    return response.data
}