// import { motion } from "motion/react";

// const overviewItems = [
//   {
//     icon: "◈",
//     title: "Gold Supply Equivalent",
//     text: "Your entire financial contribution is backed by a proportional supply of pure physical gold, ensuring maximum capital security.",
//   },
//   {
//     icon: "◎",
//     title: "Marketing Responsibility",
//     text: "As a franchisee, you share the responsibility of driving local marketing efforts to capture regional demand and maximize sales volume.",
//   },
//   {
//     icon: "↗",
//     title: "Volume-Based Benefits",
//     text: "Unlock lucrative additional margins and exclusive performance incentives as your location hits predefined sales volume milestones.",
//   },
// ];

// const benefits = [
//   {
//     icon: "▣",
//     title: "LLP Support",
//     text: "Receive full operational, legal, and administrative backing from our established corporate LLP framework.",
//   },
//   {
//     icon: "📣",
//     title: "Marketing Assistance",
//     text: "Leverage our national brand campaigns and localized digital marketing strategies to continuously drive footfall.",
//   },
//   {
//     icon: "🏆",
//     title: "Performance Rewards",
//     text: "Gain access to exclusive annual bonuses and premium volume-based incentives as your franchise scales.",
//   },
//   {
//     icon: "◔",
//     title: "Structured Commission",
//     text: "Enjoy a fully transparent and highly competitive commission structure applied automatically to all sales.",
//   },
// ];

// const requirements = [
//   "Valid GST Registration",
//   "Active Current Account",
//   "Commercial Shop License",
//   "Accounting Software Access",
// ];

// const salesStructure = [
//   {
//     icon: "👥",
//     title: "2 Agents Required",
//     text: "Maintain a minimum dedicated staff to handle daily operations and ensure consistent customer service coverage.",
//   },
//   {
//     icon: "🧾",
//     title: "LLP Pays Salary",
//     text: "Sales agent salaries are covered entirely by the LLP and are dynamically scaled based on performance.",
//   },
//   {
//     icon: "⏰",
//     title: "9AM – 6PM Operations",
//     text: "Standard operational hours mandated across the network to maximize walk-in footfall and regional sales.",
//   },
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 26 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.6, ease: "easeOut" },
// };

// export default function Franchise() {
//   return (
//     <>
//       <section className="bg-[#f8f8f8] py-20 text-slate-900 sm:py-24">
//         <div className="container-main grid items-center gap-12 lg:grid-cols-2">
//           <motion.div {...fadeUp}>
//             <p className="inline-flex rounded-full bg-cyan-50 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.2em] text-cyan-600">
//               Exclusive Opportunity
//             </p>

//             <h1
//               className="mt-6 max-w-xl text-4xl font-black leading-tight md:text-6xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Own a Gold Commerce Franchise
//             </h1>

//             <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
//               Partner with an industry leader. Invest in a structured,
//               high-yield gold franchise supported by robust infrastructure and
//               transparent operations designed for high-value investors.
//             </p>

//             <div className="mt-8">
//               <a
//                 href="#investment-overview"
//                 className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-cyan-400"
//               >
//                 Review Details Below
//                 <span>↓</span>
//               </a>
//             </div>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             whileHover={{ y: -6 }}
//             className="overflow-hidden rounded-[1.5rem] shadow-xl"
//           >
//             <img
//               src="/src/assets/franchise/franchise-hero.jpg"
//               alt="Gold commerce franchise showroom"
//               className="h-full w-full object-cover"
//             />
//           </motion.div>
//         </div>
//       </section>

//       <section
//         id="investment-overview"
//         className="bg-[#eef3f4] py-16 text-slate-900 sm:py-20"
//       >
//         <div className="container-main grid gap-10 lg:grid-cols-[1fr_0.9fr]">
//           <motion.div {...fadeUp}>
//             <h2
//               className="text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Investment Overview
//             </h2>

//             <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base">
//               A strategic partnership designed for high-value investors. Your
//               contribution directly fuels business growth with tangible assets
//               and structured operational support.
//             </p>

