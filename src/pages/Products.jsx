// import { motion } from "motion/react";

// import ornament1 from "../assets/products/1.png";
// import ornament2 from "../assets/products/2.png";
// import ornament3 from "../assets/products/3.png";
// import ornament4 from "../assets/products/4.png";

// import coin1 from "../assets/products/coin1.png";
// import coin2 from "../assets/products/coin2.png";
// import coin3 from "../assets/products/coin3.png";

// const ornaments = [
//   {
//     title: "Classic Gold Chain",
//     price: "$249.00",
//     meta: "9K Solid Gold • 18 inches",
//     image: ornament1,
//   },
//   {
//     title: "Essential Hoop Earrings",
//     price: "$185.00",
//     meta: "9K Solid Gold • 25mm",
//     image: ornament2,
//   },
//   {
//     title: "Delicate Link Bracelet",
//     price: "$210.00",
//     meta: "9K Solid Gold • Adjustable",
//     image: ornament3,
//   },
//   {
//     title: "Twisted Band Ring",
//     price: "$145.00",
//     meta: "9K Solid Gold • Various Sizes",
//     image: ornament4,
//   },
// ];

// const coins = [
//   {
//     title: "5g Gold Coin",
//     price: "$415.00",
//     meta: "22K • 91.6% Purity",
//     image: coin1,
//   },
//   {
//     title: "10g Gold Coin",
//     price: "$825.00",
//     meta: "22K • 91.6% Purity",
//     image: coin2,
//   },
//   {
//     title: "50g Gold Coin",
//     price: "$4,100.00",
//     meta: "22K • 91.6% Purity",
//     image: coin3,
//   },
// ];

// const trustItems = [
//   {
//     icon: "🛡",
//     title: "BIS Hallmark Guarantee",
//     text: "Every piece of jewelry and coin we sell comes with a government-certified BIS Hallmark, ensuring 100% authenticity and absolute purity of your gold.",
//   },
//   {
//     icon: "▣",
//     title: "Making Charges Transparency",
//     text: "No hidden fees or surprise costs. We clearly break down the live gold rate, product weight, and exact making charges for every single item.",
//   },
//   {
//     icon: "◈",
//     title: "Insured & Secure Delivery",
//     text: "Your investment is safe with us. All orders are shipped via specialized secure couriers with full 100% transit insurance until it reaches your hands safely.",
//   },
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 28 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.6, ease: "easeOut" },
// };

// export default function Product() {
//   return (
//     <>
//       <section className="bg-[#f8f8f8] py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
//             <h2
//               className="text-4xl font-black md:text-6xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               9 Carat Gold Ornaments
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
//               Discover our elegant collection of 9 carat gold jewelry, perfect
//               for daily wear. Durable, stylish, and crafted with absolute
//               precision.
//             </p>
//           </motion.div>

//           <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
//             {ornaments.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -10, scale: 1.015 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.06 }}
//                 className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-xl"
//               >
//                 <div className="overflow-hidden">
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     className="h-[270px] w-full object-cover transition duration-500 group-hover:scale-105"
//                   />
//                 </div>

//                 <div className="p-5">
//                   <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
//                   <p className="mt-3 text-3xl font-black text-cyan-500">{item.price}</p>
//                   <p className="mt-4 text-sm text-slate-400">{item.meta}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.15 }}
//             className="mt-10 text-center"
//           >
//             <button className="rounded-xl border border-slate-300 bg-white px-7 py-3 text-sm font-semibold text-slate-700 transition hover:-translate-y-0.5 hover:border-cyan-500 hover:text-cyan-600">
//               View All Ornaments
//             </button>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#eef6f8] py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
//             <h2
//               className="text-4xl font-black md:text-6xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               22 Carat Gold Coins
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
//               Pure investment-grade 22 carat gold coins. The perfect way to
//               start or build your gold portfolio with guaranteed purity and
//               immediate liquidity.
//             </p>
//           </motion.div>

//           <div className="mt-14 grid gap-6 md:grid-cols-3">
//             {coins.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -8, scale: 1.02 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.06 }}
//                 className="flex items-center gap-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-xl"
//               >
//                 <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#fafafa] ring-1 ring-slate-200">
//                   <img
//                     src={item.image}
//                     alt={item.title}
//                     className="h-20 w-20 object-contain transition duration-500 hover:scale-105"
//                   />
//                 </div>

