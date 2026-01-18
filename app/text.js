import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-[#f6f8f5] text-gray-800">

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
        
        {/* Left */}
        <div>
          <p className="text-green-600 font-semibold mb-2">
            Honest & Tasty Super
          </p>

          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Best Catering Website
          </h1>

          <p className="text-gray-600 mb-6">
            We provide quality catering services for weddings,
            corporate events and family programs with fresh food.
          </p>

          <div className="flex gap-4">
            <button className="bg-green-600 text-white px-6 py-3 rounded-full hover:bg-green-700 transition">
              Get Started
            </button>
            <button className="border border-green-600 text-green-600 px-6 py-3 rounded-full hover:bg-green-50 transition">
              Contact Us
            </button>
          </div>
        </div>

        {/* Right Image */}
        <div>
          <Image
            src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe"
            alt="Food"
            width={600}
            height={400}
            className="rounded-3xl shadow-lg w-full h-auto"
          />
        </div>

      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-6">

          {features.map((item, i) => (
            <div
              key={i}
              className="bg-white p-6 rounded-xl text-center shadow-sm hover:shadow-md transition"
            >
              <div className="text-3xl mb-3">{item.icon}</div>
              <h3 className="font-semibold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-600">{item.desc}</p>
            </div>
          ))}

        </div>
      </section>

      {/* Food / Feedback */}
      <section className="max-w-7xl mx-auto px-6 py-14">
        <h2 className="text-3xl font-bold text-center mb-10">
          Tasty Feedback
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {foods.map((food, i) => (
            <div
              key={i}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition"
            >
              <Image
                src={food.image}
                alt={food.title}
                width={400}
                height={250}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold mb-2">{food.title}</h4>
                <p className="text-sm text-gray-600">{food.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-6 text-gray-500 text-sm">
        © {new Date().getFullYear()} Catering Website. All rights reserved.
      </footer>

    </main>
  );
}

const features = [
  { icon: "🍽️", title: "Quality Food", desc: "Fresh & healthy ingredients" },
  { icon: "🚚", title: "Fast Delivery", desc: "On-time catering service" },
  { icon: "👨‍🍳", title: "Expert Chefs", desc: "Professional cooking team" },
  { icon: "⭐", title: "Top Rated", desc: "Trusted by customers" },
];

const foods = [
  {
    title: "Chicken Special",
    desc: "Delicious and spicy chicken item",
    image:
      "https://images.unsplash.com/photo-1604908177522-040a1fefb24f",
  },
  {
    title: "Veg Delight",
    desc: "Healthy vegetable dishes",
    image:
      "https://images.unsplash.com/photo-1550547660-d9450f859349",
  },
  {
    title: "Rice Combo",
    desc: "Perfect for events & parties",
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c",
  },
];