//             <div className="mt-10 space-y-8">
//               {overviewItems.map((item, index) => (
//                 <motion.div
//                   key={item.title}
//                   initial={{ opacity: 0, x: -18 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.06 }}
//                   className="flex items-start gap-4"
//                 >
//                   <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-cyan-500 text-lg text-white shadow-lg">
//                     {item.icon}
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
//                     <p className="mt-2 text-sm leading-7 text-slate-500">{item.text}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             whileHover={{ y: -6 }}
//             className="flex items-center"
//           >
//             <div className="w-full rounded-[1.5rem] bg-white p-10 text-center shadow-lg">
//               <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
//                 Required Initial Capital
//               </p>
//               <div className="mt-4 text-5xl font-black text-cyan-500 md:text-6xl">
//                 ₹65 Lakhs
//               </div>
//               <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-slate-500">
//                 A straightforward, one-time contribution providing you full
//                 access to our franchise network, branding rights, and physical
//                 inventory backing.
//               </p>
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-white py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
//             <h2
//               className="text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Franchise Benefits
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
//               We provide comprehensive organizational support and highly
//               rewarding structures to ensure your franchise operates at peak
//               profitability from day one.
//             </p>
//           </motion.div>

//           <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
//             {benefits.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 22 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -8 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.05 }}
//                 className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm transition hover:shadow-xl"
//               >
//                 <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-50 text-2xl text-cyan-600">
//                   {item.icon}
//                 </div>
//                 <h3 className="mt-6 text-xl font-bold text-slate-800">{item.title}</h3>
//                 <p className="mt-4 text-sm leading-7 text-slate-500">{item.text}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#eef3f4] py-16 text-slate-900 sm:py-20">
//         <div className="container-main grid gap-8 lg:grid-cols-2">
//           <motion.div
//             {...fadeUp}
//             className="rounded-[1.5rem] bg-white p-8 shadow-sm"
//           >
//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
//                 📋
//               </div>
//               <h2 className="text-2xl font-black text-slate-800">
//                 Franchisee Requirements
//               </h2>
//             </div>

//             <div className="mt-8 space-y-4">
//               {requirements.map((item, index) => (
//                 <motion.div
//                   key={item}
//                   initial={{ opacity: 0, y: 16 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.4, delay: index * 0.05 }}
//                   className="flex items-center gap-3 rounded-xl border border-slate-200 px-4 py-4"
//                 >
//                   <span className="text-cyan-500">◉</span>
//                   <span className="text-sm font-medium text-slate-700">{item}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             className="rounded-[1.5rem] bg-white p-8 shadow-sm"
//           >
//             <div className="flex items-center gap-3">
//               <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-50 text-cyan-600">
//                 ⌘
//               </div>
//               <h2 className="text-2xl font-black text-slate-800">
//                 Sales Force Structure
//               </h2>
//             </div>

//             <div className="mt-8 space-y-8">
//               {salesStructure.map((item, index) => (
//                 <motion.div
//                   key={item.title}
//                   initial={{ opacity: 0, x: 18 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.06 }}
//                   className="flex items-start gap-4"
//                 >
//                   <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-cyan-50 text-cyan-600">
//                     {item.icon}
//                   </div>
//                   <div>
//                     <h3 className="text-lg font-bold text-slate-800">{item.title}</h3>
//                     <p className="mt-2 text-sm leading-7 text-slate-500">{item.text}</p>
//                   </div>
//                 </motion.div>
//               ))}
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#f8f8f8] py-16 text-white sm:py-20">
//         <div className="container-main">
//           <motion.div
//             {...fadeUp}
//             className="relative overflow-hidden rounded-[1.7rem] bg-cyan-500 px-6 py-14 text-center shadow-xl sm:px-10"
//           >
//             <div className="absolute right-6 top-0 hidden h-40 w-40 rounded-[2rem] bg-white/10 lg:block" />
//             <div className="absolute right-12 top-8 hidden h-24 w-24 rounded-xl bg-white/8 lg:block" />

//             <h2
//               className="text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Ready to Proceed?
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/90 sm:text-base">
//               Take the next step in securing your exclusive franchise location.
//               Download our comprehensive legal agreement to review all
//               structured terms and benefits.
//             </p>

//             <div className="mt-8">
//               <a
//                 href="/legal"
//                 className="inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:scale-[1.02]"
//               >
//                 ⭳ Download Agreement
//               </a>
//             </div>
//           </motion.div>
//         </div>
//       </section>
//     </>
//   );
// }


import { motion } from "motion/react";
import {
  Sparkles,
  Gem,
  Megaphone,
  TrendingUp,
  Building2,
  BadgeCheck,
  Trophy,
  Percent,
  FileCheck,
  Landmark,
  Users,
  ReceiptText,
  Clock3,
  ArrowDown,
  ArrowRight,
} from "lucide-react";

