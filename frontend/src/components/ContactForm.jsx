import { useState } from "react";

export default function ContactForm() {
  const [result, setResult] = useState("");
  const [status, setStatus] = useState("idle");

  const onSubmit = async (event) => {
    event.preventDefault();
    setStatus("loading");
    setResult("Sending....");

    const formData = new FormData(event.target);
    formData.append("access_key", "3d6b40a5-80f3-4c98-9b79-9334552c321b");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setResult("Success! Your message has been sent.");
        setStatus("success");
        event.target.reset();
      } else {
        setResult(data.message || "Error submitting form");
        setStatus("error");
      }
    } catch {
      setResult("Error submitting form. Please try again.");
      setStatus("error");
    }
  };

  return (
    <form onSubmit={onSubmit} className="space-y-4">
      <input
        type="text"
        name="name"
        placeholder="Your Name"
        required
        className="w-full bg-base-panel border border-base-border rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-blue transition-colors"
      />
      <input
        type="email"
        name="email"
        placeholder="Your Email"
        required
        className="w-full bg-base-panel border border-base-border rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-blue transition-colors"
      />
      <textarea
        name="message"
        placeholder="Your Message"
        required
        rows={4}
        className="w-full bg-base-panel border border-base-border rounded-lg px-4 py-3 text-sm outline-none focus:border-brand-blue transition-colors resize-none"
      ></textarea>
      <button
        type="submit"
        disabled={status === "loading"}
        className="w-full bg-gradient-to-r from-brand-blue to-brand-orange hover:from-brand-blue-light hover:to-brand-orange-light text-black font-bold tracking-wider rounded-lg py-3 text-sm transition-all shadow-[0_4px_20px_rgba(0,210,255,0.25)] disabled:opacity-60 cursor-pointer"
      >
        {status === "loading" ? "Submitting..." : "Submit"}
      </button>
      {result && (
        <p
          className={`text-xs ${
            status === "success" ? "text-green-400" : "text-red-400"
          }`}
        >
          {result}
        </p>
      )}
    </form>
  );
}