//                 <div>
//                   <h3 className="text-xl font-bold text-slate-800">{item.title}</h3>
//                   <p className="mt-1 text-3xl font-black text-cyan-500">{item.price}</p>
//                   <p className="mt-2 text-sm text-slate-400">{item.meta}</p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-white py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
//             <h2
//               className="text-4xl font-black md:text-6xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Shop with Complete Confidence
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">
//               We guarantee the purity of our gold and ensure complete
//               transparency in our pricing so you can invest with peace of mind.
//             </p>
//           </motion.div>

//           <div className="mt-14 grid gap-6 md:grid-cols-3">
//             {trustItems.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -8 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.06 }}
//                 className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:shadow-xl"
//               >
//                 <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-xl bg-cyan-500 text-2xl text-white shadow-lg shadow-cyan-500/20">
//                   {item.icon}
//                 </div>
//                 <h3 className="mt-6 text-2xl font-bold text-slate-800">
//                   {item.title}
//                 </h3>
//                 <p className="mt-4 text-sm leading-7 text-slate-500">{item.text}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-cyan-500 py-16 text-white sm:py-20">
//         <div className="container-main text-center">
//           <motion.h2
//             {...fadeUp}
//             className="mx-auto max-w-4xl text-4xl font-black md:text-6xl"
//             style={{ fontFamily: "Playfair Display, serif" }}
//           >
//             Ready to start your gold journey?
//           </motion.h2>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.08 }}
//             className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/90 sm:text-base"
//           >
//             Join thousands of satisfied customers who trust AuraGold for their
//             premium jewelry and secure investment needs.
//           </motion.p>
//         </div>
//       </section>
//     </>
//   );
// }


import { motion } from "motion/react";
import {
  ShieldCheck,
  BadgeCheck,
  Truck,
  ArrowRight,
  Sparkles,
  Coins,
  Gem,
  CheckCircle2,
} from "lucide-react";

import ornament1 from "../assets/products/1.png";
import ornament2 from "../assets/products/2.png";
import ornament3 from "../assets/products/3.png";
import ornament4 from "../assets/products/4.png";

import coin1 from "../assets/products/coin1.png";
import coin2 from "../assets/products/coin2.png";
import coin3 from "../assets/products/coin3.png";

const ornaments = [
  {
    title: "Classic Gold Chain",
    price: "$249.00",
    meta: "9K Solid Gold • 18 inches",
    image: ornament1,
  },
  {
    title: "Essential Hoop Earrings",
    price: "$185.00",
    meta: "9K Solid Gold • 25mm",
    image: ornament2,
  },
  {
    title: "Delicate Link Bracelet",
    price: "$210.00",
    meta: "9K Solid Gold • Adjustable",
    image: ornament3,
  },
  {
    title: "Twisted Band Ring",
    price: "$145.00",
    meta: "9K Solid Gold • Various Sizes",
    image: ornament4,
  },
];

const coins = [
  {
    title: "5g Gold Coin",
    price: "$415.00",
    meta: "22K • 91.6% Purity",
    image: coin1,
  },
  {
    title: "10g Gold Coin",
    price: "$825.00",
    meta: "22K • 91.6% Purity",
    image: coin2,
  },
  {
    title: "50g Gold Coin",
    price: "$4,100.00",
    meta: "22K • 91.6% Purity",
    image: coin3,
  },
];

