import Header from "@/components/Header";
import Footer from "@/components/Footer";
import VisionConsole from "@/components/cv/VisionConsole";

export default function VisionPage() {
  return (
    <main className="min-h-screen relative overflow-x-hidden bg-background-base">
      <Header />
      <VisionConsole />
      <div className="relative z-10">
        <Footer />
      </div>
    </main>
  );
}
