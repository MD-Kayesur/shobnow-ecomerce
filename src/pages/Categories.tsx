import React, { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Award,
  Bath,
  ChevronRight,
  Flower2,
  Gift,
  Gem,
  Headphones,
  Heart,
  House,
  Leaf,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
  Truck,
  X,
  type LucideIcon,
} from "lucide-react";
import categoryHero from "@/assets/categories/category-explorer-hero.png";
import skincareImage from "@/assets/categories/cat-skincare.png";
import personalCareImage from "@/assets/categories/cat-personalcare.png";
import makeupImage from "@/assets/categories/cat-makeup.png";
import lipCareImage from "@/assets/categories/cat-lipcare.png";
import hairCareImage from "@/assets/categories/cat-haircare.png";
import fragranceImage from "@/assets/categories/cat-fragrance.png";
import foodSupplementsImage from "@/assets/categories/cat-foodsupps.png";
import comboSetImage from "@/assets/categories/cat-comboset.png";
import bodyCareImage from "@/assets/categories/cat-bodycare.png";
import bagsImage from "@/assets/categories/cat-bags.png";
import accessoriesImage from "@/assets/categories/cat-accessories.png";
import { StoreCategory, useGetStoreCategoriesQuery } from "@/redux/features/storefront/storefrontApi";
import { getImageUrl } from "@/utils/imageUrl";

const categoryVisuals = [
  { match: /jewel|accessor|ring|necklace/i, image: accessoriesImage },
  { match: /makeup|cosmetic/i, image: makeupImage },
  { match: /skin/i, image: skincareImage },
  { match: /hair/i, image: hairCareImage },
  { match: /fragrance|perfume/i, image: fragranceImage },
  { match: /bath|body/i, image: bodyCareImage },
  { match: /lip/i, image: lipCareImage },
  { match: /food|supplement|wellness/i, image: foodSupplementsImage },
  { match: /gift|set|bundle/i, image: comboSetImage },
  { match: /bag|lifestyle/i, image: bagsImage },
  { match: /personal|care|beauty/i, image: personalCareImage },
];
const pastelTones = ["#F8D9E6", "#F8E9D9", "#E9E7F8", "#E4F2EA", "#FBE7E2", "#E8F0F6"];

const getCategoryVisual = (name: string) => categoryVisuals.find((item) => item.match.test(name))?.image ?? skincareImage;
const getCategoryIcon = (name: string): LucideIcon => {
  if (/jewel|accessor|ring|necklace|earring/i.test(name)) return Gem;
  if (/skin|beauty|cosmetic|makeup|lip/i.test(name)) return Sparkles;
  if (/hair|fragrance|perfume/i.test(name)) return Flower2;
  if (/bath|body/i.test(name)) return Bath;
  if (/gift|set|bundle/i.test(name)) return Gift;
  if (/lifestyle|home/i.test(name)) return House;
  if (/organic|natural|food|wellness/i.test(name)) return Leaf;
  return Tag;
};

