// import { motion } from "motion/react";

// const purposeCards = [
//   {
//     icon: "🗓",
//     title: "Responsible Planning",
//     text: "A structured gold purchase model designed to support disciplined buying with clarity and compliance.",
//   },
//   {
//     icon: "🛡",
//     title: "Documented Benefits",
//     text: "Every participation pathway is supported by written terms, defined policy structures, and transparent documentation.",
//   },
//   {
//     icon: "◉",
//     title: "Full Transparency",
//     text: "Customers receive clear information regarding purchase-linked structure, product eligibility, and policy conditions.",
//   },
//   {
//     icon: "✓",
//     title: "Statutory Compliance",
//     text: "The scheme is framed in line with lawful, product-based engagement and consumer protection principles.",
//   },
// ];

// const membershipSteps = [
//   {
//     title: "Referral Enrollment",
//     text: "Join through the approved referral and onboarding structure.",
//   },
//   {
//     title: "Purchase Activation",
//     text: "Begin a product-linked gold purchase plan under defined terms.",
//   },
//   {
//     title: "Bonus Eligibility",
//     text: "Scheme-linked eligibility activates in line with policy rules.",
//   },
//   {
//     title: "Gold Value Growth",
//     text: "Linked value accumulates according to the selected structure.",
//   },
//   {
//     title: "Benefit Confirmation",
//     text: "Final benefits are processed as per policy and compliance review.",
//   },
// ];

// const plbRows = [
//   { range: "₹1 – ₹2L", benefit: "15%" },
//   { range: "₹2 – ₹4L", benefit: "20%" },
//   { range: "₹5 – ₹10L", benefit: "22%" },
//   { range: "Above ₹10L", benefit: "24%" },
// ];

// const deliveryPolicies = [
//   "Gold coins are supplied against completed purchase value",
//   "BIS hallmarking wherever applicable",
//   "75% advance eligibility applies as per plan conditions",
//   "Making charge values remain policy-based",
//   "Insurance and documented dispatch handled by authorized systems",
// ];

// const coolingOffCards = [
//   {
//     number: "01",
//     title: "Full Refund Window",
//     text: "Eligible refund handling is available during the applicable cooling-off period, subject to scheme terms.",
//   },
//   {
//     number: "02",
//     title: "Product Value Clarification",
//     text: "All applicable deductions, if any, are disclosed based on the written covenant and purchase stage.",
//   },
//   {
//     number: "03",
//     title: "Exit Link Policy",
//     text: "Customers may request an exit through the process defined under the approved policy framework.",
//   },
//   {
//     number: "04",
//     title: "Grievance Care",
//     text: "Escalation and policy review channels are made available for responsible issue handling.",
//   },
// ];

// const complianceBadges = [
//   "Consumer Protection (Direct Selling) Rules, 2021",
//   "Kerala State Direct Selling Guidelines, 2024",
//   "LLP Act, 2008",
//   "GST Compliance",
//   "Consumer Protection Act, 2019",
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 26 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.6, ease: "easeOut" },
// };

// export default function Scheme() {
//   return (
//     <>
//       <section className="relative overflow-hidden bg-[#061532] py-20 text-white sm:py-24">
//         <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_center,rgba(6,182,212,0.16),transparent_30%)]" />
//         <div className="absolute right-10 top-10 hidden h-72 w-72 rounded-full border border-cyan-400/20 lg:block" />
//         <div className="absolute right-16 top-16 hidden h-60 w-60 rounded-full border border-dashed border-white/30 lg:block" />
//         <div className="absolute right-24 top-24 hidden h-44 w-44 rounded-full border border-cyan-300/30 lg:block" />

//         <div className="container-main relative grid items-center gap-12 lg:grid-cols-2">
//           <motion.div {...fadeUp}>
//             <p className="text-xs font-semibold uppercase tracking-[0.35em] text-cyan-400">
//               Customer Loyalty Program
//             </p>

//             <h1
//               className="mt-5 max-w-xl text-4xl font-black leading-tight md:text-6xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Customer Loyalty Purchase Benefit Scheme
//             </h1>

