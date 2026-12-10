import { useNavigate } from "react-router-dom"
import { Icon } from "@iconify/react"
import { useEffect, useState } from "react"
import { CreateClassroomModal } from "../../../components/CreateClassroomModal"
import { useClassroomStore } from "../../../stores/classroom.store"
import type { ClassroomItem } from "../../../types/classroom.types"

export default function Classes() {
    const navigate = useNavigate()
    const [isCreateClassroomModal, setIsCreateClassroomModal] = useState(false)

    // store
    const classrooms = useClassroomStore((state) => state.classrooms)
    const createClassroom = useClassroomStore((state) => state.createClassroom)
    const getAllClassrooms = useClassroomStore((state) => state.getAllClassrooms)

    // initial load
    useEffect(() => {
        getAllClassrooms()
    }, [])

    const handleClickItem = (item: ClassroomItem) => {
        navigate(`/teacher/classes/${item.id}/general`)
    }
    return (
        <>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col sm:flex-row gap-5 justify-between">
                    <p className="text-xl font-semibold whitespace-nowrap">Classes ({classrooms.length})</p>
                    <div className="flex flex-row justify-end gap-5">
                        <div className="relative flex items-center">
                            <Icon icon="akar-icons:search" width={20} height={20} className="absolute left-2 text-gray-300" />
                            <input type="text" placeholder="Search..." className="bg-secondary  w-full rounded-4xl py-1 px-10 font-semibold text-gray-400 outline-0 border-2 border-gray-300" />
                        </div>
                        <div className="bg-accent text-secontext px-2 py-1.5 rounded-lg caret-transparent">
                            <button onClick={() => setIsCreateClassroomModal(true)} className="whitespace-nowrap font-semibold flex items-center px-4"><Icon icon="mdi:plus" className="font-semibold" width={20} height={20} />Create Class</button>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 place-items-center gap-15 max-h-[600px] p-5 overflow-auto">
                    {classrooms.map((item) => (
                        <div key={item.id} onClick={() => handleClickItem(item)} className="cursor-pointer hover:scale-105 transition-all flex  flex-col  gap-5 w-full max-w-[300px] p-5 border border-l-8 border-gray-300 rounded-2xl text-heading">
                            <div className="flex items-center justify-between">
                                <span className="py-0.5 gap-2 flex items-center text-heading text-lg font-semibold rounded-lg">{item.name}</span>
                                <Icon icon="pinhead:three-dots-up-down" />
                            </div>
                            <div className="flex items-center gap-3">
                                <p className="text-xl font-bold">{item.code}</p><Icon icon="akar-icons:copy" width={25} height={25} className="text-accent hover:scale-105" />
                            </div>
                            <div className="flex gap-3">
                                <span className="flex gap-1 items-center font-semibold text-sm"><Icon icon="mdi:people" width={20} height={20} />15</span>
                                <span className="flex gap-1 items-center font-semibold text-sm"><Icon icon="iconoven:quiz-bubble" width={20} height={20} />5</span>
                            </div>
                            <span className="flex items-center justify-end gap-2 font-semibold"><Icon icon="reicon:teacher-filled" width={20} height={20} className="text-accent" /><p>{item.teacher.first_name}</p><p>{item.teacher.last_name}</p></span>
                        </div>
                    ))}
                </div>

                <CreateClassroomModal
                    isOpen={isCreateClassroomModal}
                    onClose={() => setIsCreateClassroomModal(false)}
                    onCreated={(values) => createClassroom(values)}
                />
            </div>
        </>
    )
}