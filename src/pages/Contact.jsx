// import { motion } from "motion/react";

// const contactCards = [
//   {
//     icon: "📞",
//     title: "Phone",
//     text: "+91-XXXXXXXXXX",
//   },
//   {
//     icon: "✉",
//     title: "Email",
//     text: "support@yourfirm.in",
//   },
//   {
//     icon: "◌",
//     title: "WhatsApp",
//     text: "Chat with us on WhatsApp",
//   },
//   {
//     icon: "⌖",
//     title: "Registered Office Address",
//     text: "[Full Address Here]",
//   },
// ];

// const fadeUp = {
//   initial: { opacity: 0, y: 26 },
//   whileInView: { opacity: 1, y: 0 },
//   viewport: { once: true, amount: 0.2 },
//   transition: { duration: 0.6, ease: "easeOut" },
// };

// export default function Contact() {
//   return (
//     <>
//       <section className="relative overflow-hidden bg-[#061532] py-24 text-white sm:py-28">
//         <div className="absolute inset-0 bg-[linear-gradient(90deg,#061532_0%,#07163d_40%,#0d4a63_100%)]" />
//         <div className="container-main relative text-center">
//           <motion.h1
//             {...fadeUp}
//             className="text-4xl font-black md:text-7xl"
//             style={{ fontFamily: "Playfair Display, serif" }}
//           >
//             Contact OMIGA VIP
//           </motion.h1>

//           <motion.p
//             {...fadeUp}
//             transition={{ duration: 0.6, delay: 0.08 }}
//             className="mx-auto mt-6 max-w-3xl text-base leading-9 text-white/75 sm:text-xl"
//           >
//             We are committed to transparent communication, timely grievance
//             resolution, and responsible customer service.
//           </motion.p>
//         </div>
//       </section>

//       <section className="bg-[#eef3f4] py-16 text-slate-900 sm:py-20">
//         <div className="container-main grid gap-10 lg:grid-cols-[1fr_1fr]">
//           <motion.div {...fadeUp}>
//             <h2
//               className="text-3xl font-black md:text-5xl"
//               style={{ fontFamily: "Playfair Display, serif" }}
//             >
//               Customer Support
//             </h2>

//             <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
//               Get in touch with our dedicated VIP support team. We are here to
//               assist you with any inquiries, concerns, or assistance you may
//               need.
//             </p>

//             <motion.div
//               {...fadeUp}
//               transition={{ duration: 0.65, delay: 0.08 }}
//               whileHover={{ y: -6 }}
//               className="mt-12 rounded-[1.5rem] bg-white p-8 shadow-sm"
//             >
//               <h3 className="text-2xl font-black text-slate-800">Office Hours</h3>

//               <div className="mt-8 flex items-start gap-5">
//                 <div className="flex h-14 w-14 items-center justify-center rounded-full bg-cyan-100 text-2xl text-cyan-600">
//                   🕘
//                 </div>

//                 <div>
//                   <h4 className="text-2xl font-bold text-slate-800">
//                     Monday – Saturday
//                   </h4>
//                   <p className="mt-2 text-2xl text-slate-500">9:00 AM – 6:00 PM</p>
//                   <p className="mt-4 text-lg text-slate-400">
//                     (Closed on
//                     <br />
//                     Government Holidays)
//                   </p>
//                 </div>
//               </div>
//             </motion.div>
//           </motion.div>

//           <div className="grid gap-6 sm:grid-cols-2">
//             {contactCards.map((item, index) => (
//               <motion.div
//                 key={item.title}
//                 initial={{ opacity: 0, y: 22 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 whileHover={{ y: -8 }}
//                 viewport={{ once: true }}
//                 transition={{ duration: 0.45, delay: index * 0.05 }}
//                 className="rounded-[1.5rem] bg-white p-8 shadow-sm transition hover:shadow-xl"
//               >
//                 <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan-100 text-2xl text-cyan-600">
//                   {item.icon}
//                 </div>

//                 <h3 className="mt-8 text-2xl font-black text-slate-800">
//                   {item.title}
//                 </h3>

//                 <p className="mt-4 text-xl leading-8 text-slate-500">{item.text}</p>
//               </motion.div>
//             ))}
//           </div>
//         </div>
//       </section>
//     </>
//   );
// }


import { motion } from "motion/react";
import {
  Sparkles,
  Phone,
  Mail,
  MessageCircle,
  MapPin,
  Clock3,
} from "lucide-react";

const contactCards = [
  {
    icon: Phone,
    title: "Phone",
    text: "+91-XXXXXXXXXX",
  },
  {
    icon: Mail,
    title: "Email",
    text: "support@yourfirm.in",
  },
  {
    icon: MessageCircle,
    title: "WhatsApp",
    text: "Chat with us on WhatsApp",
  },
  {
    icon: MapPin,
    title: "Registered Office Address",
    text: "[Full Address Here]",
  },
];

const fadeUp = {
  initial: { opacity: 0, y: 26 },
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

export default function Contact() {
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
            Contact OMIGA VIP
          </motion.div>

          <motion.h1
            {...fadeUp}
            className="mt-5 text-4xl font-black leading-tight sm:text-5xl md:text-6xl lg:text-7xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Contact OMIGA VIP
          </motion.h1>

          <motion.p
            {...fadeUp}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="mx-auto mt-6 max-w-3xl text-sm leading-8 text-white/75 sm:text-base sm:leading-8 md:text-lg"
          >
            We are committed to transparent communication, timely grievance
            support, and responsible customer service.
          </motion.p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_22%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative grid gap-10 lg:grid-cols-[1fr_1fr]">
          <motion.div {...fadeLeft}>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#CFAE4A]">
              Customer Support
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Reach Our Support Team
            </h2>

            <p className="mt-6 max-w-xl text-sm leading-8 text-slate-500 sm:text-base">
              Get in touch with our support team for scheme details, legal
              clarification, customer guidance, and operational assistance.
            </p>

            <motion.div
              {...fadeUp}
              transition={{ duration: 0.65, delay: 0.08 }}
              whileHover={{ y: -6 }}
              className="mt-12 rounded-[2rem] border border-white/60 bg-white/65 p-8 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,28,46,0.08)]"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                  <Clock3 size={22} />
                </div>
                <h3 className="text-2xl font-black text-[#0F1C2E] sm:text-3xl">
                  Office Hours
                </h3>
              </div>

              <div className="mt-8 flex items-start gap-5">
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#fff7df] text-[#CFAE4A] shadow-sm">
                  <Clock3 size={24} />
                </div>

                <div>
                  <h4 className="text-xl font-bold text-[#0F1C2E] sm:text-2xl">
                    Monday – Saturday
                  </h4>
                  <p className="mt-2 text-lg text-slate-500 sm:text-2xl">
                    9:00 AM – 6:00 PM
                  </p>
                  <p className="mt-4 text-base leading-7 text-slate-400 sm:text-lg">
                    Closed on
                    <br />
                    Government Holidays
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>

          <div className="grid gap-6 sm:grid-cols-2">
            {contactCards.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.05 }}
                  className={`rounded-[1.7rem] border p-7 backdrop-blur-xl shadow-[0_18px_55px_rgba(15,28,46,0.07)] ${
                    index % 2 === 0
                      ? "border-white/60 bg-white/65"
                      : "border-[#E6C768]/20 bg-[#fff7df]/60"
                  }`}
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                    <Icon size={24} />
                  </div>

                  <h3 className="mt-8 text-xl font-black text-[#0F1C2E] sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-4 text-base leading-8 text-slate-500 sm:text-lg">
                    {item.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}