"use client";

import SmoothScroll from "@/components/alnasr/SmoothScroll";
import CustomCursor from "@/components/alnasr/CustomCursor";
import Preloader from "@/components/alnasr/Preloader";
import VideoModal from "@/components/alnasr/VideoModal";
import Navbar from "@/components/alnasr/Navbar";
import Hero from "@/components/alnasr/Hero";
import TrustTicker from "@/components/alnasr/TrustTicker";
import About from "@/components/alnasr/About";
import Programs from "@/components/alnasr/Programs";
import CareerSpotlight from "@/components/alnasr/CareerSpotlight";
import ClassroomGallery from "@/components/alnasr/ClassroomGallery";
import Stats from "@/components/alnasr/Stats";
import Testimonials from "@/components/alnasr/Testimonials";
import Team from "@/components/alnasr/Team";
import Admissions from "@/components/alnasr/Admissions";
import Footer from "@/components/alnasr/Footer";

export default function Home() {
  return (
    <SmoothScroll>
      <CustomCursor />
      <Preloader />
      <VideoModal />
      <Navbar />
      <main className="bg-paper text-ink">
        <Hero />
        <TrustTicker />
        <About />
        <Programs />
        <CareerSpotlight />
        <ClassroomGallery />
        <Stats />
        <Testimonials />
        <Team />
        <Admissions />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
