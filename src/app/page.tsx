import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import BannerSection from "@/components/BannerSection";
import MenuSection from "@/components/MenuSection";
import DeliverySection from "@/components/DeliverySection";
import MapSection from "@/components/MapSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col justify-between w-full">
      <Header />
      <HeroSection />
      <BannerSection />
      <MenuSection />
      <DeliverySection />
      <MapSection />
      <Footer />
    </main>
  );
}