const Categories: React.FC = () => {
  const { data: response, isLoading, isError, refetch } = useGetStoreCategoriesQuery();
  const categories: StoreCategory[] = response?.data ?? [];
  const categorySectionRef = useRef<HTMLElement>(null);
  const detailSectionRef = useRef<HTMLElement>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategoryId, setSelectedCategoryId] = useState<string | null>(null);

  const normalizedQuery = searchQuery.trim().toLocaleLowerCase();
  const visibleCategories = useMemo(() => categories.flatMap((category) => {
    if (!normalizedQuery) return [category];
    const matchingSubs = category.subCategories.filter((subcategory) => subcategory.name.toLocaleLowerCase().includes(normalizedQuery));
    if (category.name.toLocaleLowerCase().includes(normalizedQuery)) return [category];
    return matchingSubs.length ? [{ ...category, subCategories: matchingSubs }] : [];
  }), [categories, normalizedQuery]);

  const selectedCategory = visibleCategories.find((category) => category.id === selectedCategoryId) ?? visibleCategories[0];
  const totalSubcategories = categories.reduce((sum, category) => sum + category.subCategories.length, 0);

  useEffect(() => {
    if (selectedCategoryId && !visibleCategories.some((category) => category.id === selectedCategoryId)) {
      setSelectedCategoryId(null);
    }
  }, [selectedCategoryId, visibleCategories]);

  const selectCategory = (id: string) => {
    setSelectedCategoryId(id);
    window.setTimeout(() => detailSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }), 0);
  };
  const scrollToCategories = () => categorySectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  const resetCategories = () => {
    setSearchQuery("");
    setSelectedCategoryId(null);
  };

  return (
    <div className="min-h-screen bg-[#FDF6F9] pb-12 text-[#10102B]">
      <div className="mx-auto max-w-[1520px] px-4 pt-3 sm:px-6 lg:px-8">
        <section aria-labelledby="categories-hero-title" className="relative isolate flex min-h-[270px] items-center overflow-hidden rounded-[22px] bg-[#4c1421] bg-cover bg-[center_right] shadow-[0_5px_18px_rgba(74,24,42,0.12)] sm:min-h-[300px] lg:min-h-[315px]" style={{ backgroundImage: `url(${categoryHero})` }}>
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#4c1421]/35 via-[#4c1421]/10 to-transparent" />
          <div className="max-w-[540px] px-6 py-9 text-white sm:px-10 lg:px-[72px]">
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#ff8bac] sm:text-xs">Browse categories</p>
            <h1 id="categories-hero-title" className="font-faustina text-[39px] font-semibold leading-[0.98] tracking-[-0.035em] sm:text-[49px] lg:text-[54px]">
              Explore Our<br />Top <span className="font-semibold italic text-[#f4779e]">Categories</span>
            </h1>
            <p className="mt-4 max-w-[365px] text-sm leading-[1.5] text-white/95 sm:text-[15px]">
              Find your favorite beauty, skincare, jewelry and lifestyle products — all in one place.
            </p>
            <button type="button" onClick={scrollToCategories} className="mt-4 inline-flex h-10 items-center gap-3 rounded-full bg-gradient-to-r from-[#f50060] to-[#e60050] px-6 text-sm font-bold text-white shadow-sm transition hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#682631]">
              Shop by Category <ArrowRight size={17} />
            </button>
          </div>
        </section>

        <section aria-label="Shopping benefits" className="mt-3 grid grid-cols-2 overflow-hidden rounded-[18px] bg-[#FCEAF0] px-2 py-3 sm:px-4 lg:grid-cols-4 lg:py-3.5">
          <Benefit icon={Award} title="Wide Range" description="Beauty, jewelry, lifestyle & more" />
          <Benefit icon={Truck} title="Fast Delivery" description="Across Bangladesh" />
          <Benefit icon={ShieldCheck} title="Secure Shopping" description="Safe & easy payments" />
          <Benefit icon={Headphones} title="Dedicated Support" description="Always here to help" last />
        </section>

        <section ref={categorySectionRef} id="all-categories" className="mt-5 scroll-mt-24 grid items-start gap-4 lg:grid-cols-[260px_minmax(0,1fr)] lg:gap-5">
          <aside className="rounded-[17px] border border-[#f1dce5] bg-white p-3 shadow-[0_2px_7px_rgba(54,22,38,0.035)] sm:p-4">
            <button type="button" onClick={() => setSelectedCategoryId(null)} className={`mb-1 flex h-[44px] w-full items-center gap-3 rounded-[12px] px-3 text-left text-[13px] font-bold transition ${selectedCategoryId === null ? "bg-[#FCE5EE] text-[#df0758]" : "text-[#202039] hover:bg-[#fff4f8]"}`}>
              <span className="text-[#f50060]"><GridIcon /></span> All Categories
            </button>
            {categories.length > 0 ? <div className="divide-y divide-[#f4e7ec]">
              {categories.map((category) => {
                const Icon = getCategoryIcon(category.name);
                const active = selectedCategoryId === category.id;
                return <button key={category.id} type="button" onClick={() => selectCategory(category.id)} className={`flex min-h-[45px] w-full items-center gap-3 px-2.5 py-2 text-left text-[12px] font-semibold transition ${active ? "text-[#e30059]" : "text-[#19192f] hover:text-[#e30059]"}`}>
                  <Icon size={20} strokeWidth={1.8} className="shrink-0 text-[#f50060]" />
                  <span className="min-w-0 flex-1 truncate">{category.name}</span><ChevronRight size={15} className={`shrink-0 transition ${active ? "translate-x-0.5 text-[#f50060]" : "text-[#202039]"}`} />
                </button>;
              })}
            </div> : !isLoading && <p className="px-3 py-5 text-xs leading-5 text-[#778198]">No active categories are available yet.</p>}
          </aside>

          <div className="min-w-0">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3 px-1">
              <div className="flex items-center gap-3"><h2 className="text-[23px] font-bold tracking-[-0.035em] sm:text-[26px]">All Categories</h2><span aria-label={`${categories.length} categories and ${totalSubcategories} subcategories`} className="rounded-full bg-[#fce4ee] px-3 py-1 text-xs font-bold text-[#c90050]">{categories.length} {categories.length === 1 ? "Category" : "Categories"}</span></div>
              <label className="flex h-10 min-w-[220px] items-center gap-2 rounded-full border border-[#f0dfe5] bg-white px-3 text-[#7a8398] focus-within:border-[#e60050] focus-within:ring-2 focus-within:ring-[#e60050]/10">
                <Search size={16} className="shrink-0" /><input value={searchQuery} onChange={(event) => setSearchQuery(event.target.value)} aria-label="Search categories" placeholder="Search categories..." className="min-w-0 flex-1 bg-transparent text-xs text-[#10102b] outline-none placeholder:text-[#82889a]" />
                {searchQuery && <button type="button" onClick={() => setSearchQuery("")} aria-label="Clear search" className="hover:text-[#c90050]"><X size={14} /></button>}
              </label>
            </div>

            {isLoading ? <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 xl:grid-cols-6">{Array.from({ length: 6 }, (_, index) => <div key={index} className="aspect-[0.94] animate-pulse rounded-[16px] border border-[#f1dce5] bg-white" />)}</div>
              : isError ? <div className="rounded-[16px] border border-[#f3c8d4] bg-[#fff4f6] p-8 text-center"><p className="font-semibold text-[#9d174d]">We couldn’t load categories.</p><button type="button" onClick={() => void refetch()} className="mt-3 rounded-full bg-[#e60050] px-5 py-2 text-sm font-bold text-white">Retry</button></div>
                : visibleCategories.length > 0 ? <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-[repeat(auto-fit,minmax(122px,1fr))]">
                  {visibleCategories.map((category, index) => <CategoryTile key={category.id} category={category} fallback={getCategoryVisual(category.name)} tone={pastelTones[index % pastelTones.length]} selected={selectedCategory?.id === category.id} onClick={() => setSelectedCategoryId(category.id)} />)}
                </div> : <EmptyCategories searchQuery={searchQuery} onReset={resetCategories} />}
          </div>

          {selectedCategory && <section ref={detailSectionRef} className="min-w-0 rounded-[18px] border border-[#f1dce5] bg-white p-3.5 shadow-[0_3px_12px_rgba(75,28,51,0.045)] sm:p-4 lg:col-start-2" aria-labelledby="selected-category-title">
            <div className="grid gap-3 sm:grid-cols-[168px_minmax(0,1fr)] sm:gap-5">
              <div className="relative h-[145px] overflow-hidden rounded-[12px] bg-[#fbe3eb] sm:h-[180px]">
                <CategoryImage src={selectedCategory.image} fallback={getCategoryVisual(selectedCategory.name)} alt={selectedCategory.name} className="h-full w-full object-cover" />
              </div>
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2.5">
                  <h2 id="selected-category-title" className="text-[20px] font-bold tracking-[-0.03em] sm:text-[22px]">{selectedCategory.name}</h2>
                  <span className="rounded-full bg-[#FCE4EE] px-2.5 py-1 text-[10px] font-bold text-[#c90050]">{selectedCategory.subCategories.length} Subcategories</span>
                </div>
                <p className="mt-1 text-[12px] leading-[1.5] text-[#59627b]">Explore the categories and products available in {selectedCategory.name}.</p>
                <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-4">
                  {selectedCategory.subCategories.map((subcategory) => <Link key={subcategory.id} to={`/shop?category=${encodeURIComponent(selectedCategory.slug)}&subcategory=${encodeURIComponent(subcategory.slug)}`} className="group flex min-h-[112px] flex-col items-center justify-between overflow-hidden rounded-[13px] bg-[#FCEEF3] px-2 pb-2 pt-1.5 text-center transition hover:-translate-y-0.5 hover:bg-[#fbe4ed]">
                    <div className="h-[65px] w-full overflow-hidden rounded-[9px] bg-white/60"><CategoryImage src={subcategory.image} fallback={getCategoryVisual(subcategory.name) || getCategoryVisual(selectedCategory.name)} alt={subcategory.name} className="h-full w-full object-contain mix-blend-multiply transition duration-200 group-hover:scale-105" /></div>
                    <span className="mt-1 line-clamp-2 text-[10px] font-bold leading-[1.25] text-[#17172c] group-hover:text-[#c90050]">{subcategory.name}</span>
                    <span className="sr-only">{subcategory._count?.products ?? 0} products</span>
                  </Link>)}
                  {selectedCategory.subCategories.length === 0 && <div className="col-span-full flex min-h-[112px] items-center justify-center rounded-[13px] bg-[#FCEEF3] px-4 text-center text-xs text-[#778198]">No subcategories have been added to this category yet.</div>}
                </div>
              </div>
            </div>
            <div className="mt-3 flex justify-end">
              <Link to={`/shop?category=${encodeURIComponent(selectedCategory.slug)}`} className="inline-flex h-9 items-center gap-2 rounded-full border border-[#fa2c72] px-4 text-xs font-bold text-[#d50055] transition hover:bg-[#fff2f7]">View All Products <ArrowRight size={14} /></Link>
            </div>
          </section>}

          <section className="min-w-0 lg:col-start-2" aria-labelledby="popular-categories-title">
            <h2 id="popular-categories-title" className="mb-2 text-[20px] font-bold tracking-[-0.03em] sm:text-[22px]">Popular Categories</h2>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 xl:grid-cols-6">
              {[
                { label: "Trending", icon: Sparkles, to: "/shop?sort=popularity" },
                { label: "Best Selling", icon: StarIcon, to: "/shop?sort=bestselling" },
                { label: "Most Loved", icon: Heart, to: "/shop?sort=rating" },
                { label: "New Arrival", icon: NewIcon, to: "/shop?sort=newest" },
                { label: "On Offer", icon: Tag, to: "/shop?filter=featured" },
                { label: "Organic & Natural", icon: Leaf, to: "/shop?search=organic" },
              ].map(({ label, icon: Icon, to }) => <Link key={label} to={to} className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[#f1dce5] bg-white px-3 text-xs font-bold text-[#23233a] shadow-[0_2px_5px_rgba(77,26,51,0.04)] transition hover:border-[#e9a4bd] hover:text-[#d90058]"><Icon size={18} className="text-[#f50060]" />{label}</Link>)}
            </div>
          </section>
        </section>
      </div>
    </div>
  );
};

const CategoryTile: React.FC<{ category: StoreCategory; fallback: string; tone: string; selected: boolean; onClick: () => void }> = ({ category, fallback, tone, selected, onClick }) => {
  const Icon = getCategoryIcon(category.name);
  return <button type="button" onClick={onClick} aria-pressed={selected} className={`group relative flex min-w-0 flex-col overflow-hidden rounded-[16px] border bg-white text-left shadow-[0_2px_5px_rgba(67,23,48,0.055)] transition hover:-translate-y-0.5 hover:shadow-[0_6px_14px_rgba(100,25,60,0.1)] ${selected ? "border-2 border-[#ff0060]" : "border-[#f1dce5]"}`}>
    <div className="relative aspect-[1.12] w-full overflow-hidden" style={{ backgroundColor: tone }}><CategoryImage src={category.image} fallback={fallback} alt={category.name} className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.035]" /><span className="absolute left-2 top-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[#e9005d] shadow-sm"><Icon size={15} /></span></div>
    <span className="flex min-h-[48px] w-full items-center justify-center px-2 py-2 text-center text-[11px] font-bold leading-[1.25] text-[#111329] sm:text-xs">{category.name}</span>
  </button>;
};

const CategoryImage: React.FC<{ src?: string | null; fallback: string; alt: string; className: string }> = ({ src, fallback, alt, className }) => {
  const primary = getImageUrl(src);
  const [imageSrc, setImageSrc] = useState(primary || fallback);
  useEffect(() => setImageSrc(primary || fallback), [primary, fallback]);
  return <img src={imageSrc} alt={alt} loading="lazy" className={className} onError={() => { if (imageSrc !== fallback) setImageSrc(fallback); }} />;
};

const Benefit: React.FC<{ icon: LucideIcon; title: string; description: string; last?: boolean }> = ({ icon: Icon, title, description, last }) => (
  <div className={`flex min-h-[52px] items-center gap-3 px-3 py-2 sm:px-5 lg:justify-center ${!last ? "lg:border-r lg:border-[#d8b9c5]" : ""}`}>
    <Icon size={29} strokeWidth={1.8} className="shrink-0 text-[#f50060]" />
    <span className="min-w-0"><strong className="block text-[13px] leading-5 text-[#17172c]">{title}</strong><small className="block text-[11px] leading-4 text-[#5f667b]">{description}</small></span>
  </div>
);

const EmptyCategories: React.FC<{ searchQuery: string; onReset: () => void }> = ({ searchQuery, onReset }) => (
  <div className="rounded-[16px] border border-dashed border-[#ecd9e1] bg-white px-5 py-12 text-center"><Search size={24} className="mx-auto mb-2 text-[#e9005d]" /><p className="font-semibold">{searchQuery ? "No matching categories found" : "No categories available yet"}</p><p className="mt-1 text-sm text-[#788095]">{searchQuery ? `No category or subcategory matches “${searchQuery}”.` : "Active categories will appear here when they are added in Admin."}</p>{searchQuery && <button type="button" onClick={onReset} className="mt-3 text-sm font-bold text-[#c90050] hover:underline">Clear search</button>}</div>
);

const GridIcon: React.FC = () => <span className="grid grid-cols-2 gap-[2px]">{Array.from({ length: 4 }, (_, index) => <span key={index} className="h-[6px] w-[6px] rounded-[1px] border-[1.5px] border-current" />)}</span>;
const StarIcon: LucideIcon = Star;
const NewIcon: LucideIcon = Sparkles;

export default Categories;