const overviewItems = [
  {
    icon: Gem,
    title: "Gold Supply Equivalent",
    text: "Your entire financial contribution is backed by a proportional supply of pure physical gold, ensuring maximum capital security.",
  },
  {
    icon: Megaphone,
    title: "Marketing Responsibility",
    text: "As a franchisee, you share the responsibility of driving local marketing efforts to capture regional demand and maximize sales volume.",
  },
  {
    icon: TrendingUp,
    title: "Volume-Based Benefits",
    text: "Unlock lucrative additional margins and exclusive performance incentives as your location hits predefined sales volume milestones.",
  },
];

const benefits = [
  {
    icon: Building2,
    title: "LLP Support",
    text: "Receive full operational, legal, and administrative backing from our established corporate LLP framework.",
  },
  {
    icon: Megaphone,
    title: "Marketing Assistance",
    text: "Leverage our national brand campaigns and localized digital marketing strategies to continuously drive footfall.",
  },
  {
    icon: Trophy,
    title: "Performance Rewards",
    text: "Gain access to exclusive annual bonuses and premium volume-based incentives as your franchise scales.",
  },
  {
    icon: Percent,
    title: "Structured Commission",
    text: "Enjoy a fully transparent and highly competitive commission structure applied automatically to all sales.",
  },
];

const requirements = [
  "Valid GST Registration",
  "Active Current Account",
  "Commercial Shop License",
  "Accounting Software Access",
];

