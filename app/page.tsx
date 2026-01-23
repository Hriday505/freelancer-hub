// import SignInToggler from "@/app/loginToggler/page";
// import RegisterPage from "./register/page";
import { getServerSession } from "next-auth";
import { redirect } from "next/navigation";
import { AuthOptions } from "@/lib/auth";

export default async function Home() {
  const session = await getServerSession(AuthOptions);

  if (session?.user) {
    redirect("/tasks");
  } else {
    redirect("/login");
  }
}
