import type { CreateSubjectPayload, EditSubjectPayload } from "../schemas/subject.schema"
import type { SubjectItem, CreateSubjectApiResponse, GetAllSubjectsApiResponse, EditSubjectApiResponse } from "../types/subject.types"
import { api } from "./client"

export const createSubjectApi = async (payload: CreateSubjectPayload): Promise<SubjectItem> => {
    const res = await api.post<CreateSubjectApiResponse>('/api/subject', payload)
    const { subject } = res.data.data

    return subject
}

export const getAllSubjectsApi = async (): Promise<SubjectItem[]> => {
    const res = await api.get<GetAllSubjectsApiResponse>('/api/subject')
    const { subjects } = res.data.data

    return subjects
}

export const editSubjectApi = async (subjectId: string, payload: EditSubjectPayload): Promise<SubjectItem> => {
    const res = await api.patch<EditSubjectApiResponse>(`/api/subject/${subjectId}`, payload)
    const { subject } = res.data.data

    return subject
}