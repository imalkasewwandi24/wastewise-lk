import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import HowItWorks from "../components/HowItWorks";
import LiveMap from "../components/LiveMap";
import NewsTips from "../components/NewsTips";


function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <HowItWorks />
      <LiveMap />
      <NewsTips />
    </div>
  );
}

export default Home;
