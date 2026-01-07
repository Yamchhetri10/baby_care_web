import Image from 'next/image';



export default function Category() {
  const categories = [
    { name: 'Health & Safty', image: '/images/safty.jpeg' },
    { name: 'Baby Gears & Travel', image: '/images/gear.webp' },
    { name: 'Toys & Learning', image: '/images/toys.jpg' },
    { name: 'Bedding & Sleeping', image: '/images/bedding.jpg' },
    { name: 'Clothing Accessarie', image: '/images/clothes.jpg' },
    { name: 'Skincare & Hygiene', image: '/images/skin.webp' },
    { name: 'Diapers & Changing ', image: '/images/diper.jpg' },
    { name: 'Feeding & Nutrition', image: '/images/nutrition.jpeg' },
  ];

 return (
    <section className="py-10 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
            <h2 className="text-2xl font-bold text-gray-800 mb-8 text-center font-serif"><span className= " text-blue-600">Shop</span> By Category</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-8 lg:grid-cols-8 gap-4 ">
                {categories.map((category) => (
                    <div key={category.name} className="  flex flex-col items-center hover:shadow-lg transition-shadow">
                        <div className="w-20 h-20 mb-4 bg-gray-200 rounded-full flex items-center justify-center relative">
                          <Image
                            src={category.image}
                            alt={category.name}
                            fill
                            className="object-cover rounded-full border-2 border-blue-600"

                          />
                        </div>

                        <h3 className="text-gray-700 font-medium ">{category.name}</h3>


                    </div>
                ))}
            </div>
        </div>
    </section>
      
  );
}
