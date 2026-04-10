// import { motion } from "motion/react";
// import aboutOfficeImg from "../assets/about/about-office.jpg";
// import chairmanImg from "../assets/about/chairman.jpg";

// const missionItems = [
//   {
//     title: "Direct Selling Engagement",
//     text: "A compliance-focused gold commerce platform built on ethical customer and promotor participation.",
//     icon: "◌",
//   },
//   {
//     title: "Customer Product Based Selling",
//     text: "Our model is rooted in product purchase activity and genuine customer engagement.",
//     icon: "◎",
//   },
//   {
//     title: "Transparency & Compliance",
//     text: "Every process is designed to follow applicable statutory and consumer protection standards.",
//     icon: "□",
//   },
//   {
//     title: "Hallmarked Gold Products",
//     text: "All gold products offered through our ecosystem are aligned with quality-first delivery values.",
//     icon: "✦",
//   },
// ];

// const whatWeDo = [
//   {
//     title: "Gold Trading & Membership",
//     text: "We operate a gold commerce engagement system where customers can build participation through transparent purchase structures.",
//     icon: "◔",
//   },
//   {
//     title: "Gold Purchase Schemes",
//     text: "Customers purchase gold-linked plans with clearly defined value, structure, and fulfillment pathways.",
//     icon: "▭",
//   },
//   {
//     title: "Allied Gold Services",
//     text: "Storage, delivery, resale, advisory, and associated customer support practices.",
//     icon: "⌁",
//   },
//   {
//     title: "Buyback & Fulfillment",
//     text: "We also support buyback and product redemption through defined delivery systems.",
//     icon: "◍",
//   },
// ];

// const purityLeft = [
//   "22 Carat Gold",
//   "BIS Hallmarked wherever applicable",
//   "Valuation clarity",
//   "Quality-assured supply chain",
//   "Gold-backed customer confidence",
// ];

// const purityRight = [
//   "Making charge details",
//   "Weight charges",
//   "Applicable GST",
//   "Product terms",
//   "No hidden charges",
// ];

// const complianceCards = [
//   "Consumer Protection (Direct Selling) Rules, 2021",
//   "Kerala State Direct Selling Guidelines, 2024",
//   "Limited Liability Partnership Act, 2008",
//   "GST Regulations",
//   "The Banning of Unregulated Deposit Schemes Act, 2019",
//   "Ethical Gold Buying & Customer Protection Framework",
// ];

// const ethicsList = [
//   "No guaranteed income claims",
//   "No entry or membership fees",
//   "No misrepresentation of product value",
//   "Clear written agreements with customers and promotors",
//   "Transparent grievance redressal",
// ];

// const governanceSteps = [
//   {
//     title: "Customer Involvement",
//     text: "Structured onboarding",
//   },
//   {
//     title: "Primary Review",
//     text: "Policy-led oversight",
//   },
//   {
//     title: "Final Resolution",
//     text: "Escalation handling",
//   },
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 26 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.6, ease: "easeOut" },
// };

// export default function About() {
//   return (
//     <>
//       <section className="relative overflow-hidden bg-[#061532] py-20 text-white sm:py-24">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(34,211,238,0.10),transparent_22%)]" />
//         <div className="container-main relative text-center">
//           <motion.p
//             {...fadeUp}
//             className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400"
//           >
//             Compliance. Gold. Integrity. Trust.
//           </motion.p>

//           <motion.h1
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.06 }}
//             className="mt-4 text-4xl font-black md:text-6xl"
//             style={{ fontFamily: "Playfair Display, serif" }}
//           >
//             About OMIGA VIP
//           </motion.h1>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.12 }}
//             className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base"
//           >
//             A Limited Liability Partnership committed to ethical gold commerce,
//             customer transparency, and regulatory compliance.
//           </motion.p>
//         </div>
//       </section>

//       <section className="bg-[#eef1f2] py-16 text-slate-900 sm:py-20">
//         <div className="container-main grid items-center gap-10 lg:grid-cols-2">
//           <motion.div {...fadeUp}>
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               Who We Are
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-4xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Who We Are
//             </h2>

//             <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
//               OMIGA VIP LLP is a registered limited liability partnership
//               operating within the scope of lawful gold-linked customer
//               engagement and product distribution frameworks.
//             </p>

