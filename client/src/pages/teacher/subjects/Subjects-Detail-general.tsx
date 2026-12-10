import { useParams } from "react-router-dom"
import { useSubjectStore } from "../../../stores/subject.store"
import { useForm } from "react-hook-form";
import { editSubjectSchema, type EditSubjectPayload } from "../../../schemas/subject.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { editSubjectApi } from "../../../api/subject.api";

export default function SubjectsDetailGeneral() {
    const { subjectId } = useParams<{ subjectId: string }>()
    const subject = useSubjectStore((state) => state.subjects.find((s) => s.id === subjectId))
    const editSubject = useSubjectStore((state) => state.editSubject)


    // validate form
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors, isSubmitting }
    } = useForm<EditSubjectPayload>({
        resolver: zodResolver(editSubjectSchema)
    })

    useEffect(() => {
        if (subject) {
            reset({
                name: subject.name,
                description: subject.description ?? ""
            })
        }
    }, [subject?.id, reset])

    const handleSaveSubject = async (payload: EditSubjectPayload) => {
        if (!subjectId) {
            throw new Error("SubjectId invalid.")
            return;
        }
        try {
            const updated = await editSubjectApi(subjectId, payload)
            editSubject(updated)

        } catch (error) {
            setError("root", {
                message: "Failed to edit subject. Please try again."
            })
        }
    }

    if (!subject) {
        return <p className="text-lg font-semibold text-gray-400">Information not found.</p>;
    }
    return (
        <>
            <form onSubmit={handleSubmit(handleSaveSubject)} className="flex flex-col justify-center items-center max-w-[300px] w-full gap-5 ">
                <span className="font-semibold w-full flex flex-col gap-1 justify-between items-start whitespace-nowrap">Subject Name :  <input type="text" {...register("name")} className="w-full rounded-md border font-normal border-gray-300 px-3 py-2 outline-none focus:border-blue-500" /></span>
                {errors.name && <p className="text-sm text-red-500">{errors.name.message}</p>}
                <span className="font-semibold w-full flex flex-col gap-1 justify-between items-start whitespace-nowrap">Description :  <textarea {...register("description")} className="w-full rounded-md border font-normal border-gray-300 px-3 py-2 outline-none focus:border-blue-500" /></span>
                {errors.description && (
                    <p className="text-sm text-red-500">{errors.description.message}</p>
                )}
                <button disabled={isSubmitting} onClick={() => handleSaveSubject} type="submit" className="w-full bg-accent text-secontext font-semibold py-1 rounded-lg">{isSubmitting ? "Saving..." : "Save"}</button>
                <div className="flex justify-between w-full font-semibold text-lg text-center mt-5">
                    <span className="flex flex-col">2 <span>Tags</span></span>
                    <span className="flex flex-col">4 <span>Classes</span></span>
                    <span className="flex flex-col">4 <span>Quiz</span></span>
                    <span className="flex flex-col">4 <span>Students</span></span>
                </div>
            </form>
        </>
    )
}