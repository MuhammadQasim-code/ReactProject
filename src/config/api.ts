import axios from "axios"

const apiInstance = axios.create({
    baseURL:"https://fakestoreapi.com"
})

export const Get = (endpoint:string,id?:any) => {
    if (endpoint.startsWith("http")) {
    return axios.get(endpoint); 
  }
  return apiInstance.get(`${endpoint}/${id ? id : ""}`);
}

export const Post = (endpoint:string , body?:any) =>{
    return apiInstance.post(`${endpoint}`,body)
}

export const Put = (endpoint:string , id:any, body?:any) =>{
    return apiInstance.put(`${endpoint}/${id}`,body)
}

export const Delete = (endpoint:string,id?:any) =>{
    return apiInstance.delete(`${endpoint}/${id}`)
}