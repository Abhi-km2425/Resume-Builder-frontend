import { commonApi } from "./commonApi"
import { serverURL } from "./serverURL";


//1.add resumes details to the server-post-reqBody

export const addResumeAPI=async(reqBody)=>{
    return await commonApi("post",  `${serverURL}/resumes`,reqBody)
}

//2.Get resume details by get method
export const getAllResumeAPI=async()=>{
    return await commonApi("GET",  `${serverURL}/resumes`,"")
}

//3.Get resume details by get method
export const deleteResumeAPI=async(id)=>{
    return await commonApi("DELETE",  `${serverURL}/resumes/${id}`,"")
}

//4.Get a resume api
export const getAResumeAPI=async(id)=>{
    return await commonApi("GET",  `${serverURL}/resumes/${id}`,"")
}

//5.update resume 
export const updateResumeAPI=async(id,reqbody)=>{
    return await commonApi("PUT",  `${serverURL}/resumes/${id}`,reqbody)
}