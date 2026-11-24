import { Icon } from "@iconify/react"

export default function ClassesDetailQuizStudent() {
    return (
        <>
            <div className="w-full overflow-x-auto max-w-[800px]">
                <table className="w-full min-w-[600px]">
                    <thead>
                        <tr className="border border-secondary bg-subtext">
                            <th className="border border-secondary px-10 py-2">Quiz</th>
                            <th className="border border-secondary px-10 py-2">status</th>
                            <th className="border border-secondary px-10 py-2">result</th>
                            <th className="border border-secondary px-10 py-2">action</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr className="border border-subtext">
                            <td className="border border-subtext ps-5 py-5">quiz 1</td>
                            <td className="border border-subtext py-5 flex border-0 justify-center items-center"><span className="bg-[#3EFF25] px-5 py-0.5 text-secontext text-sm font-semibold rounded-md">finish</span></td>
                            <td className="border border-subtext ps-5 py-5">8/10</td>
                            <td className="border-0 flex mt-6 justify-center items-center"><span className="bg-gray-300 px-5 py-0.5 text-secontext text-sm rounded-md">review</span></td>
                        </tr>
                        <tr className="border border-subtext">
                            <td className="border border-subtext ps-5 py-5">quiz 2</td>
                            <td className="border border-subtext py-5 flex border-0 justify-center items-center"><span className="bg-red-500 px-5 py-0.5 text-secontext text-sm font-semibold rounded-md">unfinish</span></td>
                            <td className="border border-subtext ps-5 py-5">?</td>
                            <td className="border-0 flex mt-6 justify-center items-center"><span className="bg-accent px-5 py-0.5 text-secontext text-sm rounded-md">start</span></td>
                        </tr>
                        <tr className="border border-subtext">
                            <td className="border border-subtext ps-5 py-5">quiz 3</td>
                            <td className="border border-subtext py-5 flex border-0 justify-center items-center"><span className="bg-[#3EFF25] px-5 py-0.5 text-secontext text-sm font-semibold rounded-md">finish</span></td>
                            <td className="border border-subtext ps-5 py-5">8/10</td>
                            <td className="border-0 flex mt-6 justify-center items-center"><span className="bg-gray-300 px-5 py-0.5 text-secontext text-sm rounded-md">review</span></td>
                        </tr>
                        <tr className="border border-subtext">
                            <td className="border border-subtext ps-5 py-5">quiz 4</td>
                            <td className="border border-subtext py-5 flex border-0 justify-center items-center"><span className="bg-[#3EFF25] px-5 py-0.5 text-secontext text-sm font-semibold rounded-md">finish</span></td>
                            <td className="border border-subtext ps-5 py-5">8/10</td>
                            <td className="border-0 flex mt-6 justify-center items-center"><span className="bg-gray-300 px-5 py-0.5 text-secontext text-sm rounded-md">review</span></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}