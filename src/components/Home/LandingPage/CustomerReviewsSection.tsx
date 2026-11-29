import React, { useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { BadgeCheck, Star, Tag } from "lucide-react";
import { useGetFooterBannersQuery } from "@/redux/features/banner/bannerApi";
import { useGetRecentProductReviewsQuery } from "@/redux/features/storefront/storefrontApi";
import { getImageUrl } from "@/utils/imageUrl";

export const CustomerReviewsSection: React.FC = () => {
  const { data: footerRes, isLoading: isFooterLoading } = useGetFooterBannersQuery();
  const footerBanners = footerRes?.data || [];
  const { data: reviewRes, isLoading: isReviewLoading } = useGetRecentProductReviewsQuery();
  const reviews = reviewRes?.data || [];
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activePage, setActivePage] = useState(0);
  const pageCount = Math.max(1, Math.ceil(reviews.length / 4));
  const pageDots = useMemo(() => Array.from({ length: pageCount }), [pageCount]);

  const goToPage = (page: number) => {
    const track = scrollRef.current;
    if (!track) return;
    const maxScroll = track.scrollWidth - track.clientWidth;
    track.scrollTo({ left: pageCount <= 1 ? 0 : (maxScroll * page) / (pageCount - 1), behavior: "smooth" });
    setActivePage(page);
  };

  return (
    <section className="w-full overflow-hidden bg-[#fffdfd] py-10 transition-colors duration-200 dark:bg-[#090D14] sm:py-14">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <h2 className="sr-only">Customer Reviews</h2>

        {isReviewLoading ? (
          <div className="flex gap-3 overflow-hidden">
            {[0, 1, 2, 3].map((item) => (
              <div key={item} className="h-[400px] min-w-[calc((100%-36px)/4)] animate-pulse rounded-2xl border border-pink-100 bg-pink-50/70 dark:border-gray-800 dark:bg-gray-900" />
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
            className="scrollbar-none flex snap-x snap-mandatory gap-3 overflow-x-auto scroll-smooth pb-1"
          >
            {reviews.map((review) => {
              const author = review.user.name?.trim() || "Shop Now customer";
              const initials = author.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]).join("").toUpperCase();
              const reviewDate = new Date(review.createdAt);

              return (
                <article key={review.id} className="group relative flex h-[400px] w-[88%] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-[#f8d5e5] bg-gradient-to-br from-white via-[#fffdfd] to-[#fff1f7] p-4 shadow-[0_3px_10px_rgba(190,24,93,0.06)] transition-shadow hover:shadow-[0_12px_28px_rgba(190,24,93,0.12)] sm:w-[calc((100%-12px)/2)] xl:w-[calc((100%-36px)/4)] dark:border-gray-800 dark:from-gray-900 dark:via-gray-900 dark:to-gray-950">
                  <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-[#ffe2ef]/60 blur-2xl dark:bg-pink-950/30" />

                  <div className="relative z-10 flex items-center gap-2.5">
                    {review.user.avatar ? (
                      <img src={getImageUrl(review.user.avatar)} alt="" className="h-12 w-12 shrink-0 rounded-full border border-pink-100 object-cover" />
                    ) : (
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#ffe1ef] to-[#ffc5dc] text-sm font-extrabold text-[#c9005b]">{initials || "S"}</span>
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-[13px] font-extrabold text-[#17213d] dark:text-white">{author}</p>
                      <p className="mt-0.5 text-[11px] font-medium text-slate-500 dark:text-slate-400">
                        {Number.isNaN(reviewDate.getTime()) ? "" : reviewDate.toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                      <span className={`mt-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[9px] font-bold ${review.isVerifiedPurchase ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300" : "bg-[#fff3e5] text-[#bd5b00] dark:bg-amber-950 dark:text-amber-300"}`}>
                        {review.isVerifiedPurchase && <BadgeCheck size={11} />}
                        {review.isVerifiedPurchase ? "Verified Purchase" : "Demo Review"}
                      </span>
                    </div>
                  </div>

                  <div className="relative z-10 mt-3.5 flex gap-0.5" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }, (_, index) => (
                      <Star key={index} size={19} className={index < review.rating ? "fill-amber-400 text-amber-400" : "text-slate-300 dark:text-slate-600"} />
                    ))}
                  </div>
                  <h3 className="relative z-10 mt-3 line-clamp-2 text-[15px] font-extrabold leading-5 text-[#17213d] dark:text-white">{review.title || "Customer feedback"}</h3>
                  <p className="relative z-10 mt-2 line-clamp-4 flex-1 text-[13px] leading-[1.55rem] text-slate-600 dark:text-slate-300">“{review.comment}”</p>
                  <Link to={`/product/${review.product.slug}`} className="relative z-10 mt-3 flex min-h-12 items-center gap-2 border-t border-[#f7d9e7] pt-2.5 text-[12px] font-bold leading-4 text-[#d20c64] transition-colors hover:text-[#a9004c] dark:border-gray-700">
                    <Tag size={17} className="shrink-0 text-[#fb5b91]" />
                    <span className="line-clamp-2">{review.product.name}</span>
                  </Link>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-gray-200 bg-gray-50/50 py-16 text-center dark:border-gray-800 dark:bg-gray-900/30">
            <p className="font-inter text-sm font-medium text-gray-400 dark:text-gray-500">No customer reviews available yet</p>
          </div>
        )}

        {!isReviewLoading && reviews.length > 4 && (
          <div className="mt-6 flex items-center justify-center gap-2.5" aria-label="Review carousel pages">
            {pageDots.map((_, index) => (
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

        {footerBanners.length > 0 ? (
          <div className="mt-14 grid grid-cols-1 gap-5 sm:mt-16 md:grid-cols-2">
            {footerBanners.map((banner) => (
              <Link key={banner.id} to={banner.targetUrl || "/shop"} className="group relative block h-[180px] w-full overflow-hidden rounded-3xl shadow-xs transition-all duration-500 hover:shadow-xl sm:h-[234px]">
                {banner.image ? (
                  <img src={getImageUrl(banner.image)} alt={banner.title || "Footer Banner"} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-104" loading="lazy" />
                ) : (
                  <div className="flex h-full w-full items-center justify-center border border-dashed border-gray-200 text-sm text-gray-400 dark:border-gray-800">No banner available</div>
                )}
              </Link>
            ))}
          </div>
        ) : !isFooterLoading ? (
          <div className="mt-14 rounded-2xl border border-dashed border-gray-200 bg-gray-50/50 py-12 text-center dark:border-gray-800 dark:bg-gray-900/30">
            <p className="font-inter text-sm font-medium text-gray-400 dark:text-gray-500">No promotional footer banners available</p>
          </div>
        ) : null}
      </div>
    </section>
  );
};

export default CustomerReviewsSection;
