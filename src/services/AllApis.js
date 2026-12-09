import AxiosConfig from "./AxiosConfig"
import { BASEURL } from "./BaseURL"

export const addStudent = async(reqBody)=>{
   return await AxiosConfig('post',`${BASEURL}/studentDatas`,reqBody)
}

export const getStudent = async()=>{
    return await AxiosConfig('get', `${BASEURL}/studentDatas`, '')
}
export const deleteStudent = async(id)=>{
    return await AxiosConfig('delete',`${BASEURL}/studentDatas/${id}`,'')
}

export const updateStudent = async(id,reqBody)=>{
    return await AxiosConfig('put',`${BASEURL}/studentDatas/${id}`,reqBody)
}