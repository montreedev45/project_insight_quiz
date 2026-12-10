import { Link, NavLink, Outlet, useParams } from 'react-router-dom'
import { useClassroomStore } from '../../../stores/classroom.store'
import { useEffect } from 'react';

export default function ClassesDetail() {
    const { classroomId } = useParams<{ classroomId: string }>()

    const getAllClassrooms = useClassroomStore((state) => state.getAllClassrooms)
    const classrooms = useClassroomStore((state) => state.classrooms);
    const classroom = classrooms.find((c) => c.id === classroomId);

    // initial load
    useEffect(() => {
        getAllClassrooms()
    }, [])

    return (
        <>
            <div className="flex flex-col gap-10">
                <div className="flex items-center gap-2">
                    <Link to="/teacher/classes" className="text-xl font-semibold">Classes ({classrooms.length})</Link>
                    <svg
                        className="w-6 h-6 text-amber-500 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <p className="text-lg font-semibold">{classroom?.name}</p>
                </div>
                <div className="border h-[700px] rounded-lg">
                    <div className="grid border-b-0 rounded-t-lg border-heading grid-cols-4 font-semibold text-sm bg-gray-200">
                        <NavLink to={`/teacher/classes/${classroomId}/general`} className={({ isActive }) => `${isActive ? "text-accent bg-white border-e" : "border-b border-e"} py-2 px-2  md:px-10 rounded-tl-lg border-heading`}>General</NavLink>
                        <NavLink to={`/teacher/classes/${classroomId}/subjects`} className={({ isActive }) => `${isActive ? "text-accent  bg-white border-e" : "border-e border-b"} py-2 px-2  md:px-10 border-heading`}>Subjects</NavLink>
                        <NavLink to={`/teacher/classes/${classroomId}/quiz`} className={({ isActive }) => `${isActive ? "text-accent bg-white border-e" : "border-e border-b"} py-2 px-2  md:px-10 border-heading`}>Quiz</NavLink>
                        <NavLink to={`/teacher/classes/${classroomId}/students`} className={({ isActive }) => `${isActive ? "text-accent bg-white" : "border-b"} py-2 px-2  md:px-10 rounded-tr-lg border-heading`}>Students</NavLink>
                    </div>
                    <div className="py-20 px-10 flex justify-center">
                        <Outlet />
                    </div>
                </div>
            </div>
        </>
    )
}