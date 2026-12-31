
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  MapPin,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

type MediaType = "image" | "video";

interface NewsItem {
  id: number;
  title: string;
  date: string;
  category: string;
  description: string;
  fullDescription: string;
  image: string;
  type: MediaType;
  location?: string;
  isFeatured: boolean;
}

interface ApiNewsItem {
  id: number;
  title: string;
  description?: string;
  category?: string;
  eventDate?: string | null;
  mediaUrl?: string | null;
  mediaType?: string | null;
  isFeatured?: boolean;
  isPublished?: boolean;
  location?: string | null;
}

const API = "/api/news-events";

function formatDate(value?: string | null): string {
  if (!value) return "Date not specified";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date not specified";
  }

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function mapApiItem(item: ApiNewsItem): NewsItem {
  const description = item.description || "";

  return {
    id: item.id,
    title: item.title,
    date: formatDate(item.eventDate),
    category: item.category || "News",
    description:
      description.length > 150
        ? `${description.slice(0, 150).trim()}...`
        : description,
    fullDescription: description,
    image: item.mediaUrl || "",
    type: item.mediaType?.toLowerCase() === "video" ? "video" : "image",
    location: item.location || undefined,
    isFeatured: Boolean(item.isFeatured),
  };
}

function NewsEvents() {
  const [items, setItems] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeSlide, setActiveSlide] = useState(0);
  const [isFeaturedPaused, setIsFeaturedPaused] = useState(false);
  const [cardsPaused, setCardsPaused] = useState(false);
  const [selectedItem, setSelectedItem] = useState<NewsItem | null>(null);

  // Fetch published news and events from the API.
  useEffect(() => {
    const controller = new AbortController();

    const loadNewsEvents = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(API, {
          method: "GET",
          headers: {
            Accept: "application/json",
          },
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error(
            `Unable to load news and events. Server returned ${response.status}.`
          );
        }

        const data: ApiNewsItem[] = await response.json();

        if (!Array.isArray(data)) {
          throw new Error("Invalid news and events response from server.");
        }

        const publishedItems = data
          .filter((item) => item.isPublished !== false)
          .map(mapApiItem);

        setItems(publishedItems);
      } catch (err) {
        if (err instanceof Error && err.name === "AbortError") return;

        setError(
          err instanceof Error
            ? err.message
            : "Unable to load news and events."
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    loadNewsEvents();

    return () => controller.abort();
  }, []);

  const featuredEvents = items.filter((item) => item.isFeatured);
  const latestNews = items;

  const hasFeaturedEvents = featuredEvents.length > 0;
  const hasLatestNews = latestNews.length > 0;
  const hasContent = items.length > 0;

  const currentSlide = hasFeaturedEvents
    ? featuredEvents[activeSlide % featuredEvents.length]
    : null;

  // Keep the slider index valid.
  useEffect(() => {
    if (activeSlide >= featuredEvents.length) {
      setActiveSlide(0);
    }
  }, [featuredEvents.length, activeSlide]);

  // Featured slider autoplay.
  useEffect(() => {
    if (!hasFeaturedEvents || isFeaturedPaused) return;

    const timer = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % featuredEvents.length);
    }, 6000);

    return () => window.clearInterval(timer);
  }, [isFeaturedPaused, featuredEvents.length, hasFeaturedEvents]);

  // Close popup using Escape.
  useEffect(() => {
    if (!selectedItem) return;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSelectedItem(null);
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "";
    };
  }, [selectedItem]);

  const previousSlide = () => {
    if (!featuredEvents.length) return;

    setActiveSlide(
      (current) =>
        (current - 1 + featuredEvents.length) % featuredEvents.length
    );
  };

  const nextSlide = () => {
    if (!featuredEvents.length) return;

    setActiveSlide((current) => (current + 1) % featuredEvents.length);
  };

  // General media renderer for cards and popup.
  const renderMedia = (
    item: NewsItem,
    className: string,
    controls = false
  ) => {
    if (!item.image) {
      return (
        <div
          className={`flex items-center justify-center bg-gradient-to-br from-[#071A36] to-[#0D4CC0] ${className}`}
        >
          <CalendarDays className="h-12 w-12 text-[#F2CB75]" />
        </div>
      );
    }

    if (item.type === "video") {
      return (
        <video
          key={item.id}
          src={item.image}
          className={className}
          controls={controls}
          muted={!controls}
          playsInline
          preload="metadata"
        />
      );
    }

    return (
      <img
        key={item.id}
        src={item.image}
        alt={item.title}
        className={className}
        loading="lazy"
      />
    );
  };

  return (
    <section
      id="news-events"
      className="relative overflow-hidden bg-[#F5F7FC] py-16 sm:py-20"
    >
      <style>{`
        @keyframes newsEventsMarquee {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        .news-events-track {
          display: flex;
          width: max-content;
          animation: newsEventsMarquee 32s linear infinite;
        }

        .news-events-track.is-paused {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .news-events-track {
            animation: none;
          }
        }
      `}</style>

      {/* Background decoration */}
      <div className="pointer-events-none absolute -left-32 top-0 h-80 w-80 rounded-full bg-[#DCE8FF] opacity-50 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-[#E6EDFF] opacity-60 blur-3xl" />

      <div className="relative mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">

        {/* Section heading */}
        <div className="mb-9 text-center">
          <div className="mb-3 flex items-center justify-center gap-3">
            <span className="h-px w-12 bg-[#D6B568]" />

            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0D4CC0] sm:text-sm">
              Madha College of Nursing
            </p>

            <span className="h-px w-12 bg-[#D6B568]" />
          </div>

          <h2 className="font-serif text-2xl font-bold tracking-tight text-[#071A36] sm:text-4xl lg:text-5xl">
            News &amp; Events
          </h2>

          <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 sm:text-base">
            Stay updated with our latest news, events and achievements.
          </p>
        </div>

        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-[#DCE5F5] bg-white/80 px-6 py-14 text-center">
            <Loader2 className="h-9 w-9 animate-spin text-[#0D4CC0]" />
            <p className="mt-4 text-sm font-medium text-slate-600">
              Loading latest news and events...
            </p>
          </div>
        )}

        {/* API error */}
        {!loading && error && (
          <div className="rounded-2xl border border-red-200 bg-white px-6 py-10 text-center">
            <AlertCircle className="mx-auto h-9 w-9 text-red-500" />
            <h3 className="mt-4 font-serif text-xl font-bold text-[#071A36]">
              Unable to load News &amp; Events
            </h3>
            <p className="mt-2 text-sm text-slate-600">{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            {/* FEATURED SLIDER - CONTENT OVERLAID ON VIDEO */}
            {hasFeaturedEvents && currentSlide && (
              <div
                className="relative"
                onMouseEnter={() => setIsFeaturedPaused(true)}
                onMouseLeave={() => setIsFeaturedPaused(false)}
              >
                <div className="group relative isolate min-h-[480px] overflow-hidden rounded-[24px] bg-[#071A36] shadow-[0_20px_55px_rgba(7,26,54,0.22)] sm:min-h-[540px] lg:min-h-[600px]">

                  {/* Full-width background media */}
                  <div className="absolute inset-0 z-0 bg-[#071A36]">
                    {currentSlide.image ? (
                      currentSlide.type === "video" ? (
                        <video
                          key={currentSlide.id}
                          src={currentSlide.image}
                          className="h-full w-full object-cover"
                          autoPlay
                          muted
                          loop
                          playsInline
                          controls
                          preload="metadata"
                        />
                      ) : (
                        <img
                          key={currentSlide.id}
                          src={currentSlide.image}
                          alt={currentSlide.title}
                          className="h-full w-full object-cover transition-transform duration-[8000ms] group-hover:scale-105"
                        />
                      )
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#071A36] via-[#092B60] to-[#0D4CC0]">
                        <CalendarDays className="h-20 w-20 text-[#F2CB75]/70" />
                      </div>
                    )}
                  </div>

                  {/* Bottom dark gradient overlay */}
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-[#071A36] via-[#071A36]/75 to-transparent" />

                  {/* Additional side shading */}
                  <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#071A36]/25 via-transparent to-[#071A36]/10" />

                  {/* Content positioned at bottom of the media */}
                  <div className="absolute inset-x-0 bottom-0 z-20 px-7 pb-14 pt-28 sm:px-12 sm:pb-16 sm:pt-36 lg:px-16 lg:pb-20">
                    <div className="max-w-3xl">

                      <span className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#F2CB75] px-4 py-2 text-xs font-bold text-[#071A36] shadow-lg sm:text-sm">
                        <CalendarDays size={16} />
                        {currentSlide.category}
                      </span>

                      <h3 className="max-w-3xl font-serif text-3xl font-bold leading-tight text-white drop-shadow-lg sm:text-4xl lg:text-5xl xl:text-[54px]">
                        {currentSlide.title}
                      </h3>

                      <p className="mt-4 max-w-2xl text-sm leading-7 text-blue-100 drop-shadow sm:text-base lg:text-lg">
                        {currentSlide.description}
                      </p>

                      <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-medium text-white sm:text-sm">
                        <span className="flex items-center gap-2">
                          <CalendarDays size={17} className="text-[#F2CB75]" />
                          {currentSlide.date}
                        </span>

                        {currentSlide.location && (
                          <span className="flex items-center gap-2">
                            <MapPin size={17} className="text-[#F2CB75]" />
                            {currentSlide.location}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedItem(currentSlide)}
                        className="mt-6 inline-flex items-center gap-3 rounded-full bg-[#F2CB75] px-6 py-3 text-sm font-bold text-[#071A36] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-white"
                      >
                        Read More
                        <ArrowUpRight size={17} />
                      </button>
                    </div>
                  </div>

                  {/* Slider arrows */}
                  {featuredEvents.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={previousSlide}
                        aria-label="Previous slide"
                        className="absolute left-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#071A36] shadow-lg backdrop-blur transition-all hover:scale-110 hover:bg-[#F2CB75] sm:left-5 sm:h-12 sm:w-12"
                      >
                        <ArrowLeft size={21} />
                      </button>

                      <button
                        type="button"
                        onClick={nextSlide}
                        aria-label="Next slide"
                        className="absolute right-3 top-1/2 z-30 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/95 text-[#071A36] shadow-lg backdrop-blur transition-all hover:scale-110 hover:bg-[#F2CB75] sm:right-5 sm:h-12 sm:w-12"
                      >
                        <ArrowRight size={21} />
                      </button>
                    </>
                  )}

                  {/* Slide indicators */}
                  {featuredEvents.length > 1 && (
                    <div className="absolute bottom-5 left-1/2 z-30 flex -translate-x-1/2 items-center gap-2">
                      {featuredEvents.map((slide, index) => (
                        <button
                          key={slide.id}
                          type="button"
                          onClick={() => setActiveSlide(index)}
                          aria-label={`Go to slide ${index + 1}`}
                          className={`h-2.5 rounded-full transition-all duration-300 ${
                            activeSlide === index
                              ? "w-8 bg-[#F2CB75]"
                              : "w-2.5 bg-white/90 hover:bg-[#F2CB75]"
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Latest news heading and moving cards */}
            {hasLatestNews && (
              <>
                <div className="mb-6 mt-12 flex items-center gap-4">
                  <span className="h-8 w-2 rounded-full bg-[#D6B568]" />

                  <h3 className="font-serif text-2xl font-bold text-[#071A36] sm:text-3xl">
                    Latest News &amp; Events
                  </h3>
                </div>

                <div
                  className="relative overflow-hidden"
                  onMouseEnter={() => setCardsPaused(true)}
                  onMouseLeave={() => setCardsPaused(false)}
                >
                  <div className="pointer-events-none absolute bottom-0 left-0 top-0 z-10 w-8 bg-gradient-to-r from-[#F5F7FC] to-transparent sm:w-14" />

                  <div className="pointer-events-none absolute bottom-0 right-0 top-0 z-10 w-8 bg-gradient-to-l from-[#F5F7FC] to-transparent sm:w-14" />

                  <div
                    className={`news-events-track gap-5 py-3 ${
                      cardsPaused ? "is-paused" : ""
                    }`}
                  >
                    {[0, 1].map((copy) =>
                      latestNews.map((item) => (
                        <article
                          key={`${copy}-${item.id}`}
                          aria-hidden={copy === 1}
                          className="group w-[285px] shrink-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-[0_8px_25px_rgba(7,26,54,0.08)] transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_18px_35px_rgba(7,26,54,0.14)] sm:w-[310px]"
                        >
                          <div className="relative h-48 overflow-hidden bg-[#071A36]">
                            {renderMedia(
                              item,
                              "h-full w-full object-cover transition-transform duration-700 group-hover:scale-105",
                              item.type === "video"
                            )}

                            <span className="absolute left-3 top-3 inline-flex items-center gap-2 rounded-full bg-[#071A36]/95 px-3 py-2 text-xs font-semibold text-white shadow-md">
                              <CalendarDays size={14} className="text-[#F2CB75]" />
                              {item.date}
                            </span>
                          </div>

                          <div className="flex min-h-[210px] flex-col p-5">
                            <p className="mb-2 text-[11px] font-bold uppercase tracking-[0.16em] text-[#0D4CC0]">
                              {item.category}
                            </p>

                            <h4 className="font-serif text-xl font-bold leading-snug text-[#071A36] transition-colors group-hover:text-[#0D4CC0]">
                              {item.title}
                            </h4>

                            <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-600">
                              {item.description}
                            </p>

                            <button
                              type="button"
                              tabIndex={copy === 1 ? -1 : 0}
                              onClick={() => setSelectedItem(item)}
                              className="mt-auto inline-flex w-fit items-center gap-2 pt-4 text-sm font-bold text-[#0D4CC0] transition-all hover:gap-3"
                            >
                              Read More
                              <ArrowRight size={16} />
                            </button>
                          </div>
                        </article>
                      ))
                    )}
                  </div>
                </div>

                <p className="mt-3 text-center text-xs text-slate-400">
                  Hover over the news cards to pause the slider.
                </p>
              </>
            )}

            {/* Empty state */}
            {!hasContent && (
              <div className="rounded-2xl border border-[#DCE5F5] bg-white/80 px-6 py-12 text-center shadow-sm sm:py-16">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF1FF]">
                  <CalendarDays size={28} className="text-[#0D4CC0]" />
                </div>

                <h3 className="mt-5 font-serif text-2xl font-bold text-[#071A36] sm:text-3xl">
                  Latest News &amp; Events
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-slate-500">
                  News, events and achievements from Madha College of Nursing
                  will be displayed here once published.
                </p>

                <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-[#D6B568]" />
              </div>
            )}
          </>
        )}
      </div>

      {/* Read More popup */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071A36]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedItem(null)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="news-dialog-title"
            className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl sm:p-7"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedItem(null)}
              aria-label="Close"
              className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#071A36] text-white transition hover:bg-[#0D4CC0]"
            >
              <X size={19} />
            </button>

            <div className="flex flex-col gap-5 pr-7 sm:flex-row">
              <div className="h-32 w-full shrink-0 overflow-hidden rounded-xl bg-[#EAF1FF] sm:h-32 sm:w-40">
                {renderMedia(
                  selectedItem,
                  "h-full w-full object-cover",
                  selectedItem.type === "video"
                )}
              </div>

              <div className="flex flex-col justify-center">
                <span className="mb-2 w-fit rounded-full bg-[#EAF1FF] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-[#0D4CC0]">
                  {selectedItem.category}
                </span>

                <h3
                  id="news-dialog-title"
                  className="font-serif text-xl font-bold leading-tight text-[#071A36] sm:text-2xl"
                >
                  {selectedItem.title}
                </h3>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={14} className="text-[#0D4CC0]" />
                    {selectedItem.date}
                  </span>

                  {selectedItem.location && (
                    <span className="flex items-center gap-1.5">
                      <MapPin size={14} className="text-[#0D4CC0]" />
                      {selectedItem.location}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="my-5 h-px bg-slate-200" />

            <h4 className="mb-2 font-serif text-lg font-bold text-[#071A36]">
              About this {selectedItem.category}
            </h4>

            <p className="whitespace-pre-line text-sm leading-7 text-slate-600">
              {selectedItem.fullDescription}
            </p>

            <div className="mt-6 h-1 w-16 rounded-full bg-[#D6B568]" />
          </div>
        </div>
      )}

      {/* Bottom accent */}
      <div className="pointer-events-none absolute bottom-0 left-0 h-1.5 w-full bg-gradient-to-r from-[#071A36] via-[#0D4CC0] to-[#D6B568]" />
    </section>
  );
}

export default NewsEvents;
