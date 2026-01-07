import Header from "@/components/Headers/Header";
import Navbar from "@/components/Navbar/Navbar";
import Hero from "@/components/Hero/Hero";
import Category from "@/components/Category/Category";
import Products from "@/components/Products/Products";
import Testimonial from "@/components/Products/testionomial";
import DownloadApp from "@/components/Download/Download";
import FeaturesBar from "@/components/Feature/Feature";
import Tips from "@/components/tips/tips";
import Footer from "@/components/Footer/footer";




import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <Header />
      <Navbar />
      <Hero />
      <Category />
      <Products/>
      <Testimonial/>
      <DownloadApp/>
      <FeaturesBar/>
      <Tips/>
      <Footer/>
      
      
      


      

    </>
      
      
  );
}