//             <p className="mt-5 max-w-xl text-sm leading-7 text-white/70 sm:text-base">
//               A gold purchase-linked engagement program designed to reward
//               customer trust in the form of structured, policy-based benefits
//               with transparency and compliance.
//             </p>

//             <div className="mt-8 flex flex-col gap-3 sm:flex-row">
//               <a
//                 href="/contact"
//                 className="rounded-xl bg-cyan-500 px-7 py-3 text-sm font-semibold text-white transition hover:scale-[1.02] hover:bg-cyan-400"
//               >
//                 Join via Referral
//               </a>
//               <a
//                 href="/contact"
//                 className="rounded-xl border border-cyan-400 px-7 py-3 text-sm font-semibold text-cyan-300 transition hover:bg-cyan-400/10"
//               >
//                 Download Covenant
//               </a>
//             </div>

//             <p className="mt-6 text-xs text-white/45">
//               Product participation with clarity, policy discipline, and lawful
//               customer engagement.
//             </p>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.7, delay: 0.08 }}
//             className="hidden lg:flex items-center justify-center"
//           >
//             <div className="relative h-[340px] w-[340px]">
//               <div className="absolute inset-0 rotate-12 border border-dashed border-white/50" />
//               <div className="absolute inset-6 rounded-full border border-white/30" />
//               <div className="absolute inset-12 rounded-full border border-cyan-300/30" />
//               <div className="absolute inset-20 rounded-full border border-white/40" />
//               <div className="absolute inset-0 -rotate-12 border border-dashed border-cyan-300/40" />
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#f4f6f7] py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="max-w-3xl">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               About The Scheme
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Purpose of the Scheme
//             </h2>
//             <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base">
//               This scheme is structured to recognize and reward customer trust
//               and purchase behavior toward gold ornaments or coins.
//             </p>
//           </motion.div>

//           <div className="mt-12 grid gap-5 md:grid-cols-2">
//             {purposeCards.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 22 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -6 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.06 }}
//                 className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
//               >
//                 <div className="text-2xl text-cyan-500">{item.icon}</div>
//                 <h3 className="mt-4 text-lg font-bold text-slate-800">
//                   {item.title}
//                 </h3>
//                 <p className="mt-3 text-sm leading-7 text-slate-500">
//                   {item.text}
//                 </p>
//               </motion.div>
//             ))}
//           </div>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.12 }}
//             className="mt-8 text-xs text-slate-400"
//           >
//             The scheme does not assure income or investment returns and remains
//             product participation based.
//           </motion.p>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp}>
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Membership Process
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               How Membership Works
//             </h2>
//           </motion.div>

//           <div className="mt-14 grid gap-6 md:grid-cols-5">
//             {membershipSteps.map((step, index) => (
//               <motion.div
//                 key={step.title}
//                 initial={{ opacity: 0, y: 24 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -8 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.06 }}
//                 className="relative rounded-2xl border border-cyan-400/20 bg-[#253754] p-5 shadow-lg"
//               >
//                 <div className="absolute -top-5 left-1/2 flex h-10 w-10 -translate-x-1/2 items-center justify-center rounded-full border-2 border-cyan-400 bg-[#061532] text-sm font-bold text-cyan-300 shadow-lg">
//                   {index + 1}
//                 </div>
//                 <div className="pt-5 text-center">
//                   <h3 className="text-sm font-bold text-white sm:text-base">
//                     {step.title}
//                   </h3>
//                   <p className="mt-3 text-xs leading-6 text-white/65 sm:text-sm">
//                     {step.text}
//                   </p>
//                 </div>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20 border-t border-cyan-500/30">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Benefit Illustration
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Indicative Purchase-Linked Benefit (PLB)
//             </h2>
//             <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base">
//               Customer may receive a purchase-linked benefit as determined by
//               the board of partners within the permissible and approved
//               framework.
//             </p>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-2xl border border-cyan-400/20 bg-[#10233f] shadow-xl"
//           >
//             <div className="grid grid-cols-2 bg-cyan-500 px-6 py-4 text-sm font-bold text-[#061532]">
//               <div>Purchase Amount</div>
//               <div className="text-right">Indicative PLB</div>
//             </div>

