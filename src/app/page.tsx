import Header from "@/components/Header";
import Footer from "@/components/Footer";
import BackgroundLayer from "@/components/solutions/BackgroundLayer";
import HeroSection from "@/components/solutions/HeroSection";
import PrismaticModules from "@/components/solutions/PrismaticModules";
import SystemArchitecture from "@/components/solutions/SystemArchitecture";

export default function Home() {
  return (
    <main className="min-h-screen relative overflow-x-hidden">
      <BackgroundLayer />
      <Header />
      <HeroSection />
      <PrismaticModules />
      <SystemArchitecture />
      <Footer />
    </main>
  );
}
