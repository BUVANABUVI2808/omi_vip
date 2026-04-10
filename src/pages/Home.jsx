

import { motion } from "motion/react";
import heroGoldImg from "../assets/home/hero-gold.png";
import networkImg from "../assets/home/gold-network.png";
import {
  ShieldCheck,
  Clock3,
  Search,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  BadgeCheck,
} from "lucide-react";
import {
  IconUserPlus,
  IconWallet,
  IconSparkles,
  IconTrendingUp,
  IconShoppingBagCheck,
} from "@tabler/icons-react";

const heroBadges = [
  "LLP Registered",
  "GST Compliant",
  "BIS Hallmarked",
  "Direct Selling Rules 2021 Compliant",
];

const howItWorks = [
  {
    no: "01",
    title: "Get Referred",
    text: "Join through an existing Promotor as per direct selling guidelines.",
    icon: IconUserPlus,
  },
  {
    no: "02",
    title: "Make Purchase Advance",
    text: "Remit ₹1,00,000 or more toward future gold purchase.",
    icon: IconWallet,
  },
  {
    no: "03",
    title: "Earn Loyalty Benefit",
    text: "Receive discretionary monthly loyalty bonus linked to firm performance.",
    icon: IconSparkles,
  },
  {
    no: "04",
    title: "Grow Business Volume",
    text: "Refer customers and earn product-based incentives.",
    icon: IconTrendingUp,
  },
  {
    no: "05",
    title: "Redeem or Buyback",
    text: "Purchase gold ornaments or opt for buyback as per terms.",
    icon: IconShoppingBagCheck,
  },
];

const plbRows = [
  { advance: "₹1,00,000 – ₹3,00,000", value: "18%" },
  { advance: "₹3,00,000 – ₹6,00,000", value: "20%" },
  { advance: "₹6,00,000 – ₹10,00,000", value: "22%" },
  { advance: "Above ₹10,00,000", value: "24%", highlight: true },
];

const deliveryItems = [
  "9 Carat Gold Ornaments",
  "22 Carat Gold Coins",
  "BIS Hallmarked Certification",
  "Transparent Making Charges",
  "Secure & Insured Delivery",
];

const complianceItems = [
  "Consumer Protection (Direct Selling) Rules, 2021",
  "Kerala State Direct Selling Guidelines, 2024",
  "LLP Act, 2008",
  "GST Regulations",
  "BUDS Act, 2019",
];

const grievanceTimeline = [
  "Acknowledgement → Within 48 Hours",
  "Preliminary Review → 5 Working Days",
  "Resolution → 30 Days",
];

const grievanceIcons = [Clock3, Search, CheckCircle2];

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

