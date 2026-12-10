import type { ApiResponse } from "./auth.types";

// create subject
export interface SubjectItem {
    id: string;
    name: string;
    description?: string | null;
    teacher: {
        id: string;
        first_name: string;
        last_name: string;
    }
}

export interface CreateSubjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreated: (newSubject: SubjectItem) => void;
}

export interface EditSubjectProps {
    subject: {
        id: string,
        name: string,
        description?: string | null
    },
    onSaved: (updated: SubjectItem) => void
}

export type CreateSubjectApiResponse = ApiResponse<{
    subject: SubjectItem
}>

export type GetAllSubjectsApiResponse = ApiResponse<{
    subjects: SubjectItem[]
}>

export type EditSubjectApiResponse = ApiResponse<{
    subject: SubjectItem
}>