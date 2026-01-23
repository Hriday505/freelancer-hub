"use client";
import { useMemo, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Google from "@/public/images/google.png";
import Linkedin from "@/public/images/linkedin.png";
import { motion } from "framer-motion";
export default function LoginPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>("");
  const router = useRouter();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl") || "/tasks";

  const canSubmit = useMemo(() => {
    if (!email.trim()) return false;
    if (password.length < 8) return false;
    return true;
  }, [email, password]);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (!canSubmit) {
      setError("Enter valid email and password (min 8 chars).");
      return;
    }

    setLoading(true);

    const res = await signIn("credentials", {
      email: email.trim().toLowerCase(),
      password,
      redirect: false,
      callbackUrl,
    });

    setLoading(false);

    if (res?.ok) router.push(callbackUrl);
    else setError("Invalid email or password");
  }

  return (
    <div className="w-full [background-image:linear-gradient(rgba(20,0,0,.155),rgba(50,0,0,.25)),url('/images/wallpaper2.jpg')] bg-cover bg-center bg-no-repeat h-screen relative">
      {/* {error ? (
        <div className="absolute top-6 left-1/2 -translate-x-1/2 z-50 bg-red-600/80 text-white px-4 py-2 rounded-xl">
          {error}
        </div>
      ) : null} */}

      {/* Card */}
      <div className="w-full max-w-md h-[68vh] rounded-2xl absolute right-0 mr-42 mt-28">
        {/* Make opacity not affect children: use bg-black/60 instead of opacity-60 */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2, ease: "easeOut" }}
          className="w-full h-full rounded-2xl bg-black/60"
        >
          <h1
            style={{ fontSize: 24, fontWeight: 600, marginBottom: 14 }}
            className="text-white text-center p-3 text-lg mt-2"
          >
            Get Set Go
          </h1>

          {/* Toggle Bar */}
          <div className="flex bg-white/80 w-46 h-9  rounded-2xl mx-auto gap-8 cursor-pointer">
            {/* Register (inactive link) */}
            <Link
              href="/register"
              className={`h-9 text-md rounded-2xl  w-27 pl-6 pt-1 text-black/80`}
            >
              Register
            </Link>

            {/* Login (active) */}
            <Link
              href="/"
              className={`pr-0 h-9 text-md text-center rounded-2xl w-27  pt-1 text-black/80 bg-yellow-200  transition-all ease-in`}
            >
              Login
            </Link>
          </div>
          <h5 className="text-center">
            {error ? <p className="text-red-600">{error}</p> : null}
          </h5>
          <form
            onSubmit={handleLogin}
            className="mx-auto flex flex-col p-10 -mt-2"
          >
            <input
              type="email"
              placeholder="Email"
              className="w-full h-10 border border-white bg-transparent p-2 text-white rounded-3xl outline-none placeholder:text-white/70"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            <br />

            <input
              type="password"
              className="w-full h-10 border border-white bg-transparent p-2 text-white rounded-3xl outline-none placeholder:text-white/70"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <br />

            <button
              type="submit"
              disabled={loading || !canSubmit}
              className="w-full h-10 bg-red-500 rounded-3xl text-white disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "Logging in..." : "Login"}
            </button>

            <p className="text-white text-center p-2 mt-4">
              Dont have an account?{" "}
              <Link href="/register" className="text-amber-300 font-semibold">
                Register
              </Link>
            </p>

            <p className="text-white text-center p-2 mt-4">Or Continue With</p>

            <div className="flex gap-4 mx-auto p-2">
              <Image src={Google} className="w-8 h-8" alt="google" />
              <Image src={Linkedin} className="w-9 h-9" alt="linkedin" />
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
