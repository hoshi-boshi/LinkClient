import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { BulkProducts } from "./components/BulkProducts";
import { BulkPackages } from "./components/BulkPackages";
import { QualitySection } from "./components/QualitySection";
import { PickupInfo } from "./components/PickupInfo";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <BulkProducts />
      <BulkPackages />
      <QualitySection />
      <PickupInfo />
      <Footer />
    </div>
  );
}