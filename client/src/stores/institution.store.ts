import { create } from "zustand"
import type { InstitutionItem } from "../types/institution.types"

interface InstitutionStoreState {
    institutions: InstitutionItem[],

    setInstitutions: (institutions: InstitutionItem[]) => void
}

export const useInstitutionStore = create<InstitutionStoreState>((set) => ({
    institutions: [],
    setInstitutions: ( institutions ) => {
        set({ institutions })
    }
}))