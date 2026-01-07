import Image from 'next/image';




export default function Hero() {
  return (
    <section className="w-full">
      <div className="relative w-full h-[300px] sm:h-[250px] md:h-[300px] lg:h-[350px] xl:h-[400px] 2xl:h-[450px]">
        <Image
          src="/images/Banner.jpg"
          alt="Baby Care Hero Banner"
          fill
          priority
          className="object-center object-scroll"

          

          
        />
      </div>
    </section>
  );
};






















































// import LatestProducts from "@/components/LatestProducts";

// export default function Home() {
//   return (
//     <>
//       {/* Hero Section already here */}

//       <LatestProducts />
//     </>
//   );
// }

