import WatchGrid from "./components/WatchGrid";
import TextSection from "./components/TextSection";
import Navigation from "./components/Navigation";

export default function Home() {
  return (
    <div className="m-4 grid h-full grid-cols-[2fr_1fr_0.1fr] grid-rows-[0.5fr_3fr_0.1fr] [&>*]:col-span-full">
      <header className="row-start-1 grid grid-rows-subgrid">
        <Navigation />
      </header>

      <main className="row-start-2 grid grid-cols-subgrid grid-rows-[3fr_0.5fr_1fr]">
        {/* <LinkButton styling="buy-butt" link="#0" text="Buy Now!!" /> */}
        <TextSection />
        <WatchGrid />
      </main>

      <footer className="row-start-3"></footer>
    </div>
  );
}
