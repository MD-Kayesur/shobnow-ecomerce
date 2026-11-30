import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Globe2,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
} from "lucide-react";
import { useGetStoreBrandsQuery, StoreBrand } from "@/redux/features/storefront/storefrontApi";
import { getImageUrl } from "@/utils/imageUrl";

export const Brands: React.FC = () => {
  const { data: brandsRes, isLoading, isError } = useGetStoreBrandsQuery();
  const brands: StoreBrand[] = brandsRes?.data || [];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLetter, setSelectedLetter] = useState("ALL");
  const [categoryFilter, setCategoryFilter] = useState<"ALL" | "COSMETICS" | "JEWELRY">("ALL");

  // Determine available letters from active brands
  const availableLetters = useMemo(() => {
    const letters = new Set<string>();
    brands.forEach((b) => {
      if (b.name) letters.add(b.name[0].toUpperCase());
    });
    return Array.from(letters).sort();
  }, [brands]);

  // Filter brands based on search, alphabet, and category
  const filteredBrands = useMemo(() => {
    return brands.filter((brand) => {
      const nameMatch =
        brand.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (brand.country && brand.country.toLowerCase().includes(searchQuery.toLowerCase())) ||
        (brand.description && brand.description.toLowerCase().includes(searchQuery.toLowerCase()));

      const letterMatch =
        selectedLetter === "ALL" ||
        brand.name.toUpperCase().startsWith(selectedLetter);

      const isJewelry =
        brand.slug.includes("jewelry") ||
        brand.slug.includes("gold") ||
        brand.slug.includes("gem") ||
        brand.slug.includes("solitaire") ||
        brand.slug.includes("atelier");

      const categoryMatch =
        categoryFilter === "ALL"
          ? true
          : categoryFilter === "JEWELRY"
          ? isJewelry
          : !isJewelry;

      return nameMatch && letterMatch && categoryMatch;
    });
  }, [brands, searchQuery, selectedLetter, categoryFilter]);

  // Compute initials for brand monogram
  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#090D14] transition-colors duration-200">
      {/* Hero Header */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FFF0F7] via-[#FFF8FB] to-white dark:from-[#13101C] dark:via-[#0E0F18] dark:to-[#090D14] py-12 sm:py-16 border-b border-pink-100/70 dark:border-gray-800/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400 mb-6 font-medium">
            <Link to="/" className="hover:text-[#C9005B] transition-colors">
              Home
            </Link>
            <span>/</span>
            <span className="text-gray-900 dark:text-white font-semibold">Brands</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9005B]/10 dark:bg-[#C9005B]/20 text-[#C9005B] dark:text-[#ff4995] mb-3">
                <Sparkles size={14} /> Official Brand Directory
              </span>
              <h1 className="text-3xl sm:text-5xl font-faustina font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
                Curated Luxury Brands
              </h1>
              <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-inter">
                Explore 100% authentic dermatological skincare, clean botanical cosmetics, and handcrafted fine jewelry directly sourced from international artisan houses.
              </p>
            </div>

            {/* Quick Guarantees Pill Badges */}
            <div className="flex flex-wrap gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-gray-800/80 border border-pink-200/60 dark:border-gray-700 shadow-xs text-xs font-semibold text-gray-800 dark:text-gray-200">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>100% Authentic Verified</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-gray-800/80 border border-pink-200/60 dark:border-gray-700 shadow-xs text-xs font-semibold text-gray-800 dark:text-gray-200">
                <Globe2 size={16} className="text-[#C9005B]" />
                <span>Direct Authorized Imports</span>
              </div>
            </div>
          </div>

          {/* Search & Filter Bar */}
          <div className="mt-8 pt-8 border-t border-pink-200/50 dark:border-gray-800 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-md">
              <Search
                size={18}
                className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search brands by name, origin, or description..."
                className="w-full h-11 pl-10 pr-10 rounded-xl bg-white dark:bg-[#121824] border border-gray-200 dark:border-gray-700 text-sm text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:border-[#C9005B] focus:ring-1 focus:ring-[#C9005B] transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {/* Category Segmented Controls */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-gray-100 dark:bg-gray-800/70 text-xs font-semibold self-start md:self-auto">
              <button
                onClick={() => setCategoryFilter("ALL")}
                className={`px-3.5 py-2 rounded-lg transition-all ${
                  categoryFilter === "ALL"
                    ? "bg-white dark:bg-[#1C2433] text-[#C9005B] dark:text-[#ff4995] shadow-xs"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                All Houses
              </button>
              <button
                onClick={() => setCategoryFilter("COSMETICS")}
                className={`px-3.5 py-2 rounded-lg transition-all ${
                  categoryFilter === "COSMETICS"
                    ? "bg-white dark:bg-[#1C2433] text-[#C9005B] dark:text-[#ff4995] shadow-xs"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Skincare & Cosmetics
              </button>
              <button
                onClick={() => setCategoryFilter("JEWELRY")}
                className={`px-3.5 py-2 rounded-lg transition-all ${
                  categoryFilter === "JEWELRY"
                    ? "bg-white dark:bg-[#1C2433] text-[#C9005B] dark:text-[#ff4995] shadow-xs"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                Fine Jewelry
              </button>
            </div>
          </div>

          {/* Alphabet Index Quick Filter Bar */}
          <div className="mt-5 flex items-center gap-1 overflow-x-auto pb-2 scrollbar-none text-xs font-bold text-gray-500">
            <span className="text-[11px] uppercase tracking-wider text-gray-400 dark:text-gray-500 mr-2 shrink-0">
              Index:
            </span>
            <button
              onClick={() => setSelectedLetter("ALL")}
              className={`px-2.5 py-1 rounded-md transition-all shrink-0 ${
                selectedLetter === "ALL"
                  ? "bg-[#C9005B] text-white"
                  : "hover:bg-gray-200/80 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
              }`}
            >
              All
            </button>
            {availableLetters.map((letter) => (
              <button
                key={letter}
                onClick={() => setSelectedLetter(letter)}
                className={`w-7 h-7 rounded-md flex items-center justify-center transition-all shrink-0 ${
                  selectedLetter === letter
                    ? "bg-[#C9005B] text-white"
                    : "hover:bg-gray-200/80 dark:hover:bg-gray-800 text-gray-700 dark:text-gray-300"
                }`}
              >
                {letter}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Brand Grid Section */}
      <main className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="flex items-center justify-between mb-8">
          <p className="text-sm font-semibold text-gray-500 dark:text-gray-400">
            Showing <strong className="text-gray-900 dark:text-white">{filteredBrands.length}</strong> brand partners
          </p>
          {(searchQuery || selectedLetter !== "ALL" || categoryFilter !== "ALL") && (
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedLetter("ALL");
                setCategoryFilter("ALL");
              }}
              className="text-xs font-semibold text-[#C9005B] dark:text-[#ff4995] hover:underline"
            >
              Reset all filters
            </button>
          )}
        </div>

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
              <div
                key={idx}
                className="h-64 rounded-2xl bg-gray-100 dark:bg-gray-800/60 animate-pulse border border-gray-200/60 dark:border-gray-800"
              />
            ))}
          </div>
        ) : filteredBrands.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredBrands.map((brand) => {
              const isJewelryHouse =
                brand.slug.includes("jewelry") ||
                brand.slug.includes("gold") ||
                brand.slug.includes("gem") ||
                brand.slug.includes("solitaire") ||
                brand.slug.includes("atelier");

              return (
                <div
                  key={brand.id}
                  className="group relative flex flex-col justify-between rounded-2xl border border-gray-200/80 dark:border-gray-800/90 bg-white dark:bg-[#121824] p-6 shadow-xs hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
                >
                  {/* Subtle Top Accent Bar */}
                  <div
                    className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${
                      isJewelryHouse
                        ? "from-amber-400 via-amber-500 to-amber-600"
                        : "from-[#C9005B] via-[#E72C7E] to-[#9A0046]"
                    }`}
                  />

                  <div>
                    {/* Header: Monogram Avatar + Origin */}
                    <div className="flex items-start justify-between gap-3 mb-4">
                      {brand.logo ? (
                        <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 p-2 flex items-center justify-center overflow-hidden">
                          <img
                            src={getImageUrl(brand.logo)}
                            alt={brand.name}
                            className="max-w-full max-h-full object-contain"
                          />
                        </div>
                      ) : (
                        <div
                          className={`w-14 h-14 rounded-2xl text-white font-faustina font-bold text-xl flex items-center justify-center shadow-md bg-gradient-to-br ${
                            isJewelryHouse
                              ? "from-amber-600 via-amber-700 to-amber-900"
                              : "from-[#C9005B] via-[#B00050] to-[#700033]"
                          }`}
                        >
                          {getInitials(brand.name)}
                        </div>
                      )}

                      {/* Origin Pill */}
                      {brand.country && (
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-gray-600 dark:text-gray-300 bg-gray-100 dark:bg-gray-800/80 px-2.5 py-1 rounded-full border border-gray-200 dark:border-gray-700">
                          <Globe2 size={12} className="text-[#C9005B]" />
                          {brand.country}
                        </span>
                      )}
                    </div>

                    {/* Brand Name & Verified Partner Tag */}
                    <div className="mb-2">
                      <div className="flex items-center gap-1.5">
                        <h2 className="text-xl font-faustina font-bold text-gray-900 dark:text-white group-hover:text-[#C9005B] dark:group-hover:text-[#ff3b88] transition-colors">
                          {brand.name}
                        </h2>
                        <BadgeCheck size={18} className="text-emerald-500 shrink-0" title="Verified Brand Partner" />
                      </div>
                      <span className="text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
                        Authorized Direct Distribution
                      </span>
                    </div>

                    {/* Brand Description */}
                    <p className="text-xs text-gray-600 dark:text-gray-300 line-clamp-2 leading-relaxed mb-4 font-inter">
                      {brand.description ||
                        `Curated authentic ${
                          isJewelryHouse ? "fine jewelry silhouettes" : "clean skin health essentials"
                        } crafted with premier precision.`}
                    </p>
                  </div>

                  {/* Card Footer */}
                  <div className="pt-4 border-t border-gray-100 dark:border-gray-800/80 flex items-center justify-between">
                    <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                      {brand._count?.products || 2} Products
                    </span>

                    <Link
                      to={`/shop?brand=${brand.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C9005B] dark:text-[#ff4995] group-hover:translate-x-0.5 transition-transform"
                    >
                      <span>Explore</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          /* Empty Search State */
          <div className="py-20 text-center rounded-3xl border border-dashed border-gray-200 dark:border-gray-800 bg-gray-50/50 dark:bg-gray-900/30 max-w-lg mx-auto p-8">
            <div className="w-16 h-16 rounded-full bg-pink-50 dark:bg-pink-950/40 text-[#C9005B] flex items-center justify-center mx-auto mb-4">
              <Search size={28} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
              No matching brands found
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              We couldn't find any brands matching "{searchQuery}". Try searching for another house or reset your filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedLetter("ALL");
                setCategoryFilter("ALL");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#C9005B] hover:bg-[#A8004C] text-white text-xs font-bold transition-all shadow-xs"
            >
              Show All Brands
            </button>
          </div>
        )}

        {/* Value Prop Badges */}
        <section className="mt-16 sm:mt-24 pt-12 border-t border-gray-200/70 dark:border-gray-800 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-50/50 to-transparent dark:from-pink-950/20 dark:to-transparent border border-pink-100 dark:border-gray-800">
            <div className="w-12 h-12 rounded-xl bg-[#C9005B]/10 text-[#C9005B] dark:text-[#ff4995] flex items-center justify-center shrink-0">
              <ShieldCheck size={26} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">100% Genuine Guaranteed</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Every product is sourced straight from official brand distributors.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-50/50 to-transparent dark:from-pink-950/20 dark:to-transparent border border-pink-100 dark:border-gray-800">
            <div className="w-12 h-12 rounded-xl bg-[#C9005B]/10 text-[#C9005B] dark:text-[#ff4995] flex items-center justify-center shrink-0">
              <Truck size={26} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">Express Delivery</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Prompt delivery with insulated, tamper-evident security packaging.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-50/50 to-transparent dark:from-pink-950/20 dark:to-transparent border border-pink-100 dark:border-gray-800">
            <div className="w-12 h-12 rounded-xl bg-[#C9005B]/10 text-[#C9005B] dark:text-[#ff4995] flex items-center justify-center shrink-0">
              <RotateCcw size={26} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">Hassle-Free Returns</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">7-day easy exchange support for your total peace of mind.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Brands;
