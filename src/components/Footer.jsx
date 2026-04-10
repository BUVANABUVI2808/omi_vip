// import { Link } from "react-router-dom";

// export default function Footer() {
//   return (
//     <footer className="bg-[#02060d] text-white">
//       <div className="mx-auto max-w-[1600px] px-6 pb-8 pt-20 md:px-10">
//         <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
//           <div>
//             <h4 className="mb-6 text-[16px] font-semibold text-cyan-400">
//               Platform
//             </h4>
//             <div className="space-y-4 text-[15px] text-white/45">
//               <Link to="/" className="block no-underline hover:text-white">
//                 Home
//               </Link>
//               <Link to="/about" className="block no-underline hover:text-white">
//                 About
//               </Link>
//               <Link to="/scheme" className="block no-underline hover:text-white">
//                 Loyalty Scheme
//               </Link>
//               <Link to="/franchise" className="block no-underline hover:text-white">
//                 Promotor Program
//               </Link>
//             </div>
//           </div>

//           <div>
//             <h4 className="mb-6 text-[16px] font-semibold text-cyan-400">
//               Information
//             </h4>
//             <div className="space-y-4 text-[15px] text-white/45">
//               <Link to="/franchise" className="block no-underline hover:text-white">
//                 Franchise
//               </Link>
//               <Link to="/products" className="block no-underline hover:text-white">
//                 Products
//               </Link>
//               <Link to="/legal" className="block no-underline hover:text-white">
//                 Legal & Compliance
//               </Link>
//             </div>
//           </div>

//           <div>
//             <h4 className="mb-6 text-[16px] font-semibold text-cyan-400">
//               Portals
//             </h4>
//             <div className="space-y-4 text-[15px] text-white/45">
//               <a href="#" className="block no-underline hover:text-white">
//                 Customer Login
//               </a>
//               <a href="#" className="block no-underline hover:text-white">
//                 Promotor Login
//               </a>
//             </div>
//           </div>

//           <div>
//             <h4 className="mb-6 text-[16px] font-semibold text-cyan-400">
//               Contact Support
//             </h4>

//             <div className="space-y-6 text-[15px] text-white/45">
//               <div>
//                 <p className="mb-2 font-medium text-white/90">Contact Details</p>
//                 <p>support@omigavip.com</p>
//                 <p>1800-123-4567</p>
//               </div>

//               <div>
//                 <p className="mb-2 font-medium text-white/90">Grievance Officer</p>
//                 <p>grievance@omigavip.com</p>
//               </div>

//               <div>
//                 <p className="mb-2 font-medium text-white/90">Registered Office</p>
//                 <p>
//                   OMIGA VIP LLP, Business Center,
//                   <br />
//                   Kochi, Kerala, India.
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         <div className="mt-14 border-t border-white/10 pt-6">
//           <div className="flex flex-col gap-4 text-[12px] text-white/35 md:flex-row md:items-center md:justify-between">
//             <div className="flex flex-col gap-2 md:flex-row md:gap-8">
//               <p>LLP Registration Number: AAX-1234</p>
//               <p>GST Number: 32XXXXX1234X1Z5</p>
//               <p>PAN: ABCDE1234F</p>
//             </div>
//             <p>© 2026 OMIGA VIP LLP. All rights reserved.</p>
//           </div>
//         </div>
//       </div>
//     </footer>
//   );
// }

import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#0B1626] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(230,199,104,0.08),transparent_30%)]" />

      <div className="relative mx-auto max-w-[1600px] px-4 pb-8 pt-14 sm:px-6 md:pt-16 lg:px-10 lg:pt-20">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="mb-5 text-[15px] font-semibold uppercase tracking-[0.14em] text-[#E6C768]">
              Platform
            </h4>
            <div className="space-y-3 text-[14px] sm:text-[15px] text-white/70">
              <Link to="/" className="block no-underline transition hover:text-white">
                Home
              </Link>
              <Link to="/about" className="block no-underline transition hover:text-white">
                About
              </Link>
              <Link to="/scheme" className="block no-underline transition hover:text-white">
                Loyalty Scheme
              </Link>
              <Link to="/franchise" className="block no-underline transition hover:text-white">
                Promotor Program
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[15px] font-semibold uppercase tracking-[0.14em] text-[#E6C768]">
              Information
            </h4>
            <div className="space-y-3 text-[14px] sm:text-[15px] text-white/70">
              <Link to="/franchise" className="block no-underline transition hover:text-white">
                Franchise
              </Link>
              <Link to="/products" className="block no-underline transition hover:text-white">
                Products
              </Link>
              <Link to="/legal" className="block no-underline transition hover:text-white">
                Legal & Compliance
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[15px] font-semibold uppercase tracking-[0.14em] text-[#E6C768]">
              Portals
            </h4>
            <div className="space-y-3 text-[14px] sm:text-[15px] text-white/70">
              <a href="#" className="block no-underline transition hover:text-white">
                Customer Login
              </a>
              <a href="#" className="block no-underline transition hover:text-white">
                Promotor Login
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-5 text-[15px] font-semibold uppercase tracking-[0.14em] text-[#E6C768]">
              Contact Support
            </h4>

            <div className="space-y-5 text-[14px] sm:text-[15px] text-white/70">
              <div>
                <p className="mb-1.5 font-medium text-white">Contact Details</p>
                <p>support@omigavip.com</p>
                <p>1800-123-4567</p>
              </div>

              <div>
                <p className="mb-1.5 font-medium text-white">Grievance Officer</p>
                <p>grievance@omigavip.com</p>
              </div>

              <div>
                <p className="mb-1.5 font-medium text-white">Registered Office</p>
                <p>
                  OMIGA VIP LLP, Business Center,
                  <br />
                  Kochi, Kerala, India.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6">
          <div className="flex flex-col gap-3 text-[12px] text-white/45 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-col gap-2 xl:flex-row xl:gap-6">
              <p>LLP Registration Number: AAX-1234</p>
              <p>GST Number: 32XXXXX1234X1Z5</p>
              <p>PAN: ABCDE1234F</p>
            </div>
            <p>© 2026 OMIGA VIP LLP. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}