//             {plbRows.map((row, index) => (
//               <div
//                 key={row.range}
//                 className={`grid grid-cols-2 px-6 py-4 text-sm sm:text-base ${
//                   index % 2 === 0 ? "bg-white/5" : "bg-white/10"
//                 }`}
//               >
//                 <div className="text-white/85">{row.range}</div>
//                 <div className="text-right font-semibold text-cyan-300">
//                   {row.benefit}
//                 </div>
//               </div>
//             ))}

//             <div className="border-t border-white/10 px-6 py-4 text-xs text-white/55 sm:text-sm">
//               Benefit ratios are indicative and remain subject to board-approved
//               policy updates.
//             </div>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#f4f6f7] py-16 text-slate-900 sm:py-20">
//         <div className="container-main grid items-center gap-10 lg:grid-cols-[1.4fr_0.8fr]">
//           <motion.div {...fadeUp}>
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               Policy Note
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Early Purchase Policy
//             </h2>
//             <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base">
//               Gold purchase within the initial participation period may be
//               treated under a separate policy view, subject to written
//               conditions, scheme structure, and customer acknowledgement.
//             </p>
//           </motion.div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.65, delay: 0.08 }}
//             whileHover={{ y: -6 }}
//             className="rounded-[1.8rem] border border-cyan-200 bg-white p-8 text-center shadow-lg"
//           >
//             <div className="text-5xl font-black text-cyan-500">10%</div>
//             <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
//               Max Early Adjustment
//             </p>
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp}>
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Delivery Policy
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Gold Delivery & Buyback Policy
//             </h2>
//           </motion.div>

//           <div className="mt-12 grid gap-5 md:grid-cols-2">
//             {deliveryPolicies.map((item, index) => (
//               <motion.div
//                 key={item}
//                 initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
//                 whileInView={{ opacity: 1, x: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.05 }}
//                 className="border-b border-white/15 pb-4 text-sm leading-7 text-white/75 sm:text-base"
//               >
//                 <span className="mr-3 text-cyan-400">✓</span>
//                 {item}
//               </motion.div>
//             ))}
//           </div>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.12 }}
//             className="mt-8 text-xs text-white/45"
//           >
//             All buyback and delivery terms are governed by written covenant and
//             applicable policy notes.
//           </motion.p>
//         </div>
//       </section>

//       <section className="bg-[#f4f6f7] py-16 text-slate-900 sm:py-20">
//         <div className="container-main">
//           <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-500">
//               Exit Policy
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Cooling-Off & Exit Option
//             </h2>
//           </motion.div>

//           <div className="mt-12 grid gap-5 md:grid-cols-2">
//             {coolingOffCards.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 22 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -6 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.05 }}
//                 className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:shadow-lg"
//               >
//                 <div className="inline-flex rounded-md bg-cyan-500 px-2.5 py-1 text-xs font-bold text-white">
//                   {item.number}
//                 </div>
//                 <h3 className="mt-4 text-lg font-bold text-slate-800">
//                   {item.title}
//                 </h3>
//                 <p className="mt-3 text-sm leading-7 text-slate-500">
//                   {item.text}
//                 </p>
//               </motion.div>
//             ))}
//           </div>

//           <p className="mt-8 text-center text-xs text-slate-400">
//             Cooling-off and exit requests remain subject to covenant terms and
//             verification.
//           </p>
//         </div>
//       </section>

//       <section className="bg-[#061532] py-16 text-white sm:py-20">
//         <div className="container-main text-center">
//           <motion.div {...fadeUp}>
//             <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-400">
//               Compliance Framework
//             </p>
//             <h2
//               className="mt-3 text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Regulatory Compliance
//             </h2>
//             <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base">
//               This scheme operates within the following statutory, consumer, and
//               internal governance references.
//             </p>
//           </motion.div>

