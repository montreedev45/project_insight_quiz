import type { ApiResponse } from "./auth.types";

// get institution
export interface InstitutionItem {
    id: string
    name: string;
}

export type InstitutionApiResponse = ApiResponse<{
    institutions: InstitutionItem[];
}>