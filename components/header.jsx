import { checkUser } from "@/lib/checkUser";
import { Button } from "./ui/button";

import {
  SignInButton,
  SignUpButton,
  UserButton,
} from "@clerk/nextjs";

import Link from "next/link";
import Image from "next/image";

import RoleRedirect from "./RoleRedirect";
import CreditButton from "./CreditButton";

import { CalendarDays, Users } from "lucide-react";

const Header = async () => {
  const user = await checkUser();

  return (
    <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-3 sm:px-10 py-3 border-b border-white/7 backdrop-blur-xl">

      {/* Redirect user based on role */}
      {user && (
        <RoleRedirect role={user.role} />
      )}

      {/* Logo */}
      <Link href="/">
        <Image
          src="/logo.png"
          alt="Prept Logo"
          width={100}
          height={100}
          className="h-11 w-auto"
        />
      </Link>

      <div className="flex items-center gap-3">

        {/* Not logged in */}
        {!user ? (
          <>
            <SignInButton mode="modal">
              <Button variant="ghost">
                Sign in
              </Button>
            </SignInButton>

            <SignUpButton mode="modal">
              <Button variant="gold">
                Get started →
              </Button>
            </SignUpButton>
          </>
        ) : (
          <>
            {/* Interviewer */}
            {user.role === "INTERVIEWER" && (
              <Button variant="ghost" asChild>
                <Link href="/dashboard">
                  Dashboard
                </Link>
              </Button>
            )}

            {/* Interviewee */}
            {user.role === "INTERVIEWEE" && (
              <>
                <Button variant="ghost" asChild>
                  <Link href="/explore">
                    <Users size={16} />
                    <span className="hidden md:inline">
                      Explore
                    </span>
                  </Link>
                </Button>

                <Button variant="default" asChild>
                  <Link href="/appointments">
                    <CalendarDays size={16} />

                    <span className="hidden md:inline">
                      My Appointments
                    </span>
                  </Link>
                </Button>
              </>
            )}

            {/* Credits */}
            <CreditButton
              role={
                user.role === "INTERVIEWER"
                  ? "INTERVIEWER"
                  : "INTERVIEWEE"
              }
              credits={
                user.role === "INTERVIEWER"
                  ? user.creditBalance ?? 0
                  : user.credits ?? 0
              }
            />

            {/* Profile */}
            <UserButton />
          </>
        )}

      </div>
    </nav>
  );
};

export default Header;