import { useEffect, useMemo, useState } from "react";
import { CornerDownRight, Send, Star } from "lucide-react";
import { profile, reviews as featuredReviews } from "../data/portfolioData";
import { useScrollReveal } from "../hooks/useScrollReveal";

const STORAGE_KEY = "portfolio-user-reviews";
const ownerName = `${profile.firstName} ${profile.lastName}`
  .replace(/\s+/g, " ")
  .trim();

const emptyForm = {
  name: "",
  role: "",
  rating: 5,
  comment: "",
};

const formatDate = () =>
  new Date().toLocaleDateString("en-US", { month: "short", year: "numeric" });

const Stars = ({ value, onSelect }) => (
  <div className="flex items-center gap-1">
    {[1, 2, 3, 4, 5].map((star) => {
      const icon = (
        <Star
          size={16}
          className={
            star <= value
              ? "fill-brand-orange text-brand-orange"
              : "text-base-border"
          }
        />
      );

      if (!onSelect) {
        return (
          <span key={star} aria-hidden="true">
            {icon}
          </span>
        );
      }

      return (
        <button
          key={star}
          type="button"
          onClick={() => onSelect(star)}
          className="cursor-pointer"
          aria-label={`${star} star${star > 1 ? "s" : ""}`}
        >
          {icon}
        </button>
      );
    })}
  </div>
);

const ReviewCard = ({ review }) => (
  <article className="reveal-item rounded-2xl border border-base-border bg-base-card/80 p-6 md:p-7">
    <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
      <div>
        <p className="font-semibold tracking-wide">{review.name}</p>
        <p className="text-xs text-gray-500 mt-1">{review.role}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <Stars value={review.rating} />
        <p className="text-[11px] text-gray-500">{review.date}</p>
      </div>
    </div>

    <p className="text-sm text-gray-300 leading-relaxed">{review.comment}</p>

    {review.response && (
      <div className="mt-5 ml-0 sm:ml-6 rounded-xl border border-brand-blue/20 bg-base-panel/80 p-4">
        <div className="flex items-center gap-2 text-brand-blue text-xs font-bold tracking-widest mb-2">
          <CornerDownRight size={14} />
          RESPONSE
        </div>
        <p className="text-sm text-gray-200 leading-relaxed">{review.response.text}</p>
        <p className="text-[11px] text-gray-500 mt-3">
          {review.response.author} · {review.response.date}
        </p>
      </div>
    )}
  </article>
);

const Reviews = () => {
  const containerRef = useScrollReveal(".reveal-item");
  const [userReviews, setUserReviews] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ state: "idle", text: "" });

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
      if (Array.isArray(stored)) setUserReviews(stored);
    } catch {
      setUserReviews([]);
    }
  }, []);

  const allReviews = useMemo(
    () => [...userReviews, ...featuredReviews],
    [userReviews]
  );

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const name = form.name.trim();
    const comment = form.comment.trim();
    if (!name || !comment) {
      setStatus({ state: "error", text: "Please add your name and review." });
      return;
    }

    const newReview = {
      id: `user-${Date.now()}`,
      name,
      role: form.role.trim() || "Visitor",
      rating: Number(form.rating) || 5,
      date: formatDate(),
      comment,
      response: {
        author: ownerName,
        date: formatDate(),
        text: `Thank you, ${name.split(" ")[0]}. I appreciate the review and will follow up if you need anything else on the project.`,
      },
    };

    const next = [newReview, ...userReviews];
    setUserReviews(next);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    setForm(emptyForm);
    setStatus({ state: "success", text: "Review posted. A response is waiting below." });
  };

  return (
    <section id="reviews" className="py-20 md:py-28 border-b border-base-border">
      <div ref={containerRef} className="section-container">
        <div className="reveal-item flex items-end justify-between mb-10 pb-6 border-b border-base-border gap-6">
          <div>
            <p className="eyebrow mb-3">Testimonials</p>
            <h2 className="font-display text-2xl md:text-3xl">REVIEWS & RESPONSES</h2>
          </div>
          <p className="hidden sm:block text-xs tracking-widest text-gray-400">
            {allReviews.length} CLIENT NOTES
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.15fr_0.85fr] gap-10 items-start">
          <div className="space-y-5">
            {allReviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>

          <form
            onSubmit={handleSubmit}
            className="reveal-item rounded-2xl border border-base-border bg-base-panel/80 p-6 md:p-8 lg:sticky lg:top-8"
          >
            <h3 className="font-display text-xl mb-2">LEAVE A REVIEW</h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Share your experience. A response from {profile.firstName} will appear with your review.
            </p>

            <div className="space-y-4">
              <input
                required
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="w-full bg-base-black border border-base-border rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-blue transition-colors"
              />
              <input
                name="role"
                value={form.role}
                onChange={handleChange}
                placeholder="Role or company"
                className="w-full bg-base-black border border-base-border rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-blue transition-colors"
              />
              <div>
                <p className="text-xs text-gray-400 mb-2 tracking-wide">Rating</p>
                <Stars
                  value={form.rating}
                  onSelect={(rating) => setForm({ ...form, rating })}
                />
              </div>
              <textarea
                required
                rows={5}
                name="comment"
                value={form.comment}
                onChange={handleChange}
                placeholder="Your review"
                className="w-full bg-base-black border border-base-border rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-blue transition-colors resize-none"
              />
              <button
                type="submit"
                className="w-full inline-flex items-center justify-center gap-2 bg-gradient-to-r from-brand-blue to-brand-orange hover:from-brand-blue-light hover:to-brand-orange-light text-black font-bold tracking-wider rounded-lg py-3 text-sm transition-all shadow-[0_4px_20px_rgba(0,210,255,0.25)] cursor-pointer"
              >
                POST REVIEW <Send size={14} />
              </button>
              {status.text && (
                <p
                  className={`text-xs ${
                    status.state === "success" ? "text-green-400" : "text-red-400"
                  }`}
                >
                  {status.text}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Reviews;
