import type { ApiResponse } from "./auth.types";

// create subject
export interface SubjectItem {
    id:string;
    name: string;
    description?: string | null;
    teacher: {
        id:string;
        first_name: string;
        last_name: string;
    }
}

export type CreateSubjectApiResponse = ApiResponse<{
    subject: SubjectItem
}>

export type GetAllSubjectsApiResponse = ApiResponse<{
    subjects: SubjectItem[]
}>