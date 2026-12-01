import { useNavigate } from "react-router-dom"
import { Icon } from "@iconify/react"
import NavbarMain from "../../components/Navbar-main"
import hero3 from '../../assets/hero3.svg'

import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import { LoginSchema, type LoginPayload } from "../../schemas/auth.schema"
import { loginApi } from "../../api/auth.api"
import { useAuthStore } from "../../stores/auth.store"

export default function Login() {
    const navigate = useNavigate()
    const setAuth = useAuthStore((state) => state.setAuth);

    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<LoginPayload>({
        resolver: zodResolver(LoginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (values: LoginPayload) => {
        try {
            console.log("test", values)
            const res = await loginApi(values);
            setAuth({ token: res.token, user: res.user });
            navigate(`/${res?.user?.role.toLowerCase()}`)
        } catch {
            setError("root", {
                message: "Email or Password invalid.",
            });
        }
    };

    return (
        <>
            <div className="flex flex-col justify-center items-center">
                <NavbarMain />
                <div className="flex flex-row items-center md:gap-20 lg:gap-40 py-30 transition-all duration-300">
                    <img src={hero3} alt="login image" className="hidden md:block max-w-[310px] max-h-[330px]" />
                    <form onSubmit={handleSubmit(onSubmit)} noValidate className="flex flex-col min-w-[250px] gap-2">
                        <div className="flex flex-col gap-2">
                            <label htmlFor="Email" className="font-semibold text-lg">Email</label>
                            <input type="email" {...register("email")} className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0" />
                            {errors.email && <p>{errors.email.message}</p>}
                        </div>
                        <div className="flex flex-col gap-2 relative">
                            <label htmlFor="Password" className="font-semibold text-lg">Password</label>
                            <input type="password" {...register("password")} className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0" />
                            <Icon icon="mdi:eye" className="absolute bottom-3 right-3 text-gray-300" />
                            {errors.password && <p>{errors.password.message}</p>}
                        </div>

                        <p className=""><u>Forgot password?</u></p>
                        {errors.root && <p>{errors.root.message}</p>}
                        <button type="submit" disabled={isSubmitting} className="bg-accent text-secontext font-semibold py-2 mt-4 rounded-lg">{isSubmitting ? "Sign in..." : "Sign in"}</button>
                        <span className="w-full text-center py-4">or</span>
                        <button type="submit" className="flex justify-center items-center gap-4 border-2 py-2 px-4 rounded-lg text-primary font-semibold"><Icon icon="logos:google-icon" width={20} height={20} />Continue with Google</button>
                        <p className="mt-4">Don't have an account? <a href="/register" className="text-accent font-semibold">Sign up</a></p>
                    </form>
                </div>
            </div>
        </>
    )
}