import axiosConfig from "./AxiosConfig";
import { BaseUrl } from "./BaseUrl";


export const addResumeApi= async(reqBody)=>{
    return await axiosConfig('post',`${BaseUrl}/resumeDatas`,reqBody)
}

export const getAllResumeApi=async()=>{
    return await axiosConfig('get',`${BaseUrl}/resumeDatas`,"")
}
export const deleteResumeApi=async(id)=>{
    return await axiosConfig('delete',`${BaseUrl}/resumeDatas/${id}`,{})
}
export const editResumeApi=async(id,reqBody)=>{
    return await axiosConfig('put',`${BaseUrl}/resumeDatas/${id}`,reqBody)
}

