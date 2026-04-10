// import { useState } from "react";
// import { motion, AnimatePresence } from "motion/react";

// const legalItems = [
//   {
//     title: "Customer Covenant",
//     content:
//       "Our primary agreement outlining the rights, responsibilities, and protections afforded to every customer engaging with OMIGA VIP’s platform and services. We prioritize your data security, purchase authenticity, and seamless experience.",
//     button: "Download PDF",
//   },
//   {
//     title: "Promotor Agreement",
//     content:
//       "A clearly documented agreement governing promotor participation, conduct expectations, operational limitations, and compliance-led responsibilities within the organization.",
//     button: "Download PDF",
//   },
//   {
//     title: "Franchise Agreement",
//     content:
//       "The official franchise agreement defining operational rights, territory structure, compliance obligations, branding permissions, and investment-linked responsibilities.",
//     button: "Download PDF",
//   },
//   {
//     title: "Grievance Redressal Process",
//     content:
//       "A transparent, step-based grievance handling framework designed to ensure customer concerns are addressed quickly, fairly, and with documented accountability.",
//     button: "View Process",
//   },
//   {
//     title: "Refund Policy",
//     content:
//       "Our refund and cancellation structure explains applicable conditions, timelines, deductions where relevant, and customer communication procedures.",
//     button: "Download PDF",
//   },
//   {
//     title: "Compliance Certifications",
//     content:
//       "Key regulatory and internal certification references demonstrating our commitment to lawful commerce, structured governance, and transparent business operations.",
//     button: "View Details",
//   },
//   {
//     title: "Statutory Disclosures",
//     content:
//       "A collection of statutory declarations, legal references, operational disclosures, and public-facing compliance statements relevant to OMIGA VIP’s framework.",
//     button: "View Details",
//   },
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 24 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.6, ease: "easeOut" },
// };

// export default function Legal() {
//   const [openIndex, setOpenIndex] = useState(0);

//   return (
//     <section className="bg-[#eef3f4] py-20 text-slate-900 sm:py-24">
//       <div className="container-main">
//         <motion.div {...fadeUp} className="mx-auto max-w-4xl text-center">
//           <h1
//             className="text-4xl font-black md:text-6xl"
//             style={{ fontFamily: "Playfair Display, serif" }}
//           >
//             Legal & Compliance
//           </h1>
//           <p className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-slate-400 sm:text-base">
//             We operate with complete transparency. Review our core agreements,
//             policies, and statutory disclosures ensuring a secure environment
//             for all stakeholders.
//           </p>
//         </motion.div>

//         <div className="mx-auto mt-16 max-w-5xl space-y-4">
//           {legalItems.map((item, index) => {
//             const isOpen = openIndex === index;

//             return (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 16 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.4, delay: index * 0.04 }}
//                 className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
//               >
//                 <button
//                   onClick={() => setOpenIndex(isOpen ? -1 : index)}
//                   className="flex w-full items-center justify-between px-6 py-6 text-left"
//                 >
//                   <span className="text-xl font-bold text-slate-800">
//                     {item.title}
//                   </span>
//                   <span className="text-2xl text-slate-400">
//                     {isOpen ? "⌃" : "⌄"}
//                   </span>
//                 </button>

//                 <AnimatePresence initial={false}>
//                   {isOpen && (
//                     <motion.div
//                       initial={{ height: 0, opacity: 0 }}
//                       animate={{ height: "auto", opacity: 1 }}
//                       exit={{ height: 0, opacity: 0 }}
//                       transition={{ duration: 0.35, ease: "easeInOut" }}
//                       className="overflow-hidden border-t border-slate-100"
//                     >
//                       <div className="px-6 py-6">
//                         <p className="max-w-4xl text-sm leading-8 text-slate-400 sm:text-base">
//                           {item.content}
//                         </p>

//                         <div className="mt-6">
//                           <button className="inline-flex items-center gap-2 rounded-xl bg-cyan-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-cyan-400">
//                             📄 {item.button}
//                           </button>
//                         </div>
//                       </div>
//                     </motion.div>
//                   )}
//                 </AnimatePresence>
//               </motion.div>
//             );
//           })}
//         </div>
//       </div>
//     </section>
//   );
// }