//             <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
//               Our commitment is to maintain transparency, statutory compliance,
//               and customer-first engagement. We operate ethically, with no
//               deceptive promises, while giving customers and promotors a genuine
//               pathway to participate in a structured gold commerce ecosystem.
//             </p>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             whileHover={{ y: -6 }}
//             className="overflow-hidden rounded-[1.5rem] border border-slate-200 bg-white shadow-xl"
//           >
//             <img
//               src={aboutOfficeImg}
//               alt="OMIGA VIP office"
//               className="h-[260px] w-full object-cover sm:h-[340px]"
//             />
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Our Mission
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Our Mission
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
//               To create a transparent and regulated gold commerce platform that
//               combines customer trust, compliant operations, and responsible
//               participation.
//             </p>
//           </motion.div>

//           <div className="mt-12 grid gap-5 md:grid-cols-2">
//             {missionItems.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -6 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.06 }}
//                 className="rounded-2xl bg-[#253754] p-6 shadow-lg transition-shadow hover:shadow-cyan-900/30"
//               >
//                 <div className="text-lg text-cyan-400">{item.icon}</div>
//                 <h3 className="mt-4 text-lg font-bold sm:text-xl">{item.title}</h3>
//                 <p className="mt-3 text-sm leading-7 text-white/70">{item.text}</p>
//               </motion.div>
//             ))}
//           </div>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.12 }}
//             className="mt-10 text-center text-sm text-white/55"
//           >
//             We aim to earn stakeholder confidence through governance standards.
//           </motion.p>
//         </div>
//       </section>

//       <section className="bg-[#eef1f2] py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               Core Business Activities
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               What We Do
//             </h2>
//           </motion.div>

//           <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
//             {whatWeDo.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 20 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -6 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.05 }}
//                 className="rounded-2xl bg-white p-6 shadow-md hover:shadow-xl"
//               >
//                 <div className="text-cyan-500">{item.icon}</div>
//                 <h3 className="mt-4 text-lg font-bold">{item.title}</h3>
//                 <p className="mt-3 text-sm leading-7 text-slate-500">{item.text}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-white py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               Hallmarked Transparency
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Purity. Pricing. Transparency.
//             </h2>
//           </motion.div>

//           <div className="mt-12 grid gap-10 md:grid-cols-2">
//             <motion.div {...fadeUp}>
//               <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500">
//                 Gold Purity Standards
//               </h3>
//               <div className="mt-5 space-y-4">
//                 {purityLeft.map((item) => (
//                   <div key={item} className="flex items-start gap-3">
//                     <span className="mt-1 text-cyan-500">✓</span>
//                     <span className="text-sm leading-7 text-slate-600 sm:text-base">
//                       {item}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>

//             <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.08 }}>
//               <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-cyan-500">
//                 What We Disclose
//               </h3>
//               <div className="mt-5 space-y-4">
//                 {purityRight.map((item) => (
//                   <div key={item} className="flex items-start gap-3">
//                     <span className="mt-1 text-cyan-500">✓</span>
//                     <span className="text-sm leading-7 text-slate-600 sm:text-base">
//                       {item}
//                     </span>
//                   </div>
//                 ))}
//               </div>
//             </motion.div>
//           </div>

//           <div className="mt-12 border-t border-cyan-100 pt-8 text-center">
//             <p className="text-sm italic text-cyan-500">
//               No hidden charges. No unfair practices.
//             </p>
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Legal Compliance Backbone
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Built on Strong Regulatory Foundations
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
//               OMIGA VIP LLP operates in alignment with the following regulatory
//               and governance framework.
//             </p>
//           </motion.div>

//           <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
//             {complianceCards.map((item, index) => (
//               <motion.div
//                 key={item}
//                 initial={{ opacity: 0, y: 22 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -5 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.5, delay: index * 0.05 }}
//                 className="rounded-2xl bg-[#253754] p-5"
//               >
//                 <div className="text-cyan-400">▣</div>
//                 <p className="mt-4 text-sm leading-7 text-white/80">{item}</p>
//               </motion.div>
//             ))}
//           </div>

