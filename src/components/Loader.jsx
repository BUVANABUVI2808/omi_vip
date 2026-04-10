// import { motion } from "motion/react";

// export default function Loader() {
//   const dots = [0, 1, 2];

//   return (
//     <motion.div
//       className="fixed inset-0 z-[999] flex items-center justify-center overflow-hidden bg-[#050b16]"
//       initial={{ opacity: 1 }}
//       exit={{ opacity: 0, transition: { duration: 0.55 } }}
//     >
//       <div className="absolute inset-0">
//         <motion.div
//           className="absolute left-1/2 top-1/2 h-[24rem] w-[24rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/20 blur-3xl"
//           animate={{ scale: [1, 1.15, 1], opacity: [0.45, 0.8, 0.45] }}
//           transition={{ duration: 2.4, repeat: Infinity, ease: "easeInOut" }}
//         />
//         <motion.div
//           className="absolute left-1/2 top-1/2 h-[14rem] w-[14rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-300/30"
//           animate={{ rotate: 360 }}
//           transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
//         />
//         <motion.div
//           className="absolute left-1/2 top-1/2 h-[19rem] w-[19rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-400/20"
//           animate={{ rotate: -360 }}
//           transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
//         />
//       </div>

//       <div className="relative z-10 flex flex-col items-center gap-5">
//         <motion.h1
//           className="text-4xl font-black tracking-[0.35em] text-white md:text-6xl"
//           initial={{ opacity: 0, y: 18 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.7 }}
//         >
//           OMIGA
//         </motion.h1>

//         <motion.div
//           className="h-[2px] w-44 overflow-hidden rounded-full bg-white/10"
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//         >
//           <motion.div
//             className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-cyan-400 to-violet-400"
//             initial={{ x: "-100%" }}
//             animate={{ x: "100%" }}
//             transition={{ duration: 1.3, repeat: Infinity, ease: "easeInOut" }}
//           />
//         </motion.div>

//         <div className="flex items-center gap-2">
//           {dots.map((dot, index) => (
//             <motion.span
//               key={dot}
//               className="h-2.5 w-2.5 rounded-full bg-cyan-300"
//               animate={{ y: [0, -10, 0], opacity: [0.4, 1, 0.4] }}
//               transition={{
//                 duration: 0.9,
//                 repeat: Infinity,
//                 delay: index * 0.15,
//               }}
//             />
//           ))}
//         </div>

//         <p className="text-sm tracking-[0.3em] text-white/60 uppercase">
//           premium digital experience
//         </p>
//       </div>
//     </motion.div>
//   );
// }

import { motion } from "motion/react";

function GoldStackGraphic() {
  return (
    <svg
      viewBox="0 0 520 420"
      xmlns="http://www.w3.org/2000/svg"
      className="h-[260px] w-[320px] sm:h-[320px] sm:w-[380px] md:h-[360px] md:w-[430px]"
      fill="none"
    >
      <defs>
        <linearGradient id="goldMain" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFF4BF" />
          <stop offset="30%" stopColor="#F3D97A" />
          <stop offset="60%" stopColor="#D8B24D" />
          <stop offset="100%" stopColor="#8E6717" />
        </linearGradient>

        <linearGradient id="goldDark" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#C7962E" />
          <stop offset="100%" stopColor="#6B4B0D" />
        </linearGradient>

        <linearGradient id="goldTop" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#FFF9D8" />
          <stop offset="50%" stopColor="#E9C865" />
          <stop offset="100%" stopColor="#A7781D" />
        </linearGradient>

        <linearGradient id="shineLine" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="rgba(255,255,255,0)" />
          <stop offset="50%" stopColor="rgba(255,255,255,0.9)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>

        <filter id="goldGlow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="12" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>

        <filter id="softShadow" x="-50%" y="-50%" width="200%" height="200%">
          <feDropShadow dx="0" dy="18" stdDeviation="18" floodColor="#CFAE4A" floodOpacity="0.18" />
        </filter>
      </defs>

      {/* Floor glow */}
      <ellipse cx="260" cy="340" rx="122" ry="26" fill="#CFAE4A" opacity="0.12" />
      <ellipse cx="260" cy="345" rx="84" ry="16" fill="#E6C768" opacity="0.1" />

      {/* Bottom bar */}
      <g filter="url(#softShadow)">
        <path
          d="M124 220L284 220L356 256L196 256L124 220Z"
          fill="url(#goldTop)"
        />
        <path
          d="M196 256H356V314H196V256Z"
          fill="url(#goldMain)"
        />
        <path
          d="M124 220L196 256V314L124 278V220Z"
          fill="url(#goldDark)"
        />
        <path
          d="M214 272H322"
          stroke="rgba(255,255,255,0.25)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M150 234L206 260"
          stroke="rgba(255,255,255,0.18)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Middle bar */}
      <g filter="url(#softShadow)">
        <path
          d="M168 165L298 165L356 194L226 194L168 165Z"
          fill="url(#goldTop)"
        />
        <path
          d="M226 194H356V242H226V194Z"
          fill="url(#goldMain)"
        />
        <path
          d="M168 165L226 194V242L168 213V165Z"
          fill="url(#goldDark)"
        />
        <path
          d="M238 207H327"
          stroke="rgba(255,255,255,0.22)"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </g>

      {/* Top bar */}
      <g filter="url(#goldGlow)">
        <path
          d="M206 110L312 110L360 134L254 134L206 110Z"
          fill="url(#goldTop)"
        />
        <path
          d="M254 134H360V174H254V134Z"
          fill="url(#goldMain)"
        />
        <path
          d="M206 110L254 134V174L206 150V110Z"
          fill="url(#goldDark)"
        />
        <path
          d="M264 145H338"
          stroke="rgba(255,255,255,0.28)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <text
          x="306"
          y="161"
          textAnchor="middle"
          fill="rgba(255,255,255,0.75)"
          fontSize="14"
          fontWeight="700"
          letterSpacing="4"
        >
          VIP
        </text>
      </g>
    </svg>
  );
}

