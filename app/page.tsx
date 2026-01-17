"use client";

import Link from "next/link";
import { Camera, Zap } from "lucide-react"; // Added 'Zap' icon for Flashpoint
import { motion, Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants: Variants = {
  hidden: { y: 20, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white font-sans overflow-x-hidden">
      {/* Navbar */}
      <motion.nav
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8 }}
        className="p-6 flex justify-between items-center max-w-6xl mx-auto border-b border-gray-900 sticky top-0 bg-black/90 backdrop-blur-md z-50"
      >
        <div className="text-2xl font-bold tracking-tighter uppercase flex items-center gap-2">
          <Zap className="text-orange-500 fill-orange-500" />
          Flashpoint<span className="text-orange-500">Studios</span>
        </div>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Link
            href="https://wa.me/919999999999"
            className="bg-white text-black px-6 py-2 rounded-full font-bold text-sm hover:bg-orange-500 hover:text-white transition-all shadow-[0_0_20px_rgba(249,115,22,0.4)]"
          >
            Book Now
          </Link>
        </motion.div>
      </motion.nav>

      {/* Hero Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="text-center py-32 px-4 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-gray-900 via-black to-black"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-8xl font-extrabold mb-6 tracking-tight leading-none"
        >
          Focus on{" "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">
            Perfection.
          </span>{" "}
          <br />
          Capture the{" "}
          <span className="text-white drop-shadow-[0_0_25px_rgba(249,115,22,0.5)]">
            Flash.
          </span>
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="text-gray-400 max-w-lg mx-auto mb-12 text-xl leading-relaxed"
        >
          The premier photography studio in Karwar. Wedding, Fashion, and
          Cinematic Videography.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="flex gap-5 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.05, backgroundColor: "#ea580c" }}
            whileTap={{ scale: 0.95 }}
            className="bg-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-orange-600/30 transition-all"
          >
            View Our Work
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05, borderColor: "#fff" }}
            whileTap={{ scale: 0.95 }}
            className="border-2 border-gray-800 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-900 transition-all"
          >
            Contact Studio
          </motion.button>
        </motion.div>
      </motion.section>

      {/* 3D Portfolio Grid */}
      <section className="max-w-6xl mx-auto px-4 py-20">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold flex items-center gap-2">
            <Camera className="text-orange-500" /> Recent Projects
          </h2>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          style={{ perspective: "2000px" }}
        >
          {[
            { id: "1519741497674-611481863552", title: "Wedding Stories" },
            { id: "1492633423870-43d1cd2775eb", title: "Fashion Shoots" },
            { id: "1532712938310-341d957b4473", title: "Studio Portraits" },
            { id: "1516035069371-29a1b244cc32", title: "Cinematography" },
            { id: "1515934751635-c81c6bc9a2d8", title: "Groom Series" },
            { id: "1469334031218-e382a71b716b", title: "Outdoor" },
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: i * 0.1 }}
              className="relative group cursor-pointer rounded-2xl"
              whileHover={{
                rotateX: 5,
                rotateY: 5,
                scale: 1.02,
                z: 50,
                transition: { duration: 0.4, ease: "easeOut" },
              }}
              style={{ transformStyle: "preserve-3d" }}
            >
              <div className="aspect-[3/4] rounded-2xl overflow-hidden relative shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)] group-hover:shadow-[0_30px_60px_-15px_rgba(249,115,22,0.3)] transition-shadow duration-500 bg-gray-900">
                <img
                  src={`https://images.unsplash.com/photo-${item.id}?w=600&q=80`}
                  alt={item.title}
                  className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-orange-900/80 via-transparent to-transparent opacity-60 group-hover:opacity-90 transition-opacity duration-300 flex items-end p-6">
                  <div>
                    <h3 className="text-xl font-bold text-white mb-1 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      {item.title}
                    </h3>
                    <span className="text-orange-400 font-bold tracking-widest text-sm uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                      View Album →
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <motion.section
        initial={{ opacity: 0, y: 100 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="bg-[#0f0f0f] py-24 mt-10 border-t border-gray-900 relative overflow-hidden"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-600/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-12 text-white">
            Why Karwar Chooses{" "}
            <span className="text-orange-500">Flashpoint</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-8 text-left">
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm relative shadow-xl hover:border-orange-500/30 transition-colors"
            >
              <p className="text-gray-300 mb-8 relative z-10 text-lg italic">
                "The lighting and quality of Flashpoint is on another level.
                They made our wedding look like a movie."
              </p>
              <div className="font-bold text-white flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-lg shadow-lg">
                  S
                </div>
                <div>
                  Sneha P.{" "}
                  <span className="block text-sm text-gray-500 font-normal">
                    Wedding Client
                  </span>
                </div>
              </div>
            </motion.div>
            <motion.div
              whileHover={{ y: -10 }}
              className="bg-white/5 p-8 rounded-3xl border border-white/10 backdrop-blur-sm relative shadow-xl hover:border-orange-500/30 transition-colors"
            >
              <p className="text-gray-300 mb-8 relative z-10 text-lg italic">
                "Professional, fast, and incredibly creative. The best studio in
                Karwar hands down."
              </p>
              <div className="font-bold text-white flex items-center gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-red-600 rounded-full flex items-center justify-center text-lg shadow-lg">
                  R
                </div>
                <div>
                  Rahul K.{" "}
                  <span className="block text-sm text-gray-500 font-normal">
                    Fashion Shoot
                  </span>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-16 flex flex-col items-center gap-3">
            <button className="text-orange-500 border-2 border-orange-500/50 px-8 py-3 rounded-full text-sm font-bold hover:bg-orange-500/20 transition-all">
              Write a Review
            </button>
            <p className="text-gray-500 text-xs tracking-widest uppercase">
              Powered by Laxpra Reviews
            </p>
          </div>
        </div>
      </motion.section>

      <footer className="border-t border-gray-900/50 py-12 text-center text-gray-500 text-sm bg-black">
        <p>© 2026 Flashpoint Studios. Karwar, Karnataka.</p>
        <p className="mt-3 opacity-60">
          High-Performance Site by{" "}
          <span className="text-orange-500">Laxpra Labs</span>
        </p>
      </footer>
    </div>
  );
}
