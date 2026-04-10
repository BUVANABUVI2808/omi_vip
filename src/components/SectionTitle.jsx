// import { motion } from "motion/react";

// export default function SectionTitle({ badge, title, text }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 26 }}
//       whileInView={{ opacity: 1, y: 0 }}
//       viewport={{ once: true, amount: 0.25 }}
//       transition={{ duration: 0.6 }}
//       className="mx-auto mb-14 max-w-3xl text-center"
//     >
//       <span className="inline-flex rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-cyan-200">
//         {badge}
//       </span>
//       <h2 className="mt-5 text-3xl font-black leading-tight md:text-5xl">
//         {title}
//       </h2>
//       <p className="mt-5 text-base leading-8 text-white/65 md:text-lg">
//         {text}
//       </p>
//     </motion.div>
//   );
// }

import { motion } from "motion/react";

export default function SectionTitle({ badge, title, text }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 26 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6 }}
      className="mx-auto mb-10 max-w-3xl px-4 text-center sm:mb-14"
    >
      <span className="inline-flex rounded-full border border-[#E6C768]/25 bg-white/10 px-4 py-1.5 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.28em] text-[#E6C768] backdrop-blur-md">
        {badge}
      </span>

      <h2 className="mt-4 text-3xl font-black leading-tight text-white sm:mt-5 md:text-5xl">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-white/70 sm:text-base sm:leading-8 md:text-lg">
        {text}
      </p>
    </motion.div>
  );
}