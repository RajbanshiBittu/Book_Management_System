"use client";

import { useAuth } from "@/context/AuthContext";

export function useAuthHook() {
    const context = useAuth();
    if (!context) {
        throw new Error("useAuthHook must be used within AuthProvider");
    }

    return context;
}

export default useAuthHook;
