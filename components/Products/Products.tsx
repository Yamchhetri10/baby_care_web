
import image from "next/image";

const id=[1,2,3,4,5,6,7,8];
 const products = [
  {
    id: id[0],
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",//fetch(`http://192,168.100.118:8000/api/products/${id[0]}`).then(res=>res.json()).then(data=>data.image),
   },
  {
    id: 2,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },
  {
    id: 3,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },
  {
    id: 4,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },

   {
    id:5,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },
  {
    id: 6,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },
  {
    id: 7,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },
  {
    id: 8,
    name: "Farex Instant Formula Milk",
    step: "Step - 1",
    oldPrice: 1600,
    price: 1200,
    image: "/images/products1.jpg",
  },
];

export default function Products() {
  return (
    <section className="py-12 px-4 bg-white">
      <h2 className="text-2xl font-bold text-center mb-8 text-gray-800">
        LATEST IN STORE
      </h2>

      <div className=" grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ">
        {products.map((product) => (
          <div
            key={product.id}
            className=" border p-4 rounded md:hover:shadow-lg transition-shadow duration-300 "
          >
            <img
              src={product.image}
              alt={product.name}
              className="w-full  object-cover rounded-md bg-gray-50"
            />
            <h3 className="mt-4 text-sm font-medium bg-gray-200 p-1 rounded text-black ">
              {product.name}
            </h3>

            <p className="text-sm text-gray-500 bg-gray-100 p-1 rounded ">
              {product.step}
            </p>

            <p className=" mt-2 text-black">
              Price:{" "}
              <span className="line-through text-gray-400 ">
                Rs {product.oldPrice}
              </span>{" "}
              <span className="text-blue-600 font-semibold">
                Rs {product.price}
              </span>
            </p>

            <button className=" mt-3 bg-blue-600 text-white text-sm px-4 py-2 rounded hover:bg-blue-700 transition-colors duration-300 ">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}