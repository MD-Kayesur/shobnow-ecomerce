// src/components/Home/Shared/CategoriesModal.tsx
import React, { useState, useEffect, useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ChevronRight,
  X,
  Sparkles,
  ShoppingBag,
  Flame,
  Truck,
  Compass,
  User,
  Heart,
  HelpCircle,
  ArrowRight,
  Droplet,
  Gem,
  LayoutGrid,
} from "lucide-react";
import { useGetStoreFilterOptionsQuery, StoreCategory } from "@/redux/features/storefront/storefrontApi";

// Custom Truck SVG Icon for Shop All Products
const RedTruckIcon: React.FC<{ className?: string }> = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className}>
    <path d="M1 4h13v13H1z" fill="#E53935" stroke="#E53935" fillOpacity="0.2" />
    <path d="M14 8h5l3 4v5h-8V8z" fill="#E53935" stroke="#E53935" fillOpacity="0.3" />
    <circle cx="5.5" cy="18.5" r="2.5" fill="#374151" stroke="#374151" />
    <circle cx="17.5" cy="18.5" r="2.5" fill="#374151" stroke="#374151" />
    <path d="M1 9h13" stroke="#E53935" />
  </svg>
);

export interface ModalSubCategory {
  name: string;
  slug: string;
  count?: number;
}

export interface ModalCategoryItem {
  id: string;
  name: string;
  slug: string;
  icon: React.ComponentType<{ className?: string }>;
  link: string;
  badge?: {
    text: string;
    type: "cyan" | "red";
  };
  hasArrow?: boolean;
  subcategories?: ModalSubCategory[];
}

// Complete Menu Tab Routes
const MENU_TAB_ITEMS = [
  { name: "Home Storefront", path: "/", icon: Compass },
  { name: "Shop All Authentic Products", path: "/shop", icon: ShoppingBag },
  { name: "All Categories Directory", path: "/categories", icon: LayoutGrid, badge: "ALL" },
  { name: "Curated Brand Directory", path: "/brands", icon: Sparkles },
  { name: "Top Selling Bestsellers", path: "/top-selling", icon: Flame, badge: "HOT" },
  { name: "New Arrivals", path: "/shop?sort=newest", icon: Sparkles, badge: "NEW" },
  { name: "Featured Luxury Deals", path: "/shop?filter=featured", icon: Heart },
  { name: "Virtual Beauty Assistant", path: "/assistant", icon: Sparkles },
  { name: "AI Try-On Studio", path: "/ai-try-on", icon: Compass },
  { name: "Customer Wishlist", path: "/user-dashboard/wishlist", icon: Heart },
  { name: "Track My Order", path: "/user-dashboard/orders", icon: Truck },
  { name: "User Account Dashboard", path: "/user-dashboard", icon: User },
  { name: "Customer Helpdesk & Contact", path: "/contact", icon: HelpCircle },
];