const salesStructure = [
  {
    icon: Users,
    title: "2 Agents Required",
    text: "Maintain a minimum dedicated staff to handle daily operations and ensure consistent customer service coverage.",
  },
  {
    icon: ReceiptText,
    title: "LLP Pays Salary",
    text: "Sales agent salaries are covered entirely by the LLP and are dynamically scaled based on performance.",
  },
  {
    icon: Clock3,
    title: "9AM – 6PM Operations",
    text: "Standard operational hours mandated across the network to maximize walk-in footfall and regional sales.",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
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

export default function Franchise() {
  return (
    <>
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.16),transparent_24%),radial-gradient(circle_at_left,rgba(42,58,82,0.26),transparent_25%),linear-gradient(180deg,#0F1C2E_0%,#132238_45%,#0F1C2E_100%)]" />
        <div className="absolute left-[-80px] top-10 h-64 w-64 rounded-full bg-[#E6C768]/10 blur-3xl" />
        <div className="absolute right-[-100px] top-0 h-80 w-80 rounded-full bg-[#CFAE4A]/10 blur-3xl" />

        <div className="container-main relative grid items-center gap-12 lg:grid-cols-2">
          <motion.div {...fadeLeft}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6C768] backdrop-blur-xl">
              <Sparkles size={14} />
              Exclusive Opportunity
            </div>

            <h1
              className="mt-6 max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Own a Gold
              <br />
              Commerce Franchise
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:text-base md:text-lg">
              Partner with a structured gold commerce network supported by
              transparent operations, premium branding, and a compliant business
              ecosystem designed for long-term growth.
            </p>

            <div className="mt-8">
              <a
                href="#investment-overview"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#CFAE4A] px-6 py-3.5 text-sm font-semibold text-[#0F1C2E] shadow-[0_12px_35px_rgba(207,174,74,0.28)] transition hover:scale-[1.02]"
              >
                Review Details Below
                <ArrowDown size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            {...fadeRight}
            whileHover={{ y: -6 }}
            className="relative hidden lg:block"
          >
            <div className="rounded-[2rem] border border-white/10 bg-white/10 p-6 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.24)]">
              <div className="grid gap-5">
                <div className="rounded-[1.6rem] border border-white/10 bg-[#2A3A52]/70 p-6">
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#E6C768]">
                    Franchise Model
                  </p>
                  <h3 className="mt-3 text-2xl font-black text-white">
                    Structured. Transparent. Scalable.
                  </h3>
                </div>

                <div className="grid grid-cols-2 gap-5">
                  <div className="rounded-[1.6rem] border border-white/10 bg-white/10 p-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#CFAE4A] text-[#0F1C2E] shadow-lg">
                      <Landmark size={24} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white/85">
                      Legal Business Support
                    </p>
                  </div>

                  <div className="rounded-[1.6rem] border border-[#E6C768]/20 bg-[#2A3A52]/70 p-6 text-center">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                      <TrendingUp size={24} />
                    </div>
                    <p className="mt-4 text-sm font-semibold text-white/85">
                      Growth-Oriented Returns
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section
        id="investment-overview"
        className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative grid gap-10 lg:grid-cols-[1fr_0.9fr]">
          <motion.div {...fadeLeft}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Investment Overview
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Franchise Investment Overview
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              A strategic partnership designed for serious investors. Your
              contribution supports business growth through tangible structure,
              gold-linked backing, and operational support.
            </p>

            <div className="mt-10 space-y-6">
              {overviewItems.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: -18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className={`flex items-start gap-4 rounded-[1.5rem] border p-5 backdrop-blur-xl shadow-[0_16px_50px_rgba(15,28,46,0.07)] ${
                      index % 2 === 0
                        ? "border-white/60 bg-white/65"
                        : "border-[#E6C768]/20 bg-[#fff7df]/60"
                    }`}
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                      <Icon size={22} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0F1C2E]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            {...fadeRight}
            whileHover={{ y: -6 }}
            className="flex items-center"
          >
            <div className="w-full rounded-[2rem] border border-white/60 bg-white/65 p-8 text-center backdrop-blur-xl shadow-[0_24px_70px_rgba(15,28,46,0.08)] sm:p-10">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
                Required Initial Capital
              </p>
              <div className="mt-4 text-5xl font-black text-[#CFAE4A] sm:text-6xl">
                ₹65 Lakhs
              </div>
              <p className="mx-auto mt-6 max-w-md text-sm leading-7 text-slate-500">
                A one-time contribution providing access to the franchise
                network, branding rights, and inventory-linked business
                participation.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Franchise Benefits
            </p>
            <h2
              className="mt-3 text-3xl font-black sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Premium Support for Sustainable Growth
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              We provide support systems, structured incentives, and a premium
              operating framework to help your franchise perform with confidence.
            </p>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {benefits.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className={`rounded-[1.8rem] border p-8 text-center backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.14)] ${
                    index % 2 === 0
                      ? "border-white/10 bg-white/10"
                      : "border-[#E6C768]/20 bg-[#2A3A52]/70"
                  }`}
                >
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E6C768]/10 text-[#E6C768] shadow-lg">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-6 text-xl font-bold text-white">
                    {item.title}
                  </h3>
                  <p className="mt-4 text-sm leading-7 text-white/70">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main grid gap-8 lg:grid-cols-2">
          <motion.div
            {...fadeLeft}
            className="rounded-[2rem] border border-white/60 bg-white/65 p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,28,46,0.08)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                <FileCheck size={22} />
              </div>
              <h2 className="text-2xl font-black text-[#0F1C2E] sm:text-3xl">
                Franchisee Requirements
              </h2>
            </div>

            <div className="mt-8 space-y-4">
              {requirements.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className={`flex items-center gap-3 rounded-[1.2rem] border px-4 py-4 ${
                    index % 2 === 0
                      ? "border-slate-200 bg-[#f8fafc]"
                      : "border-[#E6C768]/20 bg-[#fffaf0]"
                  }`}
                >
                  <span className="text-[#CFAE4A]">
                    <BadgeCheck size={18} />
                  </span>
                  <span className="text-sm font-medium text-slate-700">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeRight}
            className="rounded-[2rem] border border-white/60 bg-white/65 p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,28,46,0.08)]"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                <Users size={22} />
              </div>
              <h2 className="text-2xl font-black text-[#0F1C2E] sm:text-3xl">
                Sales Force Structure
              </h2>
            </div>

            <div className="mt-8 space-y-6">
              {salesStructure.map((item, index) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.06 }}
                    className={`flex items-start gap-4 rounded-[1.3rem] border p-4 ${
                      index % 2 === 0
                        ? "border-slate-200 bg-[#f8fafc]"
                        : "border-[#E6C768]/20 bg-[#fffaf0]"
                    }`}
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                      <Icon size={18} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-[#0F1C2E]">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-slate-500">
                        {item.text}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      <section className="bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="container-main">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#CFAE4A] px-6 py-14 text-center text-[#0F1C2E] shadow-[0_24px_70px_rgba(0,0,0,0.16)] sm:px-10"
          >
            <div className="absolute right-6 top-0 hidden h-40 w-40 rounded-[2rem] bg-white/10 lg:block" />
            <div className="absolute right-12 top-8 hidden h-24 w-24 rounded-xl bg-white/8 lg:block" />

            <h2
              className="text-3xl font-black md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Ready to Proceed?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#0F1C2E]/85 sm:text-base">
              Take the next step toward securing your exclusive franchise
              location. Review the legal agreement and understand the structured
              business terms clearly.
            </p>

            <div className="mt-8">
              <a
                href="/legal"
                className="inline-flex items-center gap-2 rounded-2xl bg-[#0F1C2E] px-6 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.02]"
              >
                Download Agreement
                <ArrowRight size={16} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
