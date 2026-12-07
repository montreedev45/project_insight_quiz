import type { InstitutionItem, InstitutionApiResponse } from "../types/institution.types";
import { api } from "./client";


export const getInstitutionApi = async (): Promise<InstitutionItem[]> => {
    const res = await api.get<InstitutionApiResponse>('/api/institution')
    const { institutions } = res.data.data;

    return institutions
}