//           <motion.div {...fadeUp} className="mt-10 flex justify-center">
//             <button className="rounded-full border border-cyan-400 px-6 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10">
//               Committed to consumer protection and responsible participation
//             </button>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#eef1f2] py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               Leadership & Governance
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Governance & Oversight
//             </h2>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             className="mx-auto mt-12 max-w-xl rounded-[1.8rem] bg-white p-8 text-center shadow-xl"
//           >
//             <img
//               src={chairmanImg}
//               alt="Chairman"
//               className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-cyan-100"
//             />

//             <h3
//               className="mt-5 text-2xl font-black"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Mr. P A Vaishnu
//             </h3>

//             <div className="mt-4 flex flex-wrap justify-center gap-2">
//               <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
//                 Chairman
//               </span>
//               <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
//                 LLP Designated Partner
//               </span>
//               <span className="rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700">
//                 Governance Lead
//               </span>
//             </div>

//             <div className="mt-6 rounded-2xl bg-slate-50 p-5 text-left">
//               <p className="text-xs font-semibold uppercase tracking-[0.2em] text-cyan-500">
//                 Registered Address
//               </p>
//               <p className="mt-3 text-sm leading-7 text-slate-600">
//                 OMIGA VIP LLP
//                 <br />
//                 India
//                 <br />
//                 Kerala
//               </p>

//               <div className="mt-4 flex flex-col gap-2 text-sm text-slate-500 sm:flex-row sm:gap-6">
//                 <span>✉ enquiry@omigavip.com</span>
//                 <span>☎ +91 12345 30052</span>
//               </div>
//             </div>
//           </motion.div>

//           <div className="mx-auto mt-12 max-w-4xl">
//             <div className="relative grid gap-8 md:grid-cols-3">
//               <div className="absolute left-0 right-0 top-3 hidden h-[2px] bg-cyan-200 md:block" />
//               {governanceSteps.map((item, index) => (
//                 <motion.div
//                   key={item.title}
//                   initial={{ opacity: 0, y: 20 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.08 }}
//                   className="relative text-center"
//                 >
//                   <div className="mx-auto h-6 w-6 rounded-full border-4 border-white bg-cyan-400 shadow" />
//                   <h4 className="mt-4 text-sm font-bold text-slate-800 sm:text-base">
//                     {item.title}
//                   </h4>
//                   <p className="mt-1 text-xs text-slate-500 sm:text-sm">{item.text}</p>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl">
//             <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Responsible Value Creation
//             </p>
//             <h2
//               className="mt-3 text-center text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Our Ethical Commitment
//             </h2>

//             <div className="mt-10 space-y-4">
//               {ethicsList.map((item, index) => (
//                 <motion.div
//                   key={item}
//                   initial={{ opacity: 0, x: -16 }}
//                   whileInView={{ opacity: 1, x: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.45, delay: index * 0.05 }}
//                   className="border-b border-white/10 pb-4 text-sm text-white/80 sm:text-base"
//                 >
//                   — {item}
//                 </motion.div>
//               ))}
//             </div>

//             <p className="mt-8 text-sm italic leading-7 text-white/55">
//               Our business model is built from lawful, product-based commerce
//               without misleading profit assurances.
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-cyan-500 py-16 text-white sm:py-20">
//         <div className="container-main text-center">
//           <motion.h2
//             {...fadeUp}
//             className="mx-auto max-w-3xl text-3xl font-black md:text-5xl"
//             style={{ fontFamily: "Playfair Display, serif" }}
//           >
//             Experience Gold Commerce with Integrity.
//           </motion.h2>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.06 }}
//             className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/85 sm:text-base"
//           >
//             Trust. Product participation. Transparent commerce.
//           </motion.p>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.12 }}
//             className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
//           >
//             <a
//               href="/scheme"
//               className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-cyan-600 transition hover:scale-[1.02]"
//             >
//               Explore Our Loyalty Scheme
//             </a>
//             <a
//               href="/contact"
//               className="rounded-xl border border-white/70 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
//             >
//               Contact Us
//             </a>
//           </motion.div>
//         </div>
//       </section>
//     </>
//   );
// }


