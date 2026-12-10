import { create } from "zustand";
import type { ClassroomItem } from "../types/classroom.types";
import { getAllClassroomApi } from "../api/classroom.api";


interface ClassroomStoreState {
    classrooms: ClassroomItem[],
    isLoading: boolean,
    error: string | null,

    createClassroom: (classroom: ClassroomItem) => void,
    getAllClassrooms: () => void,
    editClassroom: (classroom: ClassroomItem) => void
}

export const useClassroomStore = create<ClassroomStoreState>((set) => ({
    classrooms: [],
    isLoading: false,
    error: null,

    createClassroom: (classroom) => {
        set((state) => ({ classrooms: [...state.classrooms, classroom] }))
    },

    getAllClassrooms: async () => {
        set({ isLoading: true, error: null })
        try {
            const classrooms = await getAllClassroomApi();
            set({ classrooms, isLoading: false })
        } catch (err) {
            set({
                error: err instanceof Error ? err.message : "Failed to get all classroom",
                isLoading: false
            })
        }
    },

    editClassroom: async (classroom) => {
        set((state) => ({
            classrooms: state.classrooms.map((item) => item.id === classroom.id ? classroom : item)
        }))
    }

}))