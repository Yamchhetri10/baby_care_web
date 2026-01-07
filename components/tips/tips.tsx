import Image from "next/image";

const tips = [
  {
    title: 
    <div className="text-black ">
      "The Ultimate Baby Carrier Guide: Safety, Comfort & Style for Parents",
    </div>,
    image: "/images/tips.avif",
  },
  {
    title:
    <div className="text-black ">     
     "The Ultimate Baby Carrier Guide: Safety, Comfort & Style for Parents",
    </div>,
    image: "/images/tips.avif",
    
  },
  {
    title:
    <div className="text-black">
      "The Ultimate Baby Carrier Guide: Safety, Comfort & Style for Parents",
    </div>,
    image: "/images/tips.avif",
  },
];

export default function BabyCareTips() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="container mx-auto px-6">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center mb-10 text-black ">
          BABYCARE <span className="text-indigo-900 ">TIPS</span>
        </h2>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {tips.map((tip, index) => (
            <div key={index} className="rounded-xl overflow-hidden">
              <Image
                src={tip.image}
                alt="Babycare Tip"
                width={500}
                height={300}
                className="rounded-xl object-cover"
              />
              <h3 className="mt-4 font-semibold text-base">
                {tip.title}
              </h3>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
