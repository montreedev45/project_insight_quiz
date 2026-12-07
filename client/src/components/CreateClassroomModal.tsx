import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import type { ClassroomItem } from "../types/classroom.types";
import { createClassroomSchema, type CreateClassroomPayload } from "../schemas/classroom.schema";
import { createClassroomApi } from "../api/classroom.api";
import { useSubjectStore } from "../stores/subject.store";

interface CreateClassroomModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreated: (newClassroom: ClassroomItem) => void;
}

export function CreateClassroomModal({ isOpen, onClose, onCreated }: CreateClassroomModalProps) {
    const subjects = useSubjectStore((state) => state.subjects)
    const getAllSubjectsStore = useSubjectStore((state) => state.getAllSubjectsStore)

    const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<CreateClassroomPayload>({
        resolver: zodResolver(createClassroomSchema),
        defaultValues: {
            name: "",
            subjectId: "",
        }
    })

    useEffect(() => {
        if (!isOpen) {
            reset()
            return;
        }

        const handleKeyDown = (e: KeyboardEvent) => {
            if (e.key === "Escape" && !isSubmitting) {
                onClose()
            }
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [isOpen, onClose, reset, isSubmitting])

    useEffect(() => {
        getAllSubjectsStore()
    }, [])

    if (!isOpen) return null;

    const onSubmit = async (values: CreateClassroomPayload) => {
        try {
            const created = await createClassroomApi(values)

            onCreated(created);
            reset();
            onClose();
        } catch (error) {
            setError("root", {
                message: "Failed to create classroom. Please try again."
            })
        }
    }

    return (
        <>
            <div
                className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
                onClick={() => {
                    if (!isSubmitting) onClose();
                }}
            >
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="create-classroom-title"
                    className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="mb-4 flex items-center justify-between">
                        <h2 id="create-classroom-title" className="text-lg font-bold text-gray-900">
                            Create New Classroom
                        </h2>
                        <button
                            type="button"
                            onClick={onClose}
                            disabled={isSubmitting}
                            className="rounded-md px-2 py-1 text-gray-500 hover:bg-gray-100 disabled:opacity-50"
                        >
                            ✕
                        </button>
                    </div>

                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        {errors.root && (
                            <p className="rounded-md bg-red-50 px-3 py-2 text-sm text-red-600">
                                {errors.root.message}
                            </p>
                        )}

                        <div>
                            <label htmlFor="classroom-name" className="mb-1 block text-sm font-medium text-gray-700">
                                Classroom Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="classroom-name"
                                type="text"
                                placeholder="e.g., Data Structures"
                                {...register("name")}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                            />
                            {errors.name && (
                                <p className="mt-1 text-xs text-red-500">{errors.name.message}</p>
                            )}
                        </div>

                        <div>
                            <label htmlFor="classroom-name" className="mb-1 block text-sm font-medium text-gray-700">
                                Select Subject <span className="text-red-500">*</span>
                            </label>
                            <select
                                id="subjectId"
                                {...register("subjectId")}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
                            >
                                <option value="">-- select subject --</option>
                                {subjects.map((item) => (
                                    <option key={item.id} value={item.id}>
                                        {item.name}
                                    </option>
                                ))}
                            </select>
                            {errors.subjectId && (
                                <p className="mt-1 text-xs text-red-500">{errors.subjectId.message}</p>
                            )}
                        </div>

                        <div className="flex justify-end gap-2 pt-2">
                            <button
                                type="button"
                                onClick={onClose}
                                disabled={isSubmitting}
                                className="rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 disabled:opacity-50"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:opacity-50"
                            >
                                {isSubmitting ? "Creating..." : "Create Classroom"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}