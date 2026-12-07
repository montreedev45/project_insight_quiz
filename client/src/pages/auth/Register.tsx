import { useNavigate } from "react-router-dom";
import { useAuthStore } from "../../stores/auth.store";
import { Icon } from "@iconify/react";
import NavbarMain from "../../components/Navbar-main";
import hero4 from "../../assets/hero4.svg";
import { useForm } from "react-hook-form";
import { RegisterSchema, type RegisterPayload } from "../../schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import { registerApi } from "../../api/auth.api";
import { getInstitutionApi } from "../../api/institution.api";
import { useEffect } from "react";
import { useInstitutionStore } from "../../stores/institution.store";

export default function Register() {
  const navigate = useNavigate();
  const setAuth = useAuthStore((state) => state.setAuth);
  const institutions = useInstitutionStore((state) => state.institutions);
  const setInstitutions = useInstitutionStore((state) => state.setInstitutions)

  useEffect(() => {
    let isMounted = true;
    const fetchInstitutions = async () => {
      try {
        const list = await getInstitutionApi();
        if (isMounted) {
          setInstitutions(list);
        }
      } catch (error) {
        if (!isMounted) {
          setInstitutions([])
        }
      }
    }

    fetchInstitutions()

    return () => {
      isMounted = false;
    }
  }, [setInstitutions])

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<RegisterPayload>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: "",
      role: "STUDENT",
      password: "",
      confirmPassword: "",
      firstName: "",
      lastName: "",
      institution_id: "c8d736f8-55b8-4363-8011-29af3f7e7561",
    },
  });

  const onSubmit = async (values: RegisterPayload) => {
    try {
      const { confirmPassword: _confirmPassword, ...payload } = values;
      const res = await registerApi(payload);
      setAuth({ token: res.token, user: res.user });
      navigate(`/${res?.user?.role.toLowerCase()}`);
    } catch {
      setError("root", {
        message: "Registration failed. Please check your inputs.",
      });
    }
  };

  return (
    <>
      <div className="flex flex-col justify-center items-center">
        <NavbarMain />
        <div className="flex items-center md:gap-20 lg:gap-40 py-20 transition-all duration-300">
          <img
            src={hero4}
            alt="register image"
            className="hidden lg:block max-w-[310px] max-h-[330px]"
          />
          <form
            onSubmit={handleSubmit(onSubmit)}
            noValidate
            className="flex flex-col min-w-[300px] transition-all px-5 sm:px-0 gap-5"
          >
            {errors.root && (
              <p className="text-red-500 text-sm">{errors.root.message}</p>
            )}

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="email" className="font-semibold text-lg">
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  {...register("email")}
                  className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0"
                />
                {errors.email && (
                  <p className="text-red-500 text-sm">{errors.email.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="role" className="font-semibold text-lg">
                  Role
                </label>
                <span className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0 font-semibold">
                  <select
                    id="role"
                    {...register("role")}
                    className="w-full outline-0 bg-transparent"
                  >
                    <option value="TEACHER">TEACHER</option>
                    <option value="STUDENT">STUDENT</option>
                  </select>
                </span>
                {errors.role && (
                  <p className="text-red-500 text-sm">{errors.role.message}</p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex flex-col gap-2 relative">
                <label htmlFor="password" className="font-semibold text-lg">
                  Password
                </label>
                <input
                  id="password"
                  type="password"
                  {...register("password")}
                  className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0"
                />
                <Icon
                  icon="mdi:eye"
                  className="absolute bottom-3 right-3 text-gray-400"
                />
                {errors.password && (
                  <p className="text-red-500 text-sm">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2 relative">
                <label
                  htmlFor="confirmPassword"
                  className="font-semibold text-lg"
                >
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  type="password"
                  {...register("confirmPassword")}
                  className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0"
                />
                <Icon
                  icon="mdi:eye"
                  className="absolute bottom-3 right-3 text-gray-400"
                />
                {errors.confirmPassword && (
                  <p className="text-red-500 text-sm">
                    {errors.confirmPassword.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex flex-col gap-2">
                <label htmlFor="firstName" className="font-semibold text-lg">
                  First Name
                </label>
                <input
                  id="firstName"
                  type="text"
                  {...register("firstName")}
                  className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0"
                />
                {errors.firstName && (
                  <p className="text-red-500 text-sm">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="lastName" className="font-semibold text-lg">
                  Last Name
                </label>
                <input
                  id="lastName"
                  type="text"
                  {...register("lastName")}
                  className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0"
                />
                {errors.lastName && (
                  <p className="text-red-500 text-sm">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-5">
              <div className="flex flex-col gap-2 w-full">
                <label htmlFor="institution_id" className="font-semibold text-lg">
                  Institution
                </label>
                <span className="border-2 border-gray-300 rounded-md px-3 py-1.5 outline-0 font-semibold">
                  <select
                    id="institution_id"
                    {...register("institution_id")}
                    className="w-full outline-0 bgExpected corresponding JSX closing tag for 'option'.ts(17002)-transparent"
                  >

                    {institutions.map((item) => (
                      <option key={item.id} value={item.id} >
                        {item.name}
                      </option>
                    ))
                    }
                  </select>
                </span>
                {errors.institution_id && (
                  <p className="text-red-500 text-sm">
                    {errors.institution_id.message}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="bg-accent text-secontext font-semibold py-2 mt-4 rounded-lg"
            >
              {isSubmitting ? "Sign up..." : "Sign up"}
            </button>
            <span className="w-full text-center py-4">or</span>
            <button
              type="button"
              className="flex justify-center items-center gap-4 border-2 py-2 px-4 rounded-lg text-primary font-semibold"
            >
              <Icon icon="logos:google-icon" width={20} height={20} />
              Continue with Google
            </button>
            <p className="mt-4 text-center">
              You have an account?{" "}
              <a href="/login" className="text-accent font-semibold">
                Sign in
              </a>
            </p>
          </form>
        </div >
      </div >
    </>
  );
}