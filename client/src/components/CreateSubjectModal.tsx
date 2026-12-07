import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { createSubjectSchema, type CreateSubjectPayload } from "../schemas/subject.schema";
import type { SubjectItem } from "../types/subject.types";
import { createSubjectApi } from "../api/subject.api";
import { useEffect } from "react";

interface CreateSubjectModalProps {
    isOpen: boolean;
    onClose: () => void;
    onCreated: (newSubject: SubjectItem) => void;
}

export function CreateSubjectModal({ isOpen, onClose, onCreated }: CreateSubjectModalProps) {
    const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting } } = useForm<CreateSubjectPayload>({
        resolver: zodResolver(createSubjectSchema),
        defaultValues: {
            name: "",
            description: ""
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

    if (!isOpen) return null;

    const onSubmit = async (values: CreateSubjectPayload) => {
        try {
            const created = await createSubjectApi(values)

            onCreated(created);
            reset();
            onClose();
        } catch (error) {
            setError("root", {
                message: "Failed to create subject. Please try again."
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
                    aria-labelledby="create-subject-title"
                    className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
                    onClick={(e) => e.stopPropagation()}
                >
                    <div className="mb-4 flex items-center justify-between">
                        <h2 id="create-subject-title" className="text-lg font-bold text-gray-900">
                            Create New Subject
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
                            <label htmlFor="subject-name" className="mb-1 block text-sm font-medium text-gray-700">
                                Subject Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                id="subject-name"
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
                            <label
                                htmlFor="subject-description"
                                className="mb-1 block text-sm font-medium text-gray-700"
                            >
                                Description
                            </label>
                            <textarea
                                id="subject-description"
                                rows={3}
                                placeholder="Optional summary of the subject..."
                                {...register("description")}
                                className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm outline-none focus:border-blue-500"
                            />
                            {errors.description && (
                                <p className="mt-1 text-xs text-red-500">{errors.description.message}</p>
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
                                {isSubmitting ? "Creating..." : "Create Subject"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}