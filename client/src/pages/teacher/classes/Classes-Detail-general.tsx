import { Icon } from "@iconify/react"
import { useParams } from "react-router-dom";
import { useClassroomStore } from "../../../stores/classroom.store";
import { useForm } from "react-hook-form";
import { editClassroomSchema, type EditClassroomPayload } from "../../../schemas/classroom.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect } from "react";
import { editClassroomApi } from "../../../api/classroom.api";

export default function ClassesDetailGeneral() {
    const { classroomId } = useParams<{ classroomId: string }>()
    const classroom = useClassroomStore((state) => state.classrooms.find((s) => s.id === classroomId))
    const editClassroom = useClassroomStore((state) => state.editClassroom)

    // validate form
    const { register, handleSubmit, reset, setError, formState: { errors, isSubmitting }, } = useForm<EditClassroomPayload>({
        resolver: zodResolver(editClassroomSchema)
    })

    useEffect(() => {
        if (classroom) {
            reset({
                name: classroom.name
            })
        }
    }, [classroom?.id, reset])

    const handleSave = async (payload: EditClassroomPayload): Promise<void> => {
        if (!classroomId) {
            throw new Error("ClassroomId Invalid.")
            return;
        }

        try {
            console.log("payload", payload)
            const updated = await editClassroomApi(classroomId, payload)
            editClassroom(updated)
        } catch (error) {
            setError("root", {
                message: "failed to edit classroom, Please try again."
            })
        }
    }

    if (!classroom) {
        return <p className="text-lg font-semibold text-gray-400">Information not found.</p>;
    }


    return (
        <>
            <form onSubmit={handleSubmit(handleSave)} className="flex flex-col justify-center items-center max-w-[300px] gap-5 whitespace-nowrap">
                <span className="font-semibold flex gap-5 justify-between items-center">Class :  <input type="text" {...register("name")}  className="font-normal px-4 py-1 border border-subtext rounded-lg" /></span>
                <span className="relative font-semibold flex gap-5 justify-between items-center">Code :  <input type="text" value={classroom?.code} className="font-normal px-4 py-1 border border-subtext rounded-lg" /><Icon icon="akar-icons:copy" className="absolute right-4 hover:scale-105 cursor-pointer text-accent" /></span>
                <button disabled={isSubmitting} onClick={() => handleSave} type="submit" className="w-full bg-accent text-secontext font-semibold py-1 rounded-lg">{isSubmitting ? "saving..." : "save"}</button>
                <div className="flex justify-between w-full font-semibold text-lg text-center mt-5">
                    <span className="flex flex-col">2 <span>Subjects</span></span>
                    <span className="flex flex-col">5 <span>Quiz</span></span>
                    <span className="flex flex-col">15 <span>Students</span></span>
                </div>
            </form>
        </>
    )
}