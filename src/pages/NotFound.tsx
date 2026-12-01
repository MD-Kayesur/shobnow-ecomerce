import React from "react";
import { Link } from "react-router-dom";
import { Clock3, Home, ShoppingBag } from "lucide-react";

const NotFound: React.FC = () => {
  return (
    <div className="min-h-[80vh] bg-[#fdfbf9] dark:bg-[#090D14] flex items-center justify-center px-4 sm:px-6 py-16 transition-colors duration-300">
      <div className="max-w-md w-full text-center">
        <div className="relative mx-auto mb-6 grid h-24 w-24 place-items-center rounded-full bg-pink-50 text-pink-800 dark:bg-pink-950/40 dark:text-pink-300">
          <div className="absolute inset-0 rounded-full bg-pink-500/10 blur-xl" />
          <Clock3 className="relative h-12 w-12" strokeWidth={1.8} />
        </div>

        <h1 className="text-3xl sm:text-4xl font-bold font-['Faustina'] text-gray-900 dark:text-white mb-3">
          Coming Soon
        </h1>
        <p className="text-sm text-gray-600 dark:text-gray-300 mb-8 leading-relaxed">
          This page is being prepared. We're working on it and will make it available soon.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-pink-800 hover:bg-pink-900 text-white text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            <Home size={16} /> Back to Home
          </Link>
          <Link
            to="/shop"
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-white dark:bg-[#111622] hover:bg-pink-50 dark:hover:bg-gray-800 text-gray-900 dark:text-white border border-gray-200 dark:border-gray-800 text-xs font-bold transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer"
          >
            <ShoppingBag size={16} className="text-pink-800 dark:text-[#FF4D82]" /> Browse Shop
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NotFound;