import React, { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  ChevronRight,
  Flame,
  Globe2,
  LayoutGrid,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
  Truck,
  X,
  Gem,
  Droplet,
} from "lucide-react";
import { useGetStoreFilterOptionsQuery, StoreCategory } from "@/redux/features/storefront/storefrontApi";
import { getImageUrl } from "@/utils/imageUrl";

export const Categories: React.FC = () => {
  const { data: filterRes, isLoading } = useGetStoreFilterOptionsQuery();
  const categories: StoreCategory[] = filterRes?.data?.categories || [];

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("ALL");

  // Filter categories and their subcategories based on search and tab selection
  const filteredCategories = useMemo(() => {
    return categories
      .filter((cat) => selectedCategory === "ALL" || cat.slug === selectedCategory)
      .map((cat) => {
        if (!searchQuery.trim()) return cat;

        const query = searchQuery.toLowerCase().trim();
        const matchesCategory = cat.name.toLowerCase().includes(query);
        const matchingSubcategories = (cat.subCategories || []).filter((sub) =>
          sub.name.toLowerCase().includes(query)
        );

        if (matchesCategory) {
          return cat;
        }

        return {
          ...cat,
          subCategories: matchingSubcategories,
        };
      })
      .filter((cat) => {
        if (!searchQuery.trim()) return true;
        const query = searchQuery.toLowerCase().trim();
        return (
          cat.name.toLowerCase().includes(query) ||
          (cat.subCategories && cat.subCategories.length > 0)
        );
      });
  }, [categories, searchQuery, selectedCategory]);

  const totalSubcategories = useMemo(() => {
    return categories.reduce((sum, c) => sum + (c.subCategories?.length || 0), 0);
  }, [categories]);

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
            <span className="text-gray-900 dark:text-white font-semibold">Categories</span>
          </nav>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-[#C9005B]/10 dark:bg-[#C9005B]/20 text-[#C9005B] dark:text-[#ff4995] mb-3">
                <Sparkles size={14} /> Official Category Directory
              </span>
              <h1 className="text-3xl sm:text-5xl font-faustina font-bold text-gray-900 dark:text-white tracking-tight leading-tight">
                All Categories & Collections
              </h1>
              <p className="mt-3 text-sm sm:text-base text-gray-600 dark:text-gray-300 leading-relaxed font-inter">
                Browse authentic skincare formulations, clarifying dermatological solutions, and handcrafted fine jewelry across our curated collections.
              </p>
            </div>

            {/* Quick Badges */}
            <div className="flex flex-wrap gap-2.5">
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-gray-800/80 border border-pink-200/60 dark:border-gray-700 shadow-xs text-xs font-semibold text-gray-800 dark:text-gray-200">
                <LayoutGrid size={16} className="text-[#C9005B]" />
                <span>{categories.length} Primary Departments</span>
              </div>
              <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/90 dark:bg-gray-800/80 border border-pink-200/60 dark:border-gray-700 shadow-xs text-xs font-semibold text-gray-800 dark:text-gray-200">
                <ShieldCheck size={16} className="text-emerald-500" />
                <span>{totalSubcategories} Specialized Lines</span>
              </div>
            </div>
          </div>

          {/* Search & Category Filter Tabs */}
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
                placeholder="Search categories (e.g. Serums, Earrings, Toners)..."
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

            {/* Category Segmented Tabs */}
            <div className="flex items-center gap-1.5 p-1 rounded-xl bg-gray-100 dark:bg-gray-800/70 text-xs font-semibold self-start md:self-auto overflow-x-auto max-w-full">
              <button
                onClick={() => setSelectedCategory("ALL")}
                className={`px-3.5 py-2 rounded-lg transition-all shrink-0 ${
                  selectedCategory === "ALL"
                    ? "bg-white dark:bg-[#1C2433] text-[#C9005B] dark:text-[#ff4995] shadow-xs"
                    : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`}
              >
                All Collections
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={`px-3.5 py-2 rounded-lg transition-all shrink-0 flex items-center gap-1.5 ${
                    selectedCategory === cat.slug
                      ? "bg-white dark:bg-[#1C2433] text-[#C9005B] dark:text-[#ff4995] shadow-xs"
                      : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                  }`}
                >
                  {cat.slug === "jewelry" ? <Gem size={14} /> : <Droplet size={14} />}
                  <span>{cat.name}</span>
                  {cat._count?.products ? (
                    <span className="text-[10px] opacity-70">({cat._count.products})</span>
                  ) : null}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Categories Content Sections */}
      <main className="max-w-[1360px] mx-auto px-4 sm:px-8 py-12 sm:py-16">
        {isLoading ? (
          <div className="space-y-12">
            {[1, 2].map((i) => (
              <div key={i} className="space-y-4">
                <div className="h-10 w-48 bg-gray-100 dark:bg-gray-800 animate-pulse rounded-lg" />
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {[1, 2, 3, 4, 5].map((j) => (
                    <div
                      key={j}
                      className="h-44 rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse border border-gray-200 dark:border-gray-700"
                    />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : filteredCategories.length > 0 ? (
          <div className="space-y-14 sm:space-y-20">
            {filteredCategories.map((category) => {
              const isJewelry = category.slug === "jewelry";

              return (
                <section key={category.id} className="scroll-mt-24" id={category.slug}>
                  {/* Category Header Card */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 mb-8 border-b border-gray-200/80 dark:border-gray-800">
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${
                          isJewelry
                            ? "bg-gradient-to-br from-amber-500 via-amber-600 to-amber-700"
                            : "bg-gradient-to-br from-[#C9005B] via-[#B00050] to-[#700033]"
                        }`}
                      >
                        {isJewelry ? <Gem size={22} /> : <Droplet size={22} />}
                      </div>
                      <div>
                        <h2 className="text-2xl sm:text-3xl font-faustina font-bold text-gray-900 dark:text-white">
                          {category.name}
                        </h2>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                          {category.subCategories?.length || 0} Subcategories • {category._count?.products || 0} Published Products
                        </p>
                      </div>
                    </div>

                    <Link
                      to={`/shop?category=${category.slug}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-50 dark:bg-pink-950/40 hover:bg-pink-100 dark:hover:bg-pink-900/50 text-[#C9005B] dark:text-[#ff4995] text-xs font-bold transition-all self-start sm:self-auto"
                    >
                      <span>Explore All {category.name}</span>
                      <ArrowRight size={14} />
                    </Link>
                  </div>

                  {/* Subcategories Grid */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 sm:gap-6">
                    {category.subCategories?.map((sub) => (
                      <Link
                        key={sub.id}
                        to={`/shop?category=${category.slug}&subcategory=${sub.slug}`}
                        className="group relative flex flex-col items-center justify-between rounded-2xl border border-gray-200/80 dark:border-gray-800/90 bg-white dark:bg-[#121824] p-5 shadow-2xs hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden text-center"
                      >
                        {/* Top subtle hover accent */}
                        <div
                          className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r opacity-0 group-hover:opacity-100 transition-opacity ${
                            isJewelry
                              ? "from-amber-400 to-amber-600"
                              : "from-[#C9005B] to-[#ff4d82]"
                          }`}
                        />

                        {/* Subcategory Image Capsule */}
                        <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full overflow-hidden bg-gray-50 dark:bg-gray-800/80 border border-gray-200 dark:border-gray-700 p-1 flex items-center justify-center mb-4 group-hover:scale-105 group-hover:border-[#C9005B]/40 transition-all duration-300">
                          {sub.image ? (
                            <img
                              src={getImageUrl(sub.image)}
                              alt={sub.name}
                              className="w-full h-full object-cover rounded-full"
                              loading="lazy"
                            />
                          ) : (
                            <div className="w-full h-full rounded-full bg-pink-50 dark:bg-gray-700 flex items-center justify-center text-[#C9005B] font-bold text-lg">
                              {sub.name.slice(0, 2).toUpperCase()}
                            </div>
                          )}
                        </div>

                        {/* Name & Product Count */}
                        <div className="w-full">
                          <h3 className="font-semibold text-sm sm:text-base text-gray-900 dark:text-white group-hover:text-[#C9005B] dark:group-hover:text-[#ff3b88] transition-colors line-clamp-1">
                            {sub.name}
                          </h3>
                          <span className="text-[11px] font-medium text-gray-500 dark:text-gray-400 mt-1 block">
                            {sub._count?.products ? `${sub._count.products} products` : "View catalog"}
                          </span>
                        </div>

                        {/* Action link */}
                        <div className="mt-3 inline-flex items-center gap-1 text-[11px] font-bold text-[#C9005B] dark:text-[#ff4995] opacity-0 group-hover:opacity-100 transition-opacity">
                          <span>Browse</span>
                          <ChevronRight size={12} />
                        </div>
                      </Link>
                    ))}
                  </div>
                </section>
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
              No matching categories found
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-5">
              We couldn't find any category matching "{searchQuery}". Try a different keyword or reset filters.
            </p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("ALL");
              }}
              className="px-5 py-2.5 rounded-xl bg-[#C9005B] hover:bg-[#A8004C] text-white text-xs font-bold transition-all shadow-xs"
            >
              Show All Categories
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
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Direct authorized sourcing from premier global brands.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-50/50 to-transparent dark:from-pink-950/20 dark:to-transparent border border-pink-100 dark:border-gray-800">
            <div className="w-12 h-12 rounded-xl bg-[#C9005B]/10 text-[#C9005B] dark:text-[#ff4995] flex items-center justify-center shrink-0">
              <Truck size={26} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">Nationwide Express Delivery</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Inside Dhaka 24-48 hours, all 64 districts within 72 hours.</p>
            </div>
          </div>

          <div className="flex items-center gap-4 p-5 rounded-2xl bg-gradient-to-r from-pink-50/50 to-transparent dark:from-pink-950/20 dark:to-transparent border border-pink-100 dark:border-gray-800">
            <div className="w-12 h-12 rounded-xl bg-[#C9005B]/10 text-[#C9005B] dark:text-[#ff4995] flex items-center justify-center shrink-0">
              <RotateCcw size={26} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-gray-900 dark:text-white">7-Day Hassle-Free Returns</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">Quick exchange or return for damaged or defective items.</p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Categories;
