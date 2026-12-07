import type { CreateSubjectPayload } from "../schemas/subject.schema"
import type { SubjectItem, CreateSubjectApiResponse, GetAllSubjectsApiResponse } from "../types/subject.types"
import { api } from "./client"

export const createSubjectApi = async (payload: CreateSubjectPayload): Promise<SubjectItem> => {
    const res = await api.post<CreateSubjectApiResponse>('/api/subject', payload)
    const { subject } = res.data.data

    return subject
}

export const getAllSubjects = async (): Promise<SubjectItem[]> => {
    const res = await api.get<GetAllSubjectsApiResponse>('/api/subject')
    const { subjects } = res.data.data

    return subjects
}