import { Icon } from "@iconify/react"

export default function AccountDetailNotificationsStudent (){
    return (
        <>
            <div className="flex flex-col font-semibold w-full max-w-[600px] min-w-[250px] gap-5">
                <span className="flex items-center justify-between w-full"><p className="text-wrap w-full">A new quiz</p> <Icon icon="mdi:toggle-switch" className="text-gray-400" width={30} height={30}/></span>
                <span className="flex items-center justify-between w-full"><p className="text-wrap w-full">A quiz expires</p> <Icon icon="mdi:toggle-switch" className="text-gray-400" width={30} height={30}/></span>
                <span className="flex items-center justify-between w-full"><p className="text-wrap w-full">Your graded quiz is ready</p> <Icon icon="mdi:toggle-switch" className="text-gray-400" width={30} height={30}/></span>
            </div>
        </>
    )
}   