export default function Loader() {
  const particles = [
    { left: "22%", top: "26%", delay: 0 },
    { left: "72%", top: "24%", delay: 0.3 },
    { left: "30%", top: "70%", delay: 0.55 },
    { left: "78%", top: "62%", delay: 0.85 },
    { left: "50%", top: "18%", delay: 1.1 },
    { left: "58%", top: "74%", delay: 1.35 },
  ];

  return (
    <motion.div
      className="fixed inset-0 z-[999] overflow-hidden bg-[#07111F]"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0 } }}
    >
      {/* Luxury background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(230,199,104,0.14),transparent_28%),radial-gradient(circle_at_80%_18%,rgba(207,174,74,0.08),transparent_30%),radial-gradient(circle_at_50%_78%,rgba(230,199,104,0.10),transparent_34%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.02)_0%,transparent_22%,transparent_78%,rgba(255,255,255,0.02)_100%)]" />

        <motion.div
          className="absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#E6C768]/12"
          animate={{ rotate: 360 }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[20rem] w-[20rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/8"
          animate={{ rotate: -360 }}
          transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute left-1/2 top-1/2 h-[15rem] w-[15rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#CFAE4A]/12 blur-3xl"
          animate={{ scale: [1, 1.14, 1], opacity: [0.18, 0.42, 0.18] }}
          transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      {/* Particles */}
      <div className="pointer-events-none absolute inset-0">
        {particles.map((item, index) => (
          <motion.span
            key={index}
            className="absolute block h-2 w-2 rounded-full bg-[#F8E39D] shadow-[0_0_18px_rgba(248,227,157,0.8)]"
            style={{ left: item.left, top: item.top }}
            animate={{
              y: [0, -20, 0],
              x: [0, 6, 0],
              opacity: [0, 1, 0],
              scale: [0.5, 1.25, 0.5],
            }}
            transition={{
              duration: 2.4,
              repeat: Infinity,
              delay: item.delay,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center px-4 text-center">
        {/* Graphic block */}
        <motion.div
          initial={{ opacity: 0, scale: 0.88 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative"
        >
          {/* Vertical scanner line */}
          <motion.div
            className="absolute left-1/2 top-8 h-[72%] w-[3px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent via-[#FFF1AF] to-transparent opacity-70 blur-[1px]"
            animate={{ opacity: [0.25, 0.85, 0.25], scaleY: [0.85, 1.05, 0.85] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Moving light sweep */}
          <motion.div
            className="absolute left-[18%] top-[30%] h-24 w-8 rotate-[25deg] rounded-full bg-white/30 blur-md"
            animate={{ x: [0, 150, 0], opacity: [0, 0.9, 0] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          />

          {/* Gold bars with floating assembly effect */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <GoldStackGraphic />
          </motion.div>

          {/* Separate animated layers to make it feel assembled */}
          <motion.div
            className="absolute left-[20%] top-[18%] h-3 w-3 rounded-full bg-[#FFF0A5] shadow-[0_0_18px_rgba(255,240,165,0.9)]"
            animate={{ scale: [0.8, 1.4, 0.8], opacity: [0.3, 1, 0.3] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute right-[18%] top-[28%] h-2.5 w-2.5 rounded-full bg-[#E6C768] shadow-[0_0_18px_rgba(230,199,104,0.9)]"
            animate={{ scale: [1, 1.6, 1], opacity: [0.25, 1, 0.25] }}
            transition={{ duration: 1.7, repeat: Infinity, delay: 0.25, ease: "easeInOut" }}
          />
        </motion.div>

        {/* Brand text */}
        <motion.div
          className="mt-3"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <h1 className="text-[2rem] font-black tracking-[0.38em] text-white sm:text-[3rem] md:text-[3.5rem]">
            OMIGA VIP
          </h1>

          <div className="mx-auto mt-3 h-px w-36 bg-gradient-to-r from-transparent via-[#E6C768] to-transparent sm:w-52" />

          <p className="mt-4 text-[10px] uppercase tracking-[0.42em] text-[#E6C768]/90 sm:text-xs">
            crafting premium gold elegance
          </p>
        </motion.div>

        {/* Stylish loading indicator */}
        <div className="mt-8 flex items-center gap-3">
          {[0, 1, 2, 3].map((item, index) => (
            <motion.div
              key={item}
              className="relative overflow-hidden rounded-full border border-[#E6C768]/20 bg-white/5"
              style={{
                width: "18px",
                height: "54px",
              }}
              animate={{
                y: [0, -8, 0],
                scaleY: [0.9, 1.08, 0.9],
              }}
              transition={{
                duration: 1.2,
                repeat: Infinity,
                delay: index * 0.12,
                ease: "easeInOut",
              }}
            >
              <motion.div
                className="absolute bottom-0 left-0 w-full rounded-full bg-gradient-to-t from-[#8A6515] via-[#CFAE4A] to-[#FFF2AE]"
                animate={{
                  height: ["24%", "100%", "24%"],
                }}
                transition={{
                  duration: 1.2,
                  repeat: Infinity,
                  delay: index * 0.12,
                  ease: "easeInOut",
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}