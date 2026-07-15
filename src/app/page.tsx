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
import Achievements from "@/components/alnasr/Achievements";
import Testimonials from "@/components/alnasr/Testimonials";
import Team from "@/components/alnasr/Team";
import ClassSchedule from "@/components/alnasr/ClassSchedule";
import CourseFees from "@/components/alnasr/CourseFees";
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
        <Achievements />
        <Testimonials />
        <Team />
        <ClassSchedule />
        <CourseFees />
        <Admissions />
      </main>
      <Footer />
    </SmoothScroll>
  );
}
