import { auth } from "@/auth";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const session = await auth();
  if (!session) redirect("/");

  return <p>ログイン済みのユーザーだけが見えるページです</p>;
}
