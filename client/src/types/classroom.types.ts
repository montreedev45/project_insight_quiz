import type { ApiResponse } from "./auth.types";


export interface ClassroomItem {
    id: string;
    name: string;
    code: string;
    teacher: {
        id: string;
        first_name: string;
        last_name: string;
    }
}

export type CreateClassroomApiResponse = ApiResponse<{
    classroom: ClassroomItem
}>

export type GetAllClassroomsApiResponse = ApiResponse<{
    classrooms: ClassroomItem[]
}>

export type EditClassroomApiResponse = ApiResponse<{
    classroom: ClassroomItem
}>