export interface CategoriesModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const CategoriesModal: React.FC<CategoriesModalProps> = ({ isOpen, onClose }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"CATEGORIES" | "MENU">("CATEGORIES");
  const [hoveredCategory, setHoveredCategory] = useState<ModalCategoryItem | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);

  // Fetch dynamic categories from API
  const { data: filterRes } = useGetStoreFilterOptionsQuery();
  const apiCategories: StoreCategory[] = filterRes?.data?.categories || [];

  // Build dynamic modal categories from API response
  const dynamicCategoryItems = useMemo<ModalCategoryItem[]>(() => {
    const list: ModalCategoryItem[] = [
      {
        id: "shop-now",
        name: "Shop All Products",
        slug: "shop",
        icon: RedTruckIcon,
        link: "/shop",
        badge: {
          text: "Free Home Delivery over ৳2000!",
          type: "cyan",
        },
        hasArrow: false,
      },
    ];

    apiCategories.forEach((cat) => {
      const isJewelry = cat.slug === "jewelry";
      list.push({
        id: cat.id,
        name: cat.name,
        slug: cat.slug,
        icon: isJewelry ? Gem : Droplet,
        link: `/shop?category=${cat.slug}`,
        hasArrow: Boolean(cat.subCategories && cat.subCategories.length > 0),
        subcategories: (cat.subCategories || []).map((sub) => ({
          name: sub.name,
          slug: sub.slug,
          count: sub._count?.products,
        })),
      });
    });

    return list;
  }, [apiCategories]);

  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCategoryClick = (cat: ModalCategoryItem) => {
    navigate(cat.link);
    onClose();
  };

  const handleSubcategoryClick = (cat: ModalCategoryItem, sub: ModalSubCategory) => {
    navigate(`/shop?category=${cat.slug}&subcategory=${sub.slug}`);
    onClose();
  };

  const toggleMobileSub = (catId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setMobileExpandedCat(mobileExpandedCat === catId ? null : catId);
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-start justify-start select-none">
      {/* 1. Backdrop Overlay */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/60 dark:bg-black/80 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
      />

      {/* Floating Close Button for Desktop & Tablet */}
      <button
        type="button"
        onClick={onClose}
        className="absolute top-3 z-30 p-2 text-white/80 hover:text-white bg-black/40 hover:bg-black/60 rounded-full transition-all cursor-pointer left-[324px] sm:left-[334px]"
        title="Close Categories Menu (ESC)"
        aria-label="Close"
      >
        <X className="w-5 h-5" />
      </button>

      {/* 2. Main Left-Docked Drawer */}
      <div className="relative z-20 w-full max-w-[310px] sm:max-w-[320px] h-full bg-white dark:bg-[#0E131F] shadow-2xl border-r border-gray-200 dark:border-gray-800 flex flex-col overflow-hidden animate-in slide-in-from-left duration-200">
        {/* Dual Tabs Bar: CATEGORIES and MENU */}
        <div className="grid grid-cols-2 border-b border-gray-200 dark:border-gray-800 bg-[#F4F4F4] dark:bg-[#141A26] shrink-0">
          <button
            type="button"
            onClick={() => {
              setActiveTab("CATEGORIES");
              setHoveredCategory(null);
            }}
            className={`py-3.5 px-4 text-center text-xs sm:text-sm font-black tracking-wider transition-all cursor-pointer relative ${
              activeTab === "CATEGORIES"
                ? "bg-[#EAEAEA] dark:bg-[#1A2230] text-gray-900 dark:text-white"
                : "bg-[#F7F7F7] dark:bg-[#0E131F] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            <span>CATEGORIES</span>
            {activeTab === "CATEGORIES" && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E91E63]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveTab("MENU");
              setHoveredCategory(null);
            }}
            className={`py-3.5 px-4 text-center text-xs sm:text-sm font-bold tracking-wider transition-all cursor-pointer relative ${
              activeTab === "MENU"
                ? "bg-[#EAEAEA] dark:bg-[#1A2230] text-gray-900 dark:text-white font-black"
                : "bg-[#F7F7F7] dark:bg-[#0E131F] text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
            }`}
          >
            <span>MENU</span>
            {activeTab === "MENU" && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E91E63]" />
            )}
          </button>
        </div>

        {/* Tab Content List Container */}
        <div className="flex-1 overflow-y-auto divide-y divide-gray-100 dark:divide-gray-800/80 scrollbar-thin scrollbar-thumb-gray-300 dark:scrollbar-thumb-gray-700">
          {activeTab === "CATEGORIES" ? (
            dynamicCategoryItems.map((cat) => {
              const Icon = cat.icon;
              const hasSubs = cat.subcategories && cat.subcategories.length > 0;
              const isMobileExpanded = mobileExpandedCat === cat.id;
              const isHovered = hoveredCategory?.id === cat.id;

              return (
                <div
                  key={cat.id}
                  onMouseEnter={() => hasSubs && setHoveredCategory(cat)}
                  className={`transition-colors group ${
                    isHovered
                      ? "bg-pink-50/70 dark:bg-pink-950/20"
                      : "hover:bg-gray-50/80 dark:hover:bg-gray-800/40"
                  }`}
                >
                  <div className="flex items-stretch justify-between min-h-[48px]">
                    {/* Left: Icon + Title + Badges */}
                    <div
                      onClick={() => handleCategoryClick(cat)}
                      className="flex-1 flex items-center gap-3 px-3.5 py-3 cursor-pointer min-w-0"
                    >
                      <div className="w-5 h-5 flex items-center justify-center shrink-0 text-[#E91E63]">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[13px] font-semibold text-gray-800 dark:text-gray-100 group-hover:text-[#E91E63] transition-colors truncate">
                        {cat.name}
                      </span>

                      {/* Pill Badge (e.g. Free Delivery) */}
                      {cat.badge && (
                        <span className="ml-1 bg-[#00A3C4] hover:bg-[#0092B0] text-white text-[10px] font-bold px-2 py-0.5 rounded shadow-2xs leading-tight whitespace-nowrap">
                          {cat.badge.text}
                        </span>
                      )}
                    </div>

                    {/* Right: Chevron box for categories with subcategories */}
                    {cat.hasArrow && (
                      <button
                        type="button"
                        onClick={(e) => toggleMobileSub(cat.id, e)}
                        className="w-11 flex items-center justify-center border-l border-gray-100 dark:border-gray-800/80 text-gray-400 group-hover:text-[#E91E63] hover:bg-gray-100/60 dark:hover:bg-gray-800 transition-colors cursor-pointer shrink-0"
                        aria-label={`View subcategories for ${cat.name}`}
                      >
                        <ChevronRight
                          className={`w-4 h-4 transition-transform duration-150 ${
                            isMobileExpanded ? "rotate-90 text-[#E91E63]" : "group-hover:translate-x-0.5"
                          }`}
                        />
                      </button>
                    )}
                  </div>

                  {/* Mobile Accordion Subcategories */}
                  {hasSubs && isMobileExpanded && (
                    <div className="sm:hidden px-4 py-2 bg-gray-50/80 dark:bg-gray-900/60 border-t border-gray-100 dark:border-gray-800 space-y-1">
                      {cat.subcategories?.map((sub) => (
                        <button
                          key={sub.slug}
                          onClick={() => handleSubcategoryClick(cat, sub)}
                          className="w-full text-left py-1.5 px-3 rounded-lg text-xs font-medium text-gray-600 dark:text-gray-300 hover:text-[#E91E63] hover:bg-white dark:hover:bg-gray-800 transition-colors flex items-center justify-between cursor-pointer"
                        >
                          <span>{sub.name}</span>
                          {sub.count !== undefined && (
                            <span className="text-[10px] text-gray-400">({sub.count})</span>
                          )}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            // MENU Tab Items (All Storefront Routes)
            MENU_TAB_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <Link
                  key={idx}
                  to={item.path}
                  onClick={onClose}
                  className="flex items-center justify-between px-4 py-3.5 hover:bg-pink-50/50 dark:hover:bg-gray-800/40 transition-colors group cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="w-6 h-6 flex items-center justify-center shrink-0 text-[#E91E63] group-hover:scale-110 transition-transform">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-[13px] sm:text-sm font-medium text-gray-800 dark:text-gray-100 group-hover:text-[#E91E63] transition-colors">
                      {item.name}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span className="text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded-sm bg-[#E91E63] text-white shadow-2xs">
                        {item.badge}
                      </span>
                    )}
                    <ChevronRight className="w-4 h-4 text-gray-300 group-hover:text-[#E91E63] transition-colors" />
                  </div>
                </Link>
              );
            })
          )}
        </div>

        {/* Modal Bottom Footer */}
        <div className="p-3 border-t border-gray-100 dark:border-gray-800 bg-[#FAF7F5] dark:bg-[#090D14] flex flex-col gap-2 text-xs shrink-0">
          <div className="flex items-center justify-between">
            <Link
              to="/categories"
              onClick={onClose}
              className="text-[#E91E63] font-bold hover:underline inline-flex items-center gap-1"
            >
              <LayoutGrid size={13} />
              <span>All Categories Directory</span>
              <ArrowRight className="w-3 h-3" />
            </Link>
            <span className="text-[10px] text-gray-400">100% Genuine</span>
          </div>
        </div>
      </div>

      {/* 3. Desktop Subcategory Flyout Panel */}
      {activeTab === "CATEGORIES" && hoveredCategory && hoveredCategory.subcategories && hoveredCategory.subcategories.length > 0 && (
        <div
          onMouseEnter={() => setHoveredCategory(hoveredCategory)}
          onMouseLeave={() => setHoveredCategory(null)}
          className="hidden sm:block relative z-20 w-72 h-full bg-white dark:bg-[#111726] shadow-2xl border-r border-gray-200 dark:border-gray-800 overflow-hidden animate-in fade-in slide-in-from-left-2 duration-150"
        >
          {/* Header of Flyout */}
          <div className="p-4 border-b border-gray-100 dark:border-gray-800 bg-[#F4F4F4] dark:bg-[#141A26]">
            <div className="flex items-center gap-2 text-[#E91E63] font-bold text-sm">
              <Sparkles className="w-4 h-4" />
              <span>{hoveredCategory.name}</span>
            </div>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 mt-0.5">
              Browse {hoveredCategory.subcategories.length} specialized collections
            </p>
          </div>

          {/* Subcategories List */}
          <div className="p-2 space-y-1 overflow-y-auto max-h-[calc(100vh-130px)] scrollbar-thin">
            {hoveredCategory.subcategories.map((sub) => (
              <button
                key={sub.slug}
                onClick={() => handleSubcategoryClick(hoveredCategory, sub)}
                className="w-full text-left p-2.5 rounded-xl text-xs font-semibold text-gray-700 dark:text-gray-200 hover:text-[#E91E63] hover:bg-pink-50/60 dark:hover:bg-[#E91E63]/20 transition-all flex items-center justify-between group cursor-pointer"
              >
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#E91E63]/40 group-hover:bg-[#E91E63] transition-colors" />
                  <span>{sub.name}</span>
                </div>
                {sub.count !== undefined && (
                  <span className="text-[10px] text-gray-400 group-hover:text-[#E91E63] font-normal">
                    {sub.count} items
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Flyout Footer: View All in this Category */}
          <div className="p-3 border-t border-gray-100 dark:border-gray-800 bg-[#FAF7F5] dark:bg-[#141A26] absolute bottom-0 left-0 right-0">
            <button
              onClick={() => handleCategoryClick(hoveredCategory)}
              className="w-full py-2 rounded-xl bg-[#E91E63] hover:bg-[#D81B60] text-white text-xs font-bold shadow-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>View All {hoveredCategory.name}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CategoriesModal;
