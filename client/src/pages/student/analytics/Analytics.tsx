import { Icon } from "@iconify/react"
import barChart from '../../../assets/barChart.svg'
import account from '../../../assets/account.svg'
import performance from '../../../assets/performance.svg'

export default function AnalyticsStudent() {
    return (
        <>
            <div className="flex flex-col gap-10">
                <div className="flex flex-col md:flex-row gap-5 justify-between">
                    <p className="text-xl font-semibold">Analytics</p>
                    <div className="flex gap-5 lg:gap-10 flex-wrap lg:flex-nowrap justify-end">
                        <div className="bg-accent text-heading text-secontext py-1.5 px-6 rounded-lg caret-transparent">
                            <select name="menu" id="" className="bg-accent outline-0 border-0 px-4 font-semibold">
                                <option value="" className="" selected>Math</option>
                            </select>
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 place-items-center gap-15 max-h-[600px] p-5 overflow-auto">
                    <div className="flex gap-3 flex-col min-w-[200px] max-w-[250px] w-full font-semibold border border-l-6 px-4 py-4 border-gray-400 rounded-xl">
                        <span className="flex items-center justify-between">Average Score (%) <Icon icon="mdi:star" className="text-yellow-300" width={25} /></span>
                        <span className="text-2xl">20</span>
                    </div>
                    <div className="flex gap-3 flex-col min-w-[200px] max-w-[250px] w-full font-semibold border border-l-6 px-4 py-4 border-gray-400 rounded-xl">
                        <span className="flex items-center justify-between">Strongest <Icon icon="mdi:like" className="text-green-400" width={25} /></span>
                        <span className="text-2xl">Statistics</span>
                    </div>
                    <div className="flex gap-3 flex-col min-w-[200px] max-w-[250px] w-full font-semibold border border-l-6 px-4 py-4 border-gray-400 rounded-xl">
                        <span className="flex items-center justify-between">Area of growth <Icon icon="mdi:trending-up" className="text-accent" width={25} /></span>
                        <span className="text-2xl">Fraction</span>
                    </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-5 sm:gap-20">
                    <div>
                        <img src={performance} alt="" width={280} height={280} />
                    </div>
                    <div className="flex flex-col gap-3">
                        <span className="text-xl font-semibold">Topic by Average Score (%)</span>
                        <div className="w-full flex justify-start">
                            <img src={barChart} alt="Bar Chart" width={650} height={650} />
                        </div>
                    </div>
                </div>
                <div className="flex flex-col gap-5">
                    <div className="w-full overflow-x-auto max-w-full">
                        <table className="w-full min-w-[700px]">
                            <thead>
                                <tr className="border border-secondary bg-subtext text-center">
                                    <th className="border border-secondary px-10 py-3 text-center">Topic</th>
                                    <th className="border border-secondary px-20 py-3">Average (%)</th>
                                    <th className="border border-secondary px-10 py-3 text-center">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border border-subtext">
                                    <td className="border border-subtext font-semibold px-5 py-3"><span className="">Fraction</span></td>
                                    <td className="border border-subtext font-semibold px-5 py-3"><span className="">25 %</span></td>
                                    <td className="border border-subtext font-semibold py-3 text-center">
                                        <div className="inline-flex justify-center items-center">
                                            <span className="bg-accent px-5 py-1 text-secontext text-sm rounded-md">Review</span>
                                        </div>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}