import { motion } from "motion/react";
import aboutOfficeImg from "../assets/about/about-office.jpg";
import chairmanImg from "../assets/about/chairman.jpg";
import {
  ShieldCheck,
  Sparkles,
  Gem,
  BadgeCheck,
  Scale,
  Building2,
  CheckCircle2,
  ArrowRight,
  Crown,
  MapPin,
  Mail,
  Phone,
} from "lucide-react";

const missionItems = [
  {
    title: "Direct Selling Engagement",
    text: "A compliance-focused gold commerce platform built on ethical customer and promotor participation.",
    icon: ShieldCheck,
  },
  {
    title: "Customer Product Based Selling",
    text: "Our model is rooted in product purchase activity and genuine customer engagement.",
    icon: Gem,
  },
  {
    title: "Transparency & Compliance",
    text: "Every process is designed to follow applicable statutory and consumer protection standards.",
    icon: BadgeCheck,
  },
  {
    title: "Hallmarked Gold Products",
    text: "All gold products offered through our ecosystem are aligned with quality-first delivery values.",
    icon: Sparkles,
  },
];

const whatWeDo = [
  {
    title: "Gold Trading & Membership",
    text: "We operate a gold commerce engagement system where customers can build participation through transparent purchase structures.",
    icon: Gem,
  },
  {
    title: "Gold Purchase Schemes",
    text: "Customers purchase gold-linked plans with clearly defined value, structure, and fulfillment pathways.",
    icon: Crown,
  },
  {
    title: "Allied Gold Services",
    text: "Storage, delivery, resale, advisory, and associated customer support practices.",
    icon: Building2,
  },
  {
    title: "Buyback & Fulfillment",
    text: "We also support buyback and product redemption through defined delivery systems.",
    icon: CheckCircle2,
  },
];

const purityLeft = [
  "22 Carat Gold",
  "BIS Hallmarked wherever applicable",
  "Valuation clarity",
  "Quality-assured supply chain",
  "Gold-backed customer confidence",
];

const purityRight = [
  "Making charge details",
  "Weight charges",
  "Applicable GST",
  "Product terms",
  "No hidden charges",
];

const complianceCards = [
  "Consumer Protection (Direct Selling) Rules, 2021",
  "Kerala State Direct Selling Guidelines, 2024",
  "Limited Liability Partnership Act, 2008",
  "GST Regulations",
  "The Banning of Unregulated Deposit Schemes Act, 2019",
  "Ethical Gold Buying & Customer Protection Framework",
];

const ethicsList = [
  "No guaranteed income claims",
  "No entry or membership fees",
  "No misrepresentation of product value",
  "Clear written agreements with customers and promotors",
  "Transparent grievance redressal",
];

