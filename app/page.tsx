"use client";

import { motion } from "framer-motion";
import { Button } from "./components/ui/button";
import Image from "next/image";

export default function Home() {
  const products = [
    { name: "Carbon Fiber Spoiler", img: "https://images.unsplash.com/photo-1503736334956-4c8f8e92946d" },
    { name: "Performance Exhaust", img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fimages.squarespace-cdn.com%2Fcontent%2Fv1%2F638f4054c9d1ee3dfe84f98e%2F9e07b15b-6a58-4935-b885-7a27f6abe69b%2FToyota-GR-Supra-GPF-Back-Boxed-CobraSport-Exhaust-2.jpg%3Fformat%3D2500w&f=1&nofb=1&ipt=b9561146c28afb449517cfd7dec10af2175df1416da286e85ffc21042db9e384" },
    { name: "Racing Alloy Wheels", img: "https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.alloywheelsdirect.net%2Fimages%2Fmega-menu-wheel-makes-all.jpg&f=1&nofb=1&ipt=11a6727062950bb54bdf7240007a4ac8a40dddd8c33b2835d6d9bd97c9de62c2" },
  ];

  return (
    <main className="relative w-full h-screen overflow-hidden bg-black text-white">
    
      {/* Neon Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black/95" />

      {/* Main Background Image */}
      <Image
        src="https://external-content.duckduckgo.com/iu/?u=https%3A%2F%2Fstatic.vecteezy.com%2Fsystem%2Fresources%2Fpreviews%2F029%2F563%2F051%2Fnon_2x%2Fa-machine-tool-and-other-machines-sitting-on-a-black-background-free-photo.jpg&f=1&nofb=1&ipt=23a7c1be600619162c3c7257e057c12d9133660e526f0e671f9be19fa642c472"
        alt="Car Modification"
        fill
        priority
        className="object-cover opacity-20"
      />

      {/* Navbar */}
      <nav className="absolute top-5 w-full px-12 flex justify-between items-center z-20">
        <motion.h2
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          className="text-3xl font-bold tracking-wider uppercase"
        >
          Top<span className="text-red-600">Secret</span>
        </motion.h2>
        <ul className="flex gap-10 text-sm font-semibold opacity-80">
          {["Parts", "About", "Garage", "Support"].map((item) => (
            <li key={item} className="cursor-pointer hover:text-red-500 transition-all">
              {item}
            </li>
          ))}
        </ul>
      </nav>

      {/* Central Hero Content */}
      <div className="absolute inset-0 flex flex-col justify-center items-center z-10 text-center px-4 select-none">
        <motion.h1 className="text-7xl font-extrabold tracking-tighter uppercase drop-shadow-md"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}
        >
          Performance <span className="text-red-600">Reimagined</span>
        </motion.h1>

        <motion.p className="text-lg text-gray-300 max-w-xl mt-4"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
        >
          Engineered for those who crave maximum adrenaline and extreme performance.
        </motion.p>

        {/* Highlights */}
        <div className="flex gap-10 mt-8 opacity-90">
          {[
            "Race-Spec Engineering",
            "Premium Imported Parts",
            "Tested on Track",
          ].map((feat, i) => (
            <motion.div key={feat}
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + i * 0.1 }}
              className="backdrop-blur-md bg-white/5 border border-white/10 px-5 py-3 rounded-xl text-sm"
            >
              {feat}
            </motion.div>
          ))}
        </div>

        {/* Product Cards */}
        <div className="flex gap-6 mt-10">
          {products.map((item, index) => (
            <motion.div key={index}
              whileHover={{ scale: 1.07 }}
              className="w-48 rounded-xl overflow-hidden border border-white/10 bg-white/10 backdrop-blur-lg shadow-lg"
            >
              <Image src={item.img} alt={item.name} width={300} height={200} className="w-full h-32 object-cover" />
              <div className="p-3">
                <p className="text-sm font-medium">{item.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div className="mt-8">
          <Button className="bg-red-600 hover:bg-red-700 px-10 py-4 text-lg rounded-full shadow-lg shadow-red-700/40">
            Shop Now
          </Button>
        </motion.div>
      </div>

      {/* Bottom floating logos strip */}
      <div className="absolute bottom-4 left-0 w-full flex justify-center gap-10 opacity-40 text-xs tracking-wide z-20">
        {["Nissan", "Toyota", "BMW", "Subaru", "Mazda", "Audi"].map((brand) => (
          <span key={brand} className="hover:opacity-100 transition">{brand}</span>
        ))}
      </div>
    </main>
  );
}
