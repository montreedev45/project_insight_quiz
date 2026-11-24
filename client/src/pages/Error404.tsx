import { Icon } from "@iconify/react";
import { Link, useLocation } from "react-router-dom";
import NavbarMain from "../components/Navbar-main";
import Page404 from "../assets/404.svg";

type Role = "teacher" | "student" | null;

function getRoleHomePath(role: Role): string {
  switch (role) {
    case "teacher":
      return "/teacher/dashboard";
    case "student":
      return "/student/quiz-library";
    default:
      return "/";
  }
}

export default function Error404() {
  const location = useLocation();

  const role: Role = "student";

  const hiddenPrefix = ["/teacher", "/student"];
  const currentPath = location.pathname.toLowerCase();

  const isHidden = hiddenPrefix.some((prefix) =>
    currentPath.startsWith(prefix.toLowerCase())
  );

  const homeTarget = isHidden ? getRoleHomePath(role) : "/";

  return (
    <div className="flex flex-col min-h-screen">
      {!isHidden && <NavbarMain />}

      <div
        className={`flex-1 flex flex-col gap-6 sm:gap-8 justify-center items-center px-4 sm:px-8 ${
          isHidden ? "py-10" : "py-16 sm:py-28"
        }`}
      >
        <img
          src={Page404}
          alt="404 not found page"
          className="w-full max-w-[260px] sm:max-w-[310px] max-h-[330px] object-contain"
        />

        <p className="font-semibold text-lg sm:text-xl text-center">
          Page Not Found
        </p>

        <Link
          to={homeTarget}
          className="inline-flex items-center justify-center gap-1 font-semibold bg-accent text-secondary py-2 px-4 rounded-lg hover:opacity-90 transition-opacity"
        >
          <Icon icon="mdi:chevron-left" width={24} height={24} />
          <span>Back to Home</span>
        </Link>
      </div>
    </div>
  );
}