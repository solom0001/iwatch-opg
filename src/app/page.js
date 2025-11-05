import WatchGrid from "./components/WatchGrid";
import TextSection from "./components/TextSection";
import Navigation from "./components/Navigation";
/*this is the vanilla css branch */
export default function Home() {
  return (
    <div className="back">
      <header>
        <Navigation />
      </header>

      <main>
        {/* <LinkButton styling="buy-butt" link="#0" text="Buy Now!!" /> */}
        <TextSection />
        <WatchGrid />
      </main>
    </div>
  );
}