const fadeLeft = {
  initial: { opacity: 0, x: -30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

const fadeRight = {
  initial: { opacity: 0, x: 30 },
  whileInView: { opacity: 1, x: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: "easeOut" },
};

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        id="home"
        className="relative isolate overflow-hidden bg-[#0F1C2E] text-white"
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(230,199,104,0.18),transparent_25%),radial-gradient(circle_at_top_right,rgba(207,174,74,0.14),transparent_28%),linear-gradient(180deg,#0F1C2E_0%,#13233a_45%,#0F1C2E_100%)]" />
        <div className="absolute left-[-100px] top-10 h-72 w-72 rounded-full bg-[#E6C768]/10 blur-3xl" />
        <div className="absolute right-[-120px] top-0 h-80 w-80 rounded-full bg-[#CFAE4A]/10 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-[#2A3A52]/40 blur-3xl" />

        <div className="container-main relative grid min-h-[calc(100vh-80px)] items-center gap-10 py-12 sm:py-16 lg:grid-cols-2 lg:gap-14 lg:py-20">
          <div className="order-2 lg:order-1">

   <motion.div
  initial={{ opacity: 0, y: 28 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.75, delay: 0.18, ease: "easeOut" }}
  className="mt-0 flex flex-row items-center justify-center sm:justify-start flex-wrap lg:hidden"
>  {/* PRIMARY BUTTON */}
  <motion.a
    href="https://omigavip.com/user/login" target="_blank"
    whileHover={{
      scale: 1.08,
      boxShadow: "0px 0px 30px rgba(230, 199, 104, 0.9)",
    }}
    whileTap={{ scale: 0.95 }}
    animate={{
      boxShadow: [
        "0px 0px 0px rgba(230, 199, 104, 0)",
        "0px 0px 25px rgba(230, 199, 104, 0.6)",
        "0px 0px 0px rgba(230, 199, 104, 0)",
      ],
    }}
    transition={{
      duration: 2,
      repeat: Infinity,
      ease: "easeInOut",
    }}
    className="relative inline-flex items-center gap-2 rounded-2xl
               bg-gradient-to-r from-[#CFAE4A] to-[#E6C768]
               px-8 py-4 text-sm font-bold text-[#0F1C2E]
               shadow-[0_15px_40px_rgba(207,174,74,0.35)]
               overflow-hidden"
  >
    Get In Touch With Us

    <motion.span
      animate={{ x: [0, 6, 0] }}
      transition={{ duration: 1.2, repeat: Infinity }}
    >
      <ArrowRight size={18} />
    </motion.span>

    {/* shimmer */}
    <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)] opacity-0 hover:opacity-100 transition duration-700" />
  </motion.a>

  {/* SECONDARY BUTTON */}
  {/* <motion.a
    href="/login"
    whileHover={{ scale: 1.05, y: -2 }}
    whileTap={{ scale: 0.95 }}
    className="inline-flex items-center gap-2 rounded-2xl
               border border-white/20 bg-white/10 backdrop-blur-xl
               px-8 py-4 text-sm font-semibold text-white
               shadow-[0_10px_30px_rgba(0,0,0,0.25)]
               transition hover:bg-white/20 hover:border-[#E6C768]/40"
  >
    Login

    <motion.span
      animate={{ x: [0, 4, 0] }}
      transition={{ duration: 1.5, repeat: Infinity }}
    >
      <ArrowRight size={16} />
    </motion.span>
  </motion.a> */}
</motion.div>


            <motion.h5
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.05, ease: "easeOut" }}
              className="mt-5 max-w-3xl text-4xl font-black leading-[1.03] text-white sm:text-5xl md:text-6xl xl:text-[72px]"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Gold That Rewards

              You. Loyalty That

              Grows With You.
            </motion.h5>

            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.12, ease: "easeOut" }}
              className="mt-5 max-w-2xl text-sm leading-7 text-white/75 sm:text-base sm:leading-8 md:text-lg"
            >
              Join a transparent gold purchase loyalty program backed by
              statutory compliance, BIS-hallmarked products, and ethical direct
              selling practices.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.18, ease: "easeOut" }}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap"
            >
              <motion.a
              href="https://omigavip.com/user/login" target="_blank"
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                // href="/join-referral"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-[#CFAE4A] px-6 py-3.5 text-sm font-semibold text-[#0F1C2E] shadow-[0_12px_35px_rgba(207,174,74,0.28)] transition hover:bg-[#E6C768]"
              >
                Join via Referral
                 <motion.span
      animate={{ x: [0, 6, 0] }}
      transition={{ duration: 1.2, repeat: Infinity }}
    >
      <ArrowRight size={18} />
    </motion.span>

    {/* shimmer */}
    <span className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.4),transparent)] opacity-0 hover:opacity-100 transition duration-700" />
  
              </motion.a>

              <motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              href="https://omigavip.com/user/login" target="_blank"
                className="inline-flex items-center justify-center rounded-2xl border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.15)] transition hover:bg-white/15"
              >
                Become a Promotor
              </motion.a>

              {/* <motion.a
                whileHover={{ x: 5 }}
                href="/login"
                className="inline-flex items-center justify-center rounded-2xl px-3 py-3 text-sm font-semibold text-[#E6C768] transition hover:text-white"
              >
                Customer Login →
              </motion.a> */}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.24, ease: "easeOut" }}
              className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2"
            >
              {heroBadges.map((item) => (
                <motion.div
                  key={item}
                  whileHover={{ y: -2 }}
                  className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 px-4 py-3 text-sm text-white/90 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
                >
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#E6C768]/50 bg-[#E6C768]/10 text-[#E6C768]">
                    <BadgeCheck size={16} />
                  </span>
                  <span>{item}</span>
                </motion.div>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.3, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-xs leading-6 text-white/50 sm:text-sm"
            >
              This is a gold purchase engagement program and not a deposit or
              investment scheme.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: "easeOut" }}
            className="order-1 mx-auto w-full max-w-xl lg:order-2 lg:max-w-none"
          >
            <div className="relative rounded-[2rem] border border-white/10 bg-white/10 p-3 backdrop-blur-2xl shadow-[0_30px_80px_rgba(0,0,0,0.28)]">
              <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-white/10 via-transparent to-[#E6C768]/10" />
              <img
                src={heroGoldImg}
                alt="Gold bars and coins"
                className="relative h-[260px] w-full rounded-[1.6rem] object-cover sm:h-[340px] md:h-[420px] lg:h-[520px]"
              />

              <div className="absolute bottom-6 left-6 right-6 rounded-[1.4rem] border border-white/10 bg-[#0F1C2E]/45 p-4 backdrop-blur-xl shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div>
                    <p className="text-lg font-black text-[#E6C768] sm:text-2xl">
                      BIS
                    </p>
                    <p className="mt-1 text-[11px] text-white/65 sm:text-xs">
                      Hallmarked
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-black text-[#E6C768] sm:text-2xl">
                      LLP
                    </p>
                    <p className="mt-1 text-[11px] text-white/65 sm:text-xs">
                      Registered
                    </p>
                  </div>
                  <div>
                    <p className="text-lg font-black text-[#E6C768] sm:text-2xl">
                      GST
                    </p>
                    <p className="mt-1 text-[11px] text-white/65 sm:text-xs">
                      Compliant
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(207,174,74,0.08),transparent_24%),radial-gradient(circle_at_bottom_right,rgba(42,58,82,0.08),transparent_28%)]" />
        <div className="container-main relative">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CFAE4A]">
              Scheme Process
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight text-[#0F1C2E] md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              How the Gold Purchase Loyalty Scheme Works
            </h2>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-5">
            {howItWorks.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.no}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.55,
                    delay: index * 0.06,
                    ease: "easeOut",
                  }}
                  className={`group relative rounded-[1.75rem] border border-white/50 bg-white/55 p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,28,46,0.08)] ${
                    index % 2 === 0 ? "xl:translate-y-0" : "xl:translate-y-10"
                  }`}
                >
                  <div className="absolute inset-0 rounded-[1.75rem] bg-gradient-to-br from-white/50 to-[#E6C768]/10 opacity-80" />
                  <div className="relative">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-black tracking-[0.18em] text-[#CFAE4A]">
                        {item.no}
                      </span>
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CFAE4A]/20 bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                        <Icon size={26} strokeWidth={1.8} />
                      </div>
                    </div>

                    <h3 className="mt-6 text-xl font-bold leading-tight text-[#0F1C2E] sm:text-2xl">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-slate-600">
                      {item.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* PLB */}
      <section className="relative overflow-hidden bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.14),transparent_24%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
        <div className="container-main grid items-center gap-10 lg:grid-cols-2">
          <motion.div {...fadeLeft}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E6C768]">
              Benefit Structure
            </p>
            <h2
              className="mt-3 max-w-md text-3xl font-black leading-tight text-white sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Purchase-Linked Benefit (PLB)
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-white/75 sm:text-lg sm:leading-9">
              Customers who remit purchase advances may receive a
              Purchase-Linked Benefit (PLB) determined by the Board of Partners,
              based on business performance and customer engagement.
            </p>

            <div className="mt-8 rounded-[1.4rem] border border-[#E6C768]/25 bg-white/10 p-5 text-sm leading-7 text-[#E6C768] backdrop-blur-xl shadow-[0_15px_40px_rgba(0,0,0,0.16)]">
              Note: PLB is discretionary and not a fixed return. The percentages
              are indicative.
            </div>
          </motion.div>

          <motion.div
            {...fadeRight}
            whileHover={{ y: -6 }}
            className="rounded-[2rem] border border-white/10 bg-white/10 p-5 backdrop-blur-2xl shadow-[0_30px_70px_rgba(0,0,0,0.24)] sm:p-6"
          >
            <div className="grid grid-cols-[1fr_auto] gap-3 border-b border-white/10 pb-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#E6C768] sm:text-xs">
              <span>Purchase Advance</span>
              <span>Indicative PLB</span>
            </div>

            <div className="mt-2">
              {plbRows.map((row, index) => (
                <motion.div
                  key={row.advance}
                  initial={{ opacity: 0, x: 18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.06 }}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-white/10 py-4 last:border-b-0 sm:py-5"
                >
                  <span className="text-sm text-white/85 sm:text-base md:text-lg">
                    {row.advance}
                  </span>
                  <span
                    className={`rounded-xl px-3 py-1 text-xl font-black sm:text-2xl ${
                      row.highlight
                        ? "bg-[#E6C768] text-[#0F1C2E]"
                        : "text-white"
                    }`}
                  >
                    {row.value}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* NETWORK */}
      <section className="relative overflow-hidden bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main grid items-center gap-12 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -6 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: "easeOut" }}
            className="overflow-hidden rounded-[2rem] border border-white/60 bg-white/50 p-3 backdrop-blur-xl shadow-[0_24px_70px_rgba(15,28,46,0.08)]"
          >
            <img
              src={networkImg}
              alt="Gold commerce network"
              className="h-full w-full rounded-[1.5rem] object-cover transition duration-500 hover:scale-105"
            />
          </motion.div>

          <motion.div {...fadeRight}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CFAE4A]">
              Promotor Growth
            </p>
            <h2
              className="mt-3 max-w-xl text-3xl font-black leading-tight text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Build Your Gold Commerce Network
            </h2>

            <p className="mt-5 max-w-xl text-base leading-8 text-slate-600 sm:text-lg sm:leading-9">
              Promotors earn commissions through genuine gold product sales and
              customer purchase advances — structured across multiple levels and
              governed by statutory compliance.
            </p>

            <div className="mt-8 rounded-[1.5rem] border border-white/60 bg-white/60 p-6 backdrop-blur-xl shadow-[0_20px_60px_rgba(15,28,46,0.08)]">
              <h3 className="text-xl font-bold leading-snug text-[#0F1C2E] sm:text-2xl">
                Example: ₹1,00,000 mobilized → ₹5,000 direct commission
              </h3>
              <p className="mt-3 text-sm text-slate-500 sm:text-base">
                Multi-level incentives extend up to 11 levels.
              </p>
            </div>

            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://omigavip.com/user/login" target="_blank"
              className="mt-8 inline-flex items-center gap-2 rounded-2xl bg-[#CFAE4A] px-7 py-4 text-sm font-semibold text-[#0F1C2E] shadow-[0_12px_35px_rgba(207,174,74,0.25)] transition hover:bg-[#E6C768]"
            >
              Apply to Become a Promotor
              <ArrowRight size={16} />
            </motion.a>
          </motion.div>
        </div>
      </section>

      {/* DELIVERY */}
      <section className="bg-[#0F1C2E] py-16 text-white sm:py-20">
        <div className="container-main rounded-[2rem] border border-white/10 bg-white/10 px-5 py-10 backdrop-blur-2xl shadow-[0_24px_70px_rgba(0,0,0,0.18)] sm:px-8 md:px-12 md:py-12">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#E6C768]">
              Assured Product Delivery
            </p>
            <h2
              className="mt-3 text-3xl font-black text-white md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Real Gold. Real Delivery.
            </h2>
          </motion.div>

          <div className="mx-auto mt-10 grid max-w-4xl gap-4 md:grid-cols-2">
            {deliveryItems.map((item, index) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -4 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.05 }}
                className="flex items-center gap-4 rounded-[1.4rem] border border-white/10 bg-white/10 px-5 py-4 backdrop-blur-xl shadow-[0_12px_40px_rgba(0,0,0,0.12)]"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#E6C768]/40 bg-[#E6C768]/10 text-[#E6C768]">
                  <CheckCircle2 size={18} />
                </span>
                <span className="text-sm font-semibold text-white/90 sm:text-base">
                  {item}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPLIANCE + GRIEVANCE */}
      <section className="bg-[#F7F8FA] py-16 text-slate-900 sm:py-20">
        <div className="container-main grid items-start gap-12 lg:grid-cols-2">
          <motion.div {...fadeLeft}>
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#CFAE4A]">
              Legal Foundation
            </p>
            <h2
              className="mt-3 text-3xl font-black leading-tight text-[#0F1C2E] sm:text-4xl md:text-5xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Built on Regulatory Compliance
            </h2>

            <p className="mt-5 text-base text-slate-500 sm:text-lg">
              Fully compliant with:
            </p>

            <div className="mt-8 space-y-4">
              {complianceItems.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: -18 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  whileHover={{ x: 4 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-start gap-4 rounded-[1.35rem] border border-white/60 bg-white/60 px-5 py-4 backdrop-blur-xl shadow-[0_14px_40px_rgba(15,28,46,0.06)]"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                    <ShieldCheck size={20} strokeWidth={2.2} />
                  </span>

                  <span className="pt-1 text-sm leading-7 text-slate-700 sm:text-base">
                    {item}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            {...fadeRight}
            whileHover={{ y: -6 }}
            className="rounded-[2rem] border border-white/60 bg-white/60 p-6 backdrop-blur-2xl shadow-[0_20px_60px_rgba(15,28,46,0.08)] sm:p-8"
          >
            <h3
              className="text-2xl font-bold text-[#0F1C2E] sm:text-3xl"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Grievance Timeline
            </h3>

            <div className="mt-8 space-y-5">
              {grievanceTimeline.map((item, index) => {
                const Icon = grievanceIcons[index];

                return (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: 18 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.05 }}
                    className="flex items-center gap-4"
                  >
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0F1C2E] text-[#E6C768] shadow-lg">
                      <Icon size={22} strokeWidth={2.2} />
                    </div>

                    <div className="flex-1 rounded-[1.2rem] border border-[#E6C768]/20 bg-[#F9FAFB] px-4 py-4 text-sm font-semibold text-slate-700 shadow-sm sm:px-5 sm:py-5 sm:text-base">
                      {item}
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden bg-[#CFAE4A] py-16 text-[#0F1C2E] sm:py-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.18),transparent_45%)]" />
        <div className="container-main relative text-center">
          <motion.h2
            {...fadeUp}
            className="mx-auto max-w-4xl text-3xl font-black leading-tight sm:text-4xl md:text-6xl"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Secure Gold with Transparency and Trust.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55, delay: 0.06 }}
            className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-[#0F1C2E]/80 sm:text-base"
          >
            Join a premium gold loyalty platform designed with trust,
            compliance, and real product delivery at its core.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4"
          >
            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://omigavip.com/user/login" target="_blank"
              className="rounded-2xl bg-[#0F1C2E] px-8 py-4 text-sm font-semibold text-white shadow-[0_12px_35px_rgba(15,28,46,0.24)] transition hover:bg-[#16263c]"
            >
              Join via Referral
            </motion.a>

            <motion.a
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              href="https://omigavip.com/user/login" target="_blank"
              className="rounded-2xl border border-[#0F1C2E]/20 bg-white/30 px-8 py-4 text-sm font-semibold text-[#0F1C2E] backdrop-blur-xl transition hover:bg-white/40"
            >
              Become a Promotor
            </motion.a>
          </motion.div>
        </div>
      </section>
    </>
  );
}