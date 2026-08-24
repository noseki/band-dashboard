import { auth, signIn, signOut } from "@/auth";

export default async function Home() {
  const session = await auth();

  if (!session) {
    return (
      <form
        action={async () => {
          "use server";
          await signIn("google");
        }}
      >
        <button type="submit">Googleでログイン</button>
      </form>
    );
  }

  return (
    <div>
      <p>ようこそ、{session.user?.name}さん</p>
      <form
        action={async () => {
          "use server";
          await signOut();
        }}
      >
        <button type="submit">ログアウト</button>
      </form>
    </div>
  );
}
