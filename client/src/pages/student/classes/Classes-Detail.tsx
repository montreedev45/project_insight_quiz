import { Link, NavLink, Outlet } from 'react-router-dom'

export default function ClassesDetailStudent() {

    const classId = "111111111111"
    return (
        <>
            <div className="flex flex-col gap-10">
                <div className="flex items-center gap-2">
                    <Link to="/student/classes" className="text-xl font-semibold">Classes (4)</Link>
                    <svg
                        className="w-6 h-6 text-amber-500 shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={3}
                    >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    <p className="text-lg font-semibold">M.4/1</p>
                </div>
                <div className="border min-h-[700px] h-full rounded-lg">
                    <div className="grid border-b-0 rounded-t-lg border-heading grid-cols-3 font-semibold text-sm bg-gray-200">
                        <NavLink to={`/student/classes/${classId}/quiz`} className={({ isActive }) => `${isActive ? "text-accent bg-white border-e" : "border-e border-b"} py-2 px-2  md:px-10 rounded-tl-lg border-heading`}>Quiz (4)</NavLink>
                        <NavLink to={`/student/classes/${classId}/students`} className={({ isActive }) => `${isActive ? "text-accent bg-white border-e" : "border-b border-e"} py-2 px-2  md:px-10 border-heading`}>Students (2)</NavLink>
                        <NavLink to={`/student/classes/${classId}/teacher`} className={({ isActive }) => `${isActive ? "text-accent bg-white" : "border-b"} py-2 px-2  md:px-10 rounded-tr-lg border-heading`}>Teacher</NavLink>
                    </div>
                    <div className="py-20 px-10 flex justify-center">
                        <Outlet />
                    </div>
                </div>
            </div>
        </>
    )
}