const trustItems = [
  {
    icon: ShieldCheck,
    title: "BIS Hallmark Guarantee",
    text: "Every piece of jewelry and coin we sell comes with a government-certified BIS Hallmark, ensuring authenticity and trusted purity standards.",
  },
  {
    icon: BadgeCheck,
    title: "Making Charges Transparency",
    text: "No hidden fees or surprise costs. We clearly present gold rate, product weight, and making charges for every item.",
  },
  {
    icon: Truck,
    title: "Insured & Secure Delivery",
    text: "All orders are shipped through secure delivery partners with protected handling and transit assurance until safe delivery.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const fadeLeft = {
  initial: { opacity: 0, x: -28 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

const fadeRight = {
  initial: { opacity: 0, x: 28 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

export default function Product() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-18 text-white sm:py-22 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.16),transparent_24%),radial-gradient(circle_at_left,rgba(42,58,82,0.26),transparent_25%),linear-gradient(180deg,#0F1C2E_0%,#132238_45%,#0F1C2E_100%)]" />
        <div className="absolute left-[-80px] top-10 h-64 w-64 rounded-full bg-[#E6C768]/10 blur-3xl" />
        <div className="absolute right-[-100px] top-0 h-80 w-80 rounded-full bg-[#CFAE4A]/10 blur-3xl" />

        <div className="container-main relative text-center">
          <motion.div
            {...fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6C768] backdrop-blur-xl"
          >
            <Sparkles size={14} />
            Premium Gold Collection
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Gold Products Crafted
            <br />
            with Purity and Trust.
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8 md:text-lg"
          >
            Explore premium 9 carat gold ornaments and 22 carat gold coins,
            designed for elegance, quality, and transparent value.
          </motion.p>
        </div>
      </section>

      {/* ORNAMENTS */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Ornament Collection
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              9 Carat Gold Ornaments
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              Discover our elegant collection of 9 carat gold jewelry, perfect
              for daily wear. Durable, stylish, and crafted with refined
              precision.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {ornaments.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`group overflow-hidden rounded-[1.8rem] border backdrop-blur-xl shadow-[0_18px_55px_rgba(15,28,46,0.08)] ${
                  index % 2 === 0
                    ? "border-white/60 bg-white/65"
                    : "border-[#E6C768]/20 bg-[#fff7df]/60"
                }`}
              >
                <div className="relative overflow-hidden p-3">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/30 to-transparent opacity-70" />
                  <img
                    src={item.image}
                    alt={item.title}
                    className="relative h-[250px] w-full rounded-[1.4rem] object-cover transition duration-500 group-hover:scale-105 sm:h-[270px]"
                  />
                </div>

                <div className="p-5 pt-2">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-lg font-bold text-[#0F1C2E] sm:text-xl">
                      {item.title}
                    </h3>
                    <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                      <Gem size={18} />
                    </div>
                  </div>

                  <p className="mt-4 text-2xl font-black text-[#CFAE4A] sm:text-3xl">
                    {item.price}
                  </p>
                  <p className="mt-3 text-sm text-slate-500">{item.meta}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="mt-10 text-center"
          >
            <button className="inline-flex items-center gap-2 rounded-2xl border border-[#E6C768]/30 bg-white/60 px-7 py-3.5 text-sm font-semibold text-[#0F1C2E] backdrop-blur-xl transition hover:-translate-y-0.5 hover:bg-[#fff7df]">
              View All Ornaments
              <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

      {/* COINS */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.12),transparent_24%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Coin Collection
            </p>
            <h2
              className="mt-3 text-3xl font-black sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              22 Carat Gold Coins
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Pure investment-grade 22 carat gold coins designed for confidence,
              value retention, and long-term gold ownership.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {coins.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`rounded-[1.8rem] border p-5 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.14)] ${
                  index % 2 === 0
                    ? "border-white/10 bg-white/10"
                    : "border-[#E6C768]/20 bg-[#2A3A52]/70"
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/10 bg-white/10">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-20 w-20 object-contain transition duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-[#E6C768]">
                      <Coins size={16} />
                      <span className="text-xs font-semibold uppercase tracking-[0.18em]">
                        Gold Coin
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-bold text-white sm:text-2xl">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-2xl font-black text-[#E6C768] sm:text-3xl">
                      {item.price}
                    </p>
                    <p className="mt-2 text-sm text-white/60">{item.meta}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST */}
      <section className="bg-[#FFFFFF] py-16 text-slate-900 sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Confidence & Assurance
            </p>
            <h2
              className="text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl lg:text-6xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Shop with Complete Confidence
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              We guarantee purity, transparency, and secure product handling so
              you can choose gold with peace of mind.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {trustItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`rounded-[1.8rem] border p-7 text-center backdrop-blur-xl shadow-[0_16px_50px_rgba(15,28,46,0.07)] ${
                    index % 2 === 0
                      ? "border-white/60 bg-white/65"
                      : "border-[#E6C768]/20 bg-[#fff7df]/60"
                  }`}
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                    <Icon size={28} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-[#0F1C2E] sm:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#CFAE4A] py-16 text-[#0F1C2E] sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_45%)]" />
        <div className="container-main relative text-center">
          <motion.h2
            {...fadeUp}
            className="mx-auto max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl lg:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Ready to Start Your Gold Journey?
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-[#0F1C2E]/85 sm:text-base sm:leading-8"
          >
            Choose premium gold products backed by trust, transparent pricing,
            and secure fulfillment.
          </motion.p>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href="/scheme"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F1C2E] px-7 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              Explore Our Loyalty Scheme
              <ArrowRight size={16} />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-2xl border border-[#0F1C2E]/20 bg-white/30 px-7 py-3.5 text-sm font-semibold text-[#0F1C2E] backdrop-blur-xl transition hover:bg-white/40"
            >
              Contact Us
            </a>
          </motion.div>
        </div>
      </section>
    </>
  );
}