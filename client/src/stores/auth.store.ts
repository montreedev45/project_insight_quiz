import { create } from 'zustand'
import type { AuthUser } from '../types/auth.types'

interface AuthStoreState {
    token: string | null,
    user: AuthUser | null,
    setAuth: (payload: { token: string; user: AuthUser }) => void;
    logout: () => void;
}



export const useAuthStore = create<AuthStoreState>((set) => ({
    token: localStorage.getItem("token"),
    user: null,

    setAuth: ({ token, user }) => {
        localStorage.setItem("token", token);
        set({ token, user })
    },

    logout: () => {
        localStorage.removeItem("token");
        set({ token: null, user: null })
    }
}))