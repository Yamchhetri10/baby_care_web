import Image from "next/image";

export default function DownloadApp() {
  return (
    <section className="w-full bg-white py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
          
          {/* Left Content */}
          <div className="mx-40 w-full">
            <h2 className="text-4xl md:text-5xl font-bold text-indigo-600 mb-6">
              Download our App
            </h2>

            <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-xl font-sans flex justify-center-safe">
              Parenting made easier. Download our app for safe baby products,
              timely vaccination reminders, healthcare access, and trusted
              guidance — all in one place.
            </p>

            {/* App Store Buttons */}
            <div className="flex items-center gap-4">
              <Image
                src="/images/logo-google-playstore.svg"
                alt="Google Play"
                width={160}
                height={50}
                className="cursor-pointer"
              />
              <Image
                src="/images/download.jpg"
                alt="App Store"
                width={160}
                height={50}
                className="cursor-pointer"
              />
            </div>
          </div>

          {/* Right Image */}
          <div className="relative flex justify-center ">
            <div className="relative w-[280px] md:w-[360px] lg:w-[420px] mr-30">
              <Image
                src="/images/mobile.jpg"
                alt="App Preview"
                width={500}
                height={700}
                className="object-contain "
                priority
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
