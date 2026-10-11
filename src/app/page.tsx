import { Header } from "@/components/Header";

export default function Home() {
  return (
    <>
      <Header />
      <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-white-900 md:text-5xl lg:text-6xl">
          Sergio Zavala
        </h1>
        <p className="mb-6 text-lg font-normal text-white-600 lg:text-xl sm:px-16 xl:px-48">
          My name is Sergio Zavala and I am a software engineer transitioning
          into robotics engineering.
        </p>
      </div>
    </>
  );
}
