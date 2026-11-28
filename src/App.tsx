import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import QuickStart from "./components/QuickStart";
import Capabilities from "./components/Capabilities";
import Models from "./components/Models";
import Context from "./components/Context";
import Embed from "./components/Embed";
import Permissions from "./components/Permissions";
import CheatSheet from "./components/CheatSheet";
import Footer from "./components/Footer";
import { useReveal } from "./lib/motion";

export default function App() {
  useReveal();
  return (
    <div className="min-h-screen bg-bg text-ink">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <QuickStart />
        <Capabilities />
        <Models />
        <Context />
        <Embed />
        <Permissions />
        <CheatSheet />
      </main>
      <Footer />
    </div>
  );
}
