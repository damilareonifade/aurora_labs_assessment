import Chat from "@/components/Chat";
import Header from "@/components/Header";

export default function Page() {
  return (
    <>
      <Header current="chat" />
      <Chat />
    </>
  );
}
