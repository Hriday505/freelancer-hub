"use client";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Google from "@/public/images/google.png";
import Linkedin from "@/public/images/linkedin.png";
import React, { useMemo, useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { motion } from "framer-motion";

export default function RegisterPage() {
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const router = useRouter();
  const [error, setError] = useState<string>("");

  //small client side chek for fast feedback//

  const canSubmit = useMemo(() => {
    if (!name.trim()) return false;
    if (!email.trim()) return false;
    if (password.length < 8) return false;
    return true;
  }, [email, password, name]);

  async function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    //reset previous error
    setError("");
    const PASSWORD_REGEX =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{8,}$/;
    if (!canSubmit) {
      if (name === "") setError("name is required.");
      if (email === "") setError("email is required.");
      if (password.length < 8) setError("password of at least 8 characters.");
      if (password && !PASSWORD_REGEX.test(password)) {
        setError("Password must alphanumeric ");
      }
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim() || undefined, // optional: send undefined if empty
          email: email.trim().toLowerCase(),
          password,
        }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        const message = data.success ? "Register failed" : data.message;
        setError(message || "Registration failed");
        console.log("Registration error:", data, message);
        return;
      }

      // 3) Auto-login after signup
      const login = await signIn("credentials", {
        email: email.trim().toLowerCase(),
        password,
        redirect: false,
      });

      // signIn returns { ok, error, status, url }
      if (login?.ok) {
        router.push("/tasks");
        // router.refresh();
        return;
      }

      setError(
        login?.error ||
          "Account created, but login failed. Please login manually."
      );
      router.push("/login");
    } catch (err) {
      console.log(err);
      setError("Server error. Please try again.");
      console.log("error");
    } finally {
      setLoading(false);
    }

    console.log("ok");
  }

  return (
    <div className="w-full  [background-image:linear-gradient(rgba(20,0,0,.155),rgba(50,0,0,.25)),url('/images/wallpaper2.jpg')] bg-cover bg-center bg-no-repeat h-screen">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
        className="w-full max-w-md h-[70vh]   rounded-2xl bg-black/60  absolute right-0 mr-42  mt-28"
      >
        <h1
          style={{ fontSize: 24, fontWeight: 600, marginBottom: 14 }}
          className="text-white text-center p-3 text-lg mt-2"
        >
          Get Set Go
        </h1>
        <div className="flex bg-white/80 w-46 h-9 rounded-2xl mx-auto gap-12 cursor-pointer">
          {/* Register (inactive link) */}
          <Link
            href="/register"
            className="h-9 text-md bg-amber-200 rounded-2xl w-27 pl-2 pt-1 text-black/80"
          >
            Register
          </Link>

          {/* Login (active) */}
          <Link
            href="/login"
            className=" h-9 text-md rounded-2xl w-27 pr-0 pt-1"
          >
            Login
          </Link>
        </div>
        <h5 className="text-center">
          {error ? <p className="text-red-600">{error}</p> : null}
        </h5>

        <form
          onSubmit={handleRegister}
          className="mx-auto flex flex-col p-10 -mt-2 "
        >
          <input
            type="text"
            placeholder="Enter Name"
            className="w-full h-10 border-1 border-solid border-white p-2 text-white rounded-3xl"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <br />
          <input
            type="email"
            placeholder="Email"
            className="w-full h-10 border-1 border-solid border-white p-2 text-white rounded-3xl"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <br />
          <input
            type="password"
            className="w-full h-10 border-1 border-solid border-white p-2 text-white rounded-3xl"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <br />

          <button
            disabled={loading || !canSubmit}
            type="submit"
            className="w-full h-10  bg-red-500 rounded-3xl text-white disabled:cursor-not-allowed"
          >
            {loading ? "Creating" : "Create Account"}
          </button>

          <p className="text-white text-center p-2 mt-4">Or Continue With</p>

          <div className="flex  gap-4 mx-auto p-2 mt-0 ">
            <Image src={Google} className="w-8 h-8" alt="google"></Image>
            <Image src={Linkedin} className="w-9 h-9" alt="linkedin"></Image>
          </div>
          {/* <Link href="/login">login</Link> */}
        </form>
      </motion.div>
    </div>
  );
}
