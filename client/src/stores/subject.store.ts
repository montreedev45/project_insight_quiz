import { create } from "zustand";
import type { SubjectItem } from "../types/subject.types";
import { getAllSubjectsApi } from "../api/subject.api";

interface SubjetStoreState {
    subjects: SubjectItem[],
    isLoading: boolean;
    error: string | null

    getAllSubjectsStore: () => void;
    createSubject: (subject: SubjectItem) => void;
    editSubject: (subject: SubjectItem) => void;

}

export const useSubjectStore = create<SubjetStoreState>((set) => ({
    subjects: [],
    isLoading: false,
    error: null,

    getAllSubjectsStore: async () => {
        set({ isLoading: true, error: null })
        try {
            const subjects = await getAllSubjectsApi();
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
    },

    editSubject: async (subject) => {
        set((state) => ({ subjects: state.subjects.map((item) => item.id === subject.id ? subject : item) }))
    }
}))