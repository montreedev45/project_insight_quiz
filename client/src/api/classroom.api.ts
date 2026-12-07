import type { CreateClassroomPayload } from "../schemas/classroom.schema"
import type { ClassroomItem, CreateClassroomApiResponse, GetAllClassroomsApiResponse } from "../types/classroom.types"
import { api } from "./client"


export const createClassroomApi = async (payload: CreateClassroomPayload): Promise<ClassroomItem> => {
    const res = await api.post<CreateClassroomApiResponse>('/api/classroom', payload)
    const { classroom } = res.data.data

    return classroom
}

export const getAllClassroomApi = async (): Promise<ClassroomItem[]> => {
    const res = await api.get<GetAllClassroomsApiResponse>('/api/classroom')
    const { classrooms } = res.data.data

    return classrooms
}