//           <div className="mt-10 flex flex-wrap justify-center gap-3">
//             {complianceBadges.map((item, index) => (
//               <motion.div
//                 key={item}
//                 initial={{ opacity: 0, y: 18 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.4, delay: index * 0.05 }}
//                 className="rounded-lg border border-cyan-400/40 px-4 py-2 text-xs font-medium text-cyan-200 sm:text-sm"
//               >
//                 {item}
//               </motion.div>
//             ))}
//           </div>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.12 }}
//             className="mx-auto mt-10 max-w-2xl rounded-2xl border border-cyan-400/30 bg-[#10233f] px-6 py-5 text-sm leading-7 text-white/80 shadow-lg"
//           >
//             The firm does not assure guaranteed profits and does not operate as
//             a financial deposit model.
//           </motion.div>
//         </div>
//       </section>

//       <section className="bg-cyan-500 py-16 text-white sm:py-20">
//         <div className="container-main text-center">
//           <motion.p
//             {...fadeUp}
//             className="text-xs font-semibold uppercase tracking-[0.3em] text-white/80"
//           >
//             Get Started
//           </motion.p>

//           <motion.h2
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.06 }}
//             className="mx-auto mt-3 max-w-4xl text-3xl font-black md:text-5xl"
//             style={{ fontFamily: "Playfair Display, serif" }}
//           >
//             Plan Your Gold Purchase with Confidence.
//           </motion.h2>

//           <motion.div
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.12 }}
//             className="mt-8 flex flex-col justify-center gap-3 sm:flex-row"
//           >
//             <a
//               href="/contact"
//               className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-cyan-600 transition hover:scale-[1.02]"
//             >
//               Join via Referral
//             </a>
//             <a
//               href="/contact"
//               className="rounded-xl border border-white/70 px-7 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
//             >
//               Download Covenant
//             </a>
//           </motion.div>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.18 }}
//             className="mt-5 text-xs text-white/80"
//           >
//             Transparent gold participation starts with clear written policy.
//           </motion.p>
//         </div>
//       </section>
//     </>
//   );
// }


import { motion } from "motion/react";
import {
  CalendarDays,
  ShieldCheck,
  BadgeCheck,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  FileText,
  Coins,
  Scale,
  Gift,
  Clock3,
  ScrollText,
} from "lucide-react";

const purposeCards = [
  {
    icon: CalendarDays,
    title: "Responsible Planning",
    text: "A structured gold purchase model designed to support disciplined buying with clarity and compliance.",
  },
  {
    icon: FileText,
    title: "Documented Benefits",
    text: "Every participation pathway is supported by written terms, defined policy structures, and transparent documentation.",
  },
  {
    icon: BadgeCheck,
    title: "Full Transparency",
    text: "Customers receive clear information regarding purchase-linked structure, product eligibility, and policy conditions.",
  },
  {
    icon: ShieldCheck,
    title: "Statutory Compliance",
    text: "The scheme is framed in line with lawful, product-based engagement and consumer protection principles.",
  },
];

const membershipSteps = [
  {
    title: "Referral Enrollment",
    text: "Join through the approved referral and onboarding structure.",
  },
  {
    title: "Purchase Activation",
    text: "Begin a product-linked gold purchase plan under defined terms.",
  },
  {
    title: "Bonus Eligibility",
    text: "Scheme-linked eligibility activates in line with policy rules.",
  },
  {
    title: "Gold Value Growth",
    text: "Linked value accumulates according to the selected structure.",
  },
  {
    title: "Benefit Confirmation",
    text: "Final benefits are processed as per policy and compliance review.",
  },
];

const plbRows = [
  { range: "₹1 – ₹2L", benefit: "15%" },
  { range: "₹2 – ₹4L", benefit: "20%" },
  { range: "₹5 – ₹10L", benefit: "22%" },
  { range: "Above ₹10L", benefit: "24%" },
];

