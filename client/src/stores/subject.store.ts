import { create } from "zustand";
import type { SubjectItem } from "../types/subject.types";
import { getAllSubjects } from "../api/subject.api";

interface SubjetStoreState {
    subjects: SubjectItem[],
    isLoading: boolean;
    error: string | null

    getAllSubjectsStore: () => void
    createSubject: (subject: SubjectItem) => void;

}

export const useSubjectStore = create<SubjetStoreState>((set) => ({
    subjects: [],
    isLoading: false,
    error: null,

    getAllSubjectsStore: async () => {
        set({ isLoading: true, error: null })
        try {
            const subjects = await getAllSubjects();
            set({ subjects, isLoading: false })
        } catch (err) {
            set({ 
                error: err instanceof Error ? err.message : "Failed to get all subjects",
                isLoading: false
            })
        }
    },

    createSubject: (subject) => {
        set((state) => ({ subjects: [subject, ...state.subjects] }))
    }
}))