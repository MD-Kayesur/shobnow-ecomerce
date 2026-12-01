import React, { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, Star, BadgeCheck, Quote, Sparkles } from "lucide-react";
import { useGetFooterBannersQuery } from "@/redux/features/banner/bannerApi";
import { useGetRecentProductReviewsQuery } from "@/redux/features/storefront/storefrontApi";
import { getImageUrl } from "@/utils/imageUrl";

export const CustomerReviewsSection: React.FC = () => {
  const { data: footerRes, isLoading: isFooterLoading } = useGetFooterBannersQuery();
  const footerBanners = footerRes?.data || [];

  const { data: reviewsRes, isLoading: isReviewsLoading } = useGetRecentProductReviewsQuery();
  const reviews = reviewsRes?.data || [];

  const scrollRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(reviews.length / 4));

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const firstCard = scrollRef.current.querySelector<HTMLElement>("article");
      const scrollAmount = (firstCard?.offsetWidth ?? 320) + 16;
      if (direction === "left") {
        scrollRef.current.scrollBy({ left: -scrollAmount, behavior: "smooth" });
        return;
      }
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  const goToPage = (page: number) => {
    const track = scrollRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: pageCount <= 1 ? 0 : (maxScroll * page) / (pageCount - 1), behavior: "smooth" });
    setActivePage(page);
  };

  // Helper to format review date
  const formatDate = (dateStr?: string) => {
    if (!dateStr) return "";
    try {
      return new Date(dateStr).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      });
    } catch {
      return "";
    }
  };

  // Get user initials for avatar
  const getInitials = (name?: string | null) => {
    if (!name) return "S";
    return name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("")
      .toUpperCase();
  };

  return (
    <section className="w-full bg-white dark:bg-[#090D14] py-14 sm:py-20 overflow-hidden transition-colors duration-200">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-8">
        {/* Section Header with Left/Right Controls */}
        <div className="flex items-center justify-between mb-8 sm:mb-10">
          <div className="hidden sm:block sm:w-20" /> {/* Spacer to balance header on desktop */}
          <div className="text-center sm:text-center flex-1">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#C9005B] dark:text-[#ff3b88] mb-1">
              <Sparkles size={14} /> Real Experiences
            </span>
            <h2 className="text-3xl sm:text-[42px] font-faustina font-bold text-black dark:text-white tracking-tight leading-tight">
              Customer Reviews
            </h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => scroll("left")}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#C9005B] hover:bg-[#A8004C] text-white flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-90"
              title="Previous Reviews"
              aria-label="Previous Reviews"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              onClick={() => scroll("right")}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#C9005B] hover:bg-[#A8004C] text-white flex items-center justify-center transition-all shadow-xs cursor-pointer active:scale-90"
              title="Next Reviews"
              aria-label="Next Reviews"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Customer Reviews Carousel */}
        {isReviewsLoading ? (
          /* Skeletons while loading */
          <div className="flex gap-4 sm:gap-6 overflow-hidden py-2">
            {[1, 2, 3].map((i) => (
              <div
                key={i}
                className="min-w-[280px] sm:min-w-[340px] md:min-w-[380px] h-[260px] rounded-2xl bg-gray-100 dark:bg-gray-800 animate-pulse border border-gray-200 dark:border-gray-700"
              />
            ))}
          </div>
        ) : reviews.length > 0 ? (
          <div
            ref={scrollRef}
            onScroll={(event) => {
              const { scrollLeft, scrollWidth, clientWidth } = event.currentTarget;
              const maxScroll = scrollWidth - clientWidth;
              setActivePage(maxScroll <= 0 || pageCount <= 1 ? 0 : Math.round((scrollLeft / maxScroll) * (pageCount - 1)));
            }}
            className="flex gap-4 sm:gap-6 overflow-x-auto scroll-smooth py-2 px-1 scrollbar-none snap-x"
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          >
            {reviews.map((review) => (
              <article
                key={review.id}
                className="snap-start shrink-0 w-[calc(100vw-44px)] max-w-[300px] sm:w-[360px] sm:max-w-none md:w-[390px] rounded-2xl border border-gray-200/80 dark:border-gray-800 bg-[#FAFAFA] dark:bg-[#121824] p-5 sm:p-6 shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  {/* Top: Star rating & Date */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center text-amber-400">
                      {Array.from({ length: 5 }, (_, idx) => (
                        <Star
                          key={idx}
                          size={16}
                          className={
                            idx < (review.rating || 5)
                              ? "fill-amber-400 text-amber-400"
                              : "text-gray-300 dark:text-gray-600"
                          }
                        />
                      ))}
                      <span className="ml-1.5 text-xs font-semibold text-gray-700 dark:text-gray-300">
                        {review.rating}.0
                      </span>
                    </div>
                    <span className="text-[11px] text-gray-600 dark:text-gray-300 font-medium">
                      {formatDate(review.createdAt)}
                    </span>
                  </div>

                  {/* Review Title */}
                  {review.title && (
                    <h3 className="font-semibold text-base text-gray-900 dark:text-white mb-2 line-clamp-1">
                      {review.title}
                    </h3>
                  )}

                  {/* Comment */}
                  <div className="relative">
                    <Quote
                      size={20}
                      className="absolute -top-1 -left-1 text-[#C9005B]/20 dark:text-[#C9005B]/40 pointer-events-none"
                    />
                    <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed pl-4 line-clamp-4 font-normal">
                      "{review.comment}"
                    </p>
                  </div>
                </div>

                {/* Bottom: User Info & Product Reference */}
                <div className="mt-5 pt-4 border-t border-gray-200/70 dark:border-gray-800/80">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      {review.user?.avatar ? (
                        <img src={getImageUrl(review.user.avatar)} alt="" className="h-9 w-9 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#C9005B] to-[#7B0037] text-white flex items-center justify-center font-bold text-xs shadow-xs">
                          {getInitials(review.user?.name)}
                        </div>
                      )}
                      <div>
                        <div className="text-xs font-semibold text-gray-900 dark:text-white">
                          {review.user?.name || "Verified Customer"}
                        </div>
                        {review.isVerifiedPurchase && (
                          <div className="flex items-center gap-0.5 text-[11px] text-emerald-600 dark:text-emerald-400 font-medium">
                            <BadgeCheck size={13} className="shrink-0" />
                            <span>Verified Buyer</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Linked Product Name */}
                  {review.product?.name && (
                    <div className="mt-2.5 text-xs text-gray-600 dark:text-gray-300 truncate">
                      <span>Item: </span>
                      {review.product.slug ? (
                        <Link
                          to={`/product/${review.product.slug}`}
                          className="font-medium text-[#C9005B] dark:text-[#ff3b88] hover:underline"
                        >
                          {review.product.name}
                        </Link>
                      ) : (
                        <span className="font-medium text-gray-800 dark:text-gray-200">
                          {review.product.name}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="py-16 text-center border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-900/30">
            <p className="text-gray-400 dark:text-gray-500 font-inter text-sm font-medium">
              No customer reviews available yet
            </p>
          </div>
        )}

        {!isReviewsLoading && reviews.length > 4 && (
          <div className="mt-6 flex items-center justify-center gap-2.5" aria-label="Review carousel pages">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => goToPage(index)}
                aria-label={`Show review page ${index + 1}`}
                aria-current={activePage === index ? "true" : undefined}
                className={`h-2.5 rounded-full transition-all duration-300 ${activePage === index ? "w-3.5 bg-[#c9005b]" : "w-2.5 bg-[#f8c9dc] hover:bg-[#ed8eb5]"}`}
              />
            ))}
          </div>
        )}

        {/* Dual Bottom Banners (from Backend Footer Banner API) */}
        {footerBanners.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-14 sm:mt-16">
            {footerBanners.map((banner) => (
              <Link
                key={banner.id}
                to={banner.targetUrl || "/shop"}
                className="group block relative w-full h-[180px] sm:h-[234px] rounded-3xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-500"
              >
                {banner.image ? (
                  <img
                    src={getImageUrl(banner.image)}
                    alt={banner.title || "Footer Banner"}
                    className="w-full h-full object-cover group-hover:scale-104 transition-transform duration-700"
                    loading="lazy"
                  />
                ) : (
                  <div className="w-full h-full border border-dashed border-gray-200 dark:border-gray-800 flex items-center justify-center text-gray-400 text-sm">
                    No banner available
                  </div>
                )}
              </Link>
            ))}
          </div>
        ) : !isFooterLoading ? (
          <div className="mt-14 py-12 text-center border border-dashed border-gray-200 dark:border-gray-800 rounded-2xl bg-gray-50/50 dark:bg-gray-900/30">
            <p className="text-gray-400 dark:text-gray-500 font-inter text-sm font-medium">
              No promotional footer banners available
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default CustomerReviewsSection;