import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Sparkles,
  FileText,
  ShieldCheck,
  BadgeCheck,
  Scale,
  ScrollText,
  ChevronDown,
  ChevronUp,
  Download,
  Eye,
} from "lucide-react";

const legalItems = [
  {
    title: "Customer Covenant",
    content:
      "Our primary agreement outlining the rights, responsibilities, and protections afforded to every customer engaging with OMIGA VIP’s platform and services. We prioritize your data security, purchase authenticity, and seamless experience.",
    button: "Download PDF",
    icon: FileText,
  },
  {
    title: "Promotor Agreement",
    content:
      "A clearly documented agreement governing promotor participation, conduct expectations, operational limitations, and compliance-led responsibilities within the organization.",
    button: "Download PDF",
    icon: BadgeCheck,
  },
  {
    title: "Franchise Agreement",
    content:
      "The official franchise agreement defining operational rights, territory structure, compliance obligations, branding permissions, and investment-linked responsibilities.",
    button: "Download PDF",
    icon: Scale,
  },
  {
    title: "Grievance Redressal Process",
    content:
      "A transparent, step-based grievance handling framework designed to ensure customer concerns are addressed quickly, fairly, and with documented accountability.",
    button: "View Process",
    icon: ShieldCheck,
  },
  {
    title: "Refund Policy",
    content:
      "Our refund and cancellation structure explains applicable conditions, timelines, deductions where relevant, and customer communication procedures.",
    button: "Download PDF",
    icon: ScrollText,
  },
  {
    title: "Compliance Certifications",
    content:
      "Key regulatory and internal certification references demonstrating our commitment to lawful commerce, structured governance, and transparent business operations.",
    button: "View Details",
    icon: BadgeCheck,
  },
  {
    title: "Statutory Disclosures",
    content:
      "A collection of statutory declarations, legal references, operational disclosures, and public-facing compliance statements relevant to OMIGA VIP’s framework.",
    button: "View Details",
    icon: FileText,
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function Legal() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <>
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
            Legal & Compliance
          </motion.div>

          <motion.h1
            {...fadeUp}
            transition={{ duration: 0.65, delay: 0.06 }}
            className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Legal & Compliance
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.65, delay: 0.12 }}
            className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/70 sm:text-base sm:leading-8 md:text-lg"
          >
            We operate with transparency and documented governance. Review our
            agreements, policy references, and statutory disclosures designed to
            support secure customer participation.
          </motion.p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Documents & Policy Access
            </p>
            <h2
              className="mt-3 text-3xl font-black text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Review Core Agreements and Disclosures
            </h2>
          </motion.div>

          <div className="mx-auto mt-14 max-w-5xl space-y-4">
            {legalItems.map((item, index) => {
              const isOpen = openIndex === index;
              const Icon = item.icon;
              const isDownload = item.button.toLowerCase().includes("download");

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.04 }}
                  className={`overflow-hidden rounded-[1.7rem] border backdrop-blur-xl shadow-[0_18px_55px_rgba(15,28,46,0.07)] ${
                    index % 2 === 0
                      ? "border-white/60 bg-white/65"
                      : "border-[#E6C768]/20 bg-[#fff7df]/60"
                  }`}
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : index)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6 sm:py-6"
                  >
                    <div className="flex min-w-0 items-center gap-4">
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                        <Icon size={20} />
                      </div>
                      <span className="text-lg font-bold text-[#0F1C2E] sm:text-xl">
                        {item.title}
                      </span>
                    </div>

                    <span className="shrink-0 text-[#CFAE4A]">
                      {isOpen ? <ChevronUp size={24} /> : <ChevronDown size={24} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeInOut" }}
                        className="overflow-hidden border-t border-slate-200/60"
                      >
                        <div className="px-5 py-6 sm:px-6">
                          <p className="max-w-4xl text-sm leading-8 text-slate-500 sm:text-base">
                            {item.content}
                          </p>

                          <div className="mt-6">
                            <button className="inline-flex items-center gap-2 rounded-2xl bg-[#CFAE4A] px-5 py-3 text-sm font-semibold text-[#0F1C2E] transition hover:scale-[1.02]">
                              {isDownload ? <Download size={16} /> : <Eye size={16} />}
                              {item.button}
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}