const governanceSteps = [
  {
    title: "Customer Involvement",
    text: "Structured onboarding",
  },
  {
    title: "Primary Review",
    text: "Policy-led oversight",
  },
  {
    title: "Final Resolution",
    text: "Escalation handling",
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

export default function About() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-18 text-white sm:py-22 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.16),transparent_24%),radial-gradient(circle_at_left,rgba(42,58,82,0.26),transparent_25%),linear-gradient(180deg,#0F1C2E_0%,#132238_45%,#0F1C2E_100%)]" />
        <div className="absolute left-[-80px] top-12 h-64 w-64 rounded-full bg-[#E6C768]/10 blur-3xl" />
        <div className="absolute right-[-100px] top-0 h-80 w-80 rounded-full bg-[#CFAE4A]/10 blur-3xl" />

        <div className="container-main relative text-center">
          <motion.div
            {...fadeUp}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-[#E6C768] backdrop-blur-xl"
          >
            <Sparkles size={14} />
            Compliance. Gold. Integrity. Trust.
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.06 }}
            className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            About OMIGA VIP
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8 md:text-lg"
          >
            A Limited Liability Partnership committed to ethical gold commerce,
            customer transparency, and regulatory compliance.
          </motion.p>
        </div>
      </section>

      {/* WHO WE ARE */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative grid items-center gap-10 lg:grid-cols-2">
          <motion.div {...fadeLeft}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Who We Are
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Ethical Gold Commerce with a Strong Legal Foundation
            </h2>

            <p className="mt-6 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              OMIGA VIP LLP is a registered limited liability partnership
              operating within the scope of lawful gold-linked customer
              engagement and product distribution frameworks.
            </p>

            <p className="mt-5 text-sm leading-7 text-slate-600 sm:text-base sm:leading-8">
              Our commitment is to maintain transparency, statutory compliance,
              and customer-first engagement. We operate ethically, with no
              deceptive promises, while giving customers and promotors a genuine
              pathway to participate in a structured gold commerce ecosystem.
            </p>
          </motion.div>

          <motion.div
            {...fadeRight}
            whileHover={{ y: -6 }}
            className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/60 p-3 backdrop-blur-xl shadow-[0_24px_70px_rgba(15,28,46,0.08)]"
          >
            <img
              src={aboutOfficeImg}
              alt="OMIGA VIP office"
              className="h-[260px] w-full rounded-[1.5rem] object-cover sm:h-[340px] md:h-[420px]"
            />
          </motion.div>
        </div>
      </section>

      {/* MISSION */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.12),transparent_22%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Our Mission
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              A Trusted and Transparent Gold Commerce Platform
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              To create a transparent and regulated gold commerce platform that
              combines customer trust, compliant operations, and responsible
              participation.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {missionItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className={`rounded-[1.75rem] border p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.14)] ${
                    index % 2 === 0
                      ? "border-white/10 bg-white/10"
                      : "border-[#E6C768]/20 bg-[#2A3A52]/70"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E6C768]/12 text-[#E6C768]">
                    <Icon size={24} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold leading-tight sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-white/70">{item.text}</p>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-10 text-center text-sm text-white/55"
          >
            We aim to earn stakeholder confidence through governance standards.
          </motion.p>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Core Business Activities
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              What We Do
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {whatWeDo.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  className={`rounded-[1.6rem] border p-6 backdrop-blur-xl shadow-[0_16px_50px_rgba(15,28,46,0.07)] ${
                    index % 2 === 0
                      ? "border-white/60 bg-white/65"
                      : "border-[#E6C768]/20 bg-[#fff7df]/60"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0F1C2E]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PURITY */}
      <section className="bg-[#FFFFFF] py-16 text-slate-900 sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Hallmarked Transparency
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Purity. Pricing. Transparency.
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2">
            <motion.div
              {...fadeLeft}
              className="rounded-[1.8rem] border border-white/60 bg-[#f8fafc] p-6 shadow-[0_18px_60px_rgba(15,28,46,0.06)]"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#CFAE4A]">
                Gold Purity Standards
              </h3>
              <div className="mt-5 space-y-4">
                {purityLeft.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 text-[#CFAE4A]">
                      <CheckCircle2 size={18} />
                    </span>
                    <span className="text-sm leading-7 text-slate-600 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              {...fadeRight}
              className="rounded-[1.8rem] border border-[#E6C768]/20 bg-[#fffaf0] p-6 shadow-[0_18px_60px_rgba(15,28,46,0.06)]"
            >
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-[#CFAE4A]">
                What We Disclose
              </h3>
              <div className="mt-5 space-y-4">
                {purityRight.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <span className="mt-1 text-[#CFAE4A]">
                      <CheckCircle2 size={18} />
                    </span>
                    <span className="text-sm leading-7 text-slate-600 sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="mt-12 border-t border-[#E6C768]/20 pt-8 text-center">
            <p className="text-sm italic text-[#CFAE4A]">
              No hidden charges. No unfair practices.
            </p>
          </div>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(230,199,104,0.12),transparent_22%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Legal Compliance Backbone
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Built on Strong Regulatory Foundations
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              OMIGA VIP LLP operates in alignment with the following regulatory
              and governance framework.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {complianceCards.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -5 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className={`rounded-[1.6rem] border p-5 backdrop-blur-xl ${
                  index % 2 === 0
                    ? "border-white/10 bg-white/10"
                    : "border-[#E6C768]/20 bg-[#2A3A52]/70"
                }`}
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#E6C768]/10 text-[#E6C768]">
                  <Scale size={20} />
                </div>
                <p className="mt-4 text-sm leading-7 text-white/80">{item}</p>
              </motion.div>
            ))}
          </div>

          <motion.div {...fadeUp} className="mt-10 flex justify-center">
            <div className="rounded-full border border-[#E6C768]/30 bg-white/10 px-6 py-3 text-center text-sm font-semibold text-[#E6C768] backdrop-blur-xl">
              Committed to consumer protection and responsible participation
            </div>
          </motion.div>
        </div>
      </section>

      {/* GOVERNANCE */}
      <section className="bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Leadership & Governance
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Governance & Oversight
            </h2>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mx-auto mt-12 max-w-xl rounded-[2rem] border border-white/60 bg-white/65 p-6 text-center backdrop-blur-xl shadow-[0_24px_70px_rgba(15,28,46,0.08)] sm:p-8"
          >
            <img
              src={chairmanImg}
              alt="Chairman"
              className="mx-auto h-24 w-24 rounded-full object-cover ring-4 ring-[#E6C768]/20"
            />

            <h3
              className="mt-5 text-2xl font-black text-[#0F1C2E] sm:text-3xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Mr. P A Vaishnu
            </h3>

            <div className="mt-4 flex flex-wrap justify-center gap-2">
              <span className="rounded-full bg-[#fff7df] px-3 py-1 text-xs font-semibold text-[#8a6a13]">
                Chairman
              </span>
              <span className="rounded-full bg-[#fff7df] px-3 py-1 text-xs font-semibold text-[#8a6a13]">
                LLP Designated Partner
              </span>
              <span className="rounded-full bg-[#fff7df] px-3 py-1 text-xs font-semibold text-[#8a6a13]">
                Governance Lead
              </span>
            </div>

            <div className="mt-6 rounded-[1.5rem] border border-[#E6C768]/20 bg-[#f8fafc] p-5 text-left">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#CFAE4A]">
                Registered Address
              </p>
              <p className="mt-3 text-sm leading-7 text-slate-600">
                OMIGA VIP LLP
                <br />
                India
                <br />
                Kerala
              </p>

              <div className="mt-4 flex flex-col gap-3 text-sm text-slate-500">
                <span className="flex items-center gap-2">
                  <Mail size={15} className="text-[#CFAE4A]" />
                  enquiry@omigavip.com
                </span>
                <span className="flex items-center gap-2">
                  <Phone size={15} className="text-[#CFAE4A]" />
                  +91 12345 30052
                </span>
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#CFAE4A]" />
                  Kerala, India
                </span>
              </div>
            </div>
          </motion.div>

          <div className="mx-auto mt-12 max-w-4xl">
            <div className="relative grid gap-8 md:grid-cols-3">
              <div className="absolute left-0 right-0 top-3 hidden h-[2px] bg-[#E6C768]/40 md:block" />
              {governanceSteps.map((item, index) => (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative text-center"
                >
                  <div className="mx-auto h-6 w-6 rounded-full border-4 border-white bg-[#CFAE4A] shadow" />
                  <h4 className="mt-4 text-sm font-bold text-slate-800 sm:text-base">
                    {item.title}
                  </h4>
                  <p className="mt-1 text-xs text-slate-500 sm:text-sm">
                    {item.text}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ETHICS */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_right,rgba(230,199,104,0.10),transparent_20%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl">
            <p className="text-center text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Responsible Value Creation
            </p>
            <h2
              className="mt-3 text-center text-3xl font-black sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Our Ethical Commitment
            </h2>

            <div className="mt-10 grid gap-4">
              {ethicsList.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className={`rounded-[1.35rem] border px-5 py-4 text-sm sm:text-base ${
                    index % 2 === 0
                      ? "border-white/10 bg-white/10 text-white/85"
                      : "border-[#E6C768]/20 bg-[#2A3A52]/70 text-white/80"
                  }`}
                >
                  — {item}
                </motion.div>
              ))}
            </div>

            <p className="mt-8 text-sm italic leading-7 text-white/55">
              Our business model is built from lawful, product-based commerce
              without misleading profit assurances.
            </p>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#CFAE4A] py-16 text-[#0F1C2E] sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_45%)]" />
        <div className="container-main relative text-center">
          <motion.h2
            {...fadeUp}
            className="mx-auto max-w-3xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Experience Gold Commerce with Integrity.
          </motion.h2>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#0F1C2E]/85 sm:text-base"
          >
            Trust. Product participation. Transparent commerce.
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