const deliveryPolicies = [
  "Gold coins are supplied against completed purchase value",
  "BIS hallmarking wherever applicable",
  "75% advance eligibility applies as per plan conditions",
  "Making charge values remain policy-based",
  "Insurance and documented dispatch handled by authorized systems",
];

const coolingOffCards = [
  {
    number: "01",
    title: "Full Refund Window",
    text: "Eligible refund handling is available during the applicable cooling-off period, subject to scheme terms.",
  },
  {
    number: "02",
    title: "Product Value Clarification",
    text: "All applicable deductions, if any, are disclosed based on the written covenant and purchase stage.",
  },
  {
    number: "03",
    title: "Exit Link Policy",
    text: "Customers may request an exit through the process defined under the approved policy framework.",
  },
  {
    number: "04",
    title: "Grievance Care",
    text: "Escalation and policy review channels are made available for responsible issue handling.",
  },
];

const complianceBadges = [
  "Consumer Protection (Direct Selling) Rules, 2021",
  "Kerala State Direct Selling Guidelines, 2024",
  "LLP Act, 2008",
  "GST Compliance",
  "Consumer Protection Act, 2019",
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

export default function Scheme() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-18 text-white sm:py-22 lg:py-24">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left_center,rgba(230,199,104,0.16),transparent_28%),radial-gradient(circle_at_top_right,rgba(42,58,82,0.26),transparent_24%),linear-gradient(180deg,#0F1C2E_0%,#132238_45%,#0F1C2E_100%)]" />
        <div className="absolute left-[-80px] top-10 h-64 w-64 rounded-full bg-[#E6C768]/10 blur-3xl" />
        <div className="absolute right-[-100px] top-0 h-80 w-80 rounded-full bg-[#CFAE4A]/10 blur-3xl" />

        <div className="container-main relative grid items-center gap-12 lg:grid-cols-2">
          <motion.div {...fadeLeft}>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.3em] text-[#E6C768] backdrop-blur-xl">
              <Sparkles size={14} />
              Customer Loyalty Program
            </div>

            <h1
              className="mt-5 max-w-3xl text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Customer Loyalty
              <br />
              Purchase Benefit
              <br />
              Scheme
            </h1>

            <p className="mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8 md:text-lg">
              A gold purchase-linked engagement program designed to reward
              customer trust in the form of structured, policy-based benefits
              with transparency and compliance.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href="/contact"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#CFAE4A] px-7 py-3.5 text-sm font-semibold text-[#0F1C2E] shadow-[0_12px_35px_rgba(207,174,74,0.28)] transition hover:scale-[1.02]"
              >
                Join via Referral
                <ArrowRight size={16} />
              </a>
              <a
                href="/contact"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-xl transition hover:bg-white/15"
              >
                Download Covenant
              </a>
            </div>

            <p className="mt-6 text-xs text-white/45">
              Product participation with clarity, policy discipline, and lawful
              customer engagement.
            </p>
          </motion.div>

          <motion.div
            {...fadeRight}
            className="hidden items-center justify-center lg:flex"
          >
            <div className="relative h-[340px] w-[340px]">
              <div className="absolute inset-0 rounded-full border border-dashed border-[#E6C768]/40" />
              <div className="absolute inset-6 rounded-full border border-white/15 bg-white/5 backdrop-blur-xl" />
              <div className="absolute inset-12 rounded-full border border-[#E6C768]/25" />
              <div className="absolute inset-20 rounded-full border border-white/15" />
              <div className="absolute inset-[92px] flex items-center justify-center rounded-full bg-[#CFAE4A] text-[#0F1C2E] shadow-2xl">
                <Gift size={54} strokeWidth={1.8} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* PURPOSE */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              About The Scheme
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Purpose of the Scheme
            </h2>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              This scheme is structured to recognize and reward customer trust
              and purchase behavior toward gold ornaments or coins.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {purposeCards.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -6 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className={`rounded-[1.7rem] border p-6 backdrop-blur-xl shadow-[0_18px_55px_rgba(15,28,46,0.07)] ${
                    index % 2 === 0
                      ? "border-white/60 bg-white/65"
                      : "border-[#E6C768]/20 bg-[#fff7df]/60"
                  }`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                    <Icon size={22} />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-[#0F1C2E] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-8 text-xs text-slate-400"
          >
            The scheme does not assure income or investment returns and remains
            product participation based.
          </motion.p>
        </div>
      </section>

      {/* MEMBERSHIP */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.12),transparent_24%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Membership Process
            </p>
            <h2
              className="mt-3 text-3xl font-black sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              How Membership Works
            </h2>
          </motion.div>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-5">
            {membershipSteps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.06 }}
                className={`relative rounded-[1.6rem] border p-5 backdrop-blur-xl shadow-[0_18px_55px_rgba(0,0,0,0.12)] ${
                  index % 2 === 0
                    ? "border-white/10 bg-white/10"
                    : "border-[#E6C768]/20 bg-[#2A3A52]/70"
                }`}
              >
                <div className="absolute -top-5 left-1/2 flex h-11 w-11 -translate-x-1/2 items-center justify-center rounded-full border-2 border-[#E6C768]/40 bg-[#0F1C2E] text-sm font-bold text-[#E6C768] shadow-lg">
                  {index + 1}
                </div>
                <div className="pt-6 text-center">
                  <h3 className="text-sm font-bold text-white sm:text-base">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-xs leading-6 text-white/65 sm:text-sm">
                    {step.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PLB */}
      <section className="border-t border-[#E6C768]/15 bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Benefit Illustration
            </p>
            <h2
              className="mt-3 text-3xl font-black sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Indicative Purchase-Linked Benefit (PLB)
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              Customer may receive a purchase-linked benefit as determined by
              the board of partners within the permissible and approved
              framework.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.65, delay: 0.08 }}
            className="mx-auto mt-12 max-w-3xl overflow-hidden rounded-[1.9rem] border border-white/10 bg-white/10 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.16)]"
          >
            <div className="grid grid-cols-2 bg-[#CFAE4A] px-6 py-4 text-sm font-bold text-[#0F1C2E]">
              <div>Purchase Amount</div>
              <div className="text-right">Indicative PLB</div>
            </div>

            {plbRows.map((row, index) => (
              <div
                key={row.range}
                className={`grid grid-cols-2 px-6 py-4 text-sm sm:text-base ${
                  index % 2 === 0 ? "bg-white/5" : "bg-white/10"
                }`}
              >
                <div className="text-white/85">{row.range}</div>
                <div className="text-right font-semibold text-[#E6C768]">
                  {row.benefit}
                </div>
              </div>
            ))}

            <div className="border-t border-white/10 px-6 py-4 text-xs text-white/55 sm:text-sm">
              Benefit ratios are indicative and remain subject to board-approved
              policy updates.
            </div>
          </motion.div>
        </div>
      </section>

      {/* EARLY POLICY */}
      <section className="bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main grid items-center gap-10 lg:grid-cols-[1.4fr_0.8fr]">
          <motion.div {...fadeLeft}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Policy Note
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Early Purchase Policy
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-500 sm:text-base sm:leading-8">
              Gold purchase within the initial participation period may be
              treated under a separate policy view, subject to written
              conditions, scheme structure, and customer acknowledgement.
            </p>
          </motion.div>

          <motion.div
            {...fadeRight}
            whileHover={{ y: -6 }}
            className="rounded-[1.9rem] border border-white/60 bg-white/65 p-8 text-center backdrop-blur-xl shadow-[0_20px_60px_rgba(15,28,46,0.08)]"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
              <Coins size={28} />
            </div>
            <div className="mt-5 text-5xl font-black text-[#CFAE4A]">10%</div>
            <p className="mt-3 text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
              Max Early Adjustment
            </p>
          </motion.div>
        </div>
      </section>

      {/* DELIVERY */}
      <section className="bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Delivery Policy
            </p>
            <h2
              className="mt-3 text-3xl font-black sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Gold Delivery & Buyback Policy
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {deliveryPolicies.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: index % 2 === 0 ? -18 : 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`rounded-[1.45rem] border p-5 text-sm leading-7 backdrop-blur-xl sm:text-base ${
                  index % 2 === 0
                    ? "border-white/10 bg-white/10 text-white/80"
                    : "border-[#E6C768]/20 bg-[#2A3A52]/70 text-white/80"
                }`}
              >
                <span className="mr-3 inline-flex translate-y-[2px] text-[#E6C768]">
                  <CheckCircle2 size={18} />
                </span>
                {item}
              </motion.div>
            ))}
          </div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-8 text-xs text-white/45"
          >
            All buyback and delivery terms are governed by written covenant and
            applicable policy notes.
          </motion.p>
        </div>
      </section>

      {/* EXIT */}
      <section className="bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Exit Policy
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Cooling-Off & Exit Option
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {coolingOffCards.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -6 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className={`rounded-[1.7rem] border p-6 backdrop-blur-xl shadow-[0_18px_55px_rgba(15,28,46,0.07)] ${
                  index % 2 === 0
                    ? "border-white/60 bg-white/65"
                    : "border-[#E6C768]/20 bg-[#fff7df]/60"
                }`}
              >
                <div className="inline-flex rounded-xl bg-[#CFAE4A] px-3 py-1.5 text-xs font-bold text-[#0F1C2E]">
                  {item.number}
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F1C2E] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-500">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <p className="mt-8 text-center text-xs text-slate-400">
            Cooling-off and exit requests remain subject to covenant terms and
            verification.
          </p>
        </div>
      </section>

      {/* COMPLIANCE */}
      <section className="bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="container-main text-center">
          <motion.div {...fadeUp}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#E6C768]">
              Compliance Framework
            </p>
            <h2
              className="mt-3 text-3xl font-black sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Regulatory Compliance
            </h2>
            <p className="mx-auto mt-5 max-w-3xl text-sm leading-7 text-white/70 sm:text-base sm:leading-8">
              This scheme operates within the following statutory, consumer, and
              internal governance references.
            </p>
          </motion.div>

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            {complianceBadges.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className={`rounded-xl border px-4 py-2 text-xs font-medium backdrop-blur-xl sm:text-sm ${
                  index % 2 === 0
                    ? "border-white/10 bg-white/10 text-white/85"
                    : "border-[#E6C768]/25 bg-[#2A3A52]/70 text-[#E6C768]"
                }`}
              >
                {item}
              </motion.div>
            ))}
          </div>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mx-auto mt-10 max-w-2xl rounded-[1.7rem] border border-white/10 bg-white/10 px-6 py-5 text-sm leading-7 text-white/80 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,0.14)]"
          >
            The firm does not assure guaranteed profits and does not operate as
            a financial deposit model.
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#CFAE4A] py-16 text-[#0F1C2E] sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_45%)]" />
        <div className="container-main relative text-center">
          <motion.p
            {...fadeUp}
            className="text-xs font-semibold uppercase tracking-[0.3em] text-[#0F1C2E]/75"
          >
            Get Started
          </motion.p>

          <motion.h2
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.06 }}
            className="mx-auto mt-3 max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-5xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Plan Your Gold Purchase with Confidence.
          </motion.h2>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap"
          >
            <a
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#0F1C2E] px-7 py-3.5 text-sm font-semibold text-white transition hover:scale-[1.02]"
            >
              Join via Referral
              <ArrowRight size={16} />
            </a>
            <a
              href="/contact"
              className="inline-flex items-center justify-center rounded-2xl border border-[#0F1C2E]/20 bg-white/30 px-7 py-3.5 text-sm font-semibold text-[#0F1C2E] backdrop-blur-xl transition hover:bg-white/40"
            >
              Download Covenant
            </a>
          </motion.div>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.18 }}
            className="mt-5 text-xs text-[#0F1C2E]/75"
          >
            Transparent gold participation starts with clear written policy.
          </motion.p>
        </div>
      </section>
    </>
  );
}