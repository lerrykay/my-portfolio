
"use client";

import { useRef, useState } from "react";
import { motion } from "framer-motion";

import {
  Mail,
  MapPin,
  Send,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedinIn,
  FaWhatsapp,
} from "react-icons/fa";

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [status, setStatus] = useState<"success" | "error" | null>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setIsSubmitting(true);
    setStatus(null);
    setErrorMessage("");

    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      setStatus("error");
      setErrorMessage(
        "Access key is missing. Please check your environment configuration."
      );
      setIsSubmitting(false);
      return;
    }

    try {
      const formData = new FormData(event.currentTarget);

      formData.append("access_key", accessKey);
      formData.append(
        "subject",
        "New Portfolio Contact Message"
      );
      formData.append(
        "from_name",
        "Portfolio Contact Form"
      );

      const response = await fetch(
        "https://api.web3forms.com/submit",
        {
          method: "POST",
          body: formData,
        }
      );

      const result = await response.json();

      if (result.success) {
        setStatus("success");
        formRef.current?.reset();
      } else {
        setStatus("error");
        setErrorMessage(
          result.message ||
            "Something went wrong. Please try again."
        );
      }
    } catch {
      setStatus("error");
      setErrorMessage(
        "Unable to send your message. Please check your internet connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-white px-6 py-20 text-gray-900 dark:bg-zinc-950 dark:text-white"
    >
      {/* Background Grid */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.04]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(to right, currentColor 1px, transparent 1px), linear-gradient(to bottom, currentColor 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">

        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
            Let&apos;s Connect
          </h2>

          <p className="mt-2 text-muted-foreground">
            Have a project or opportunity in mind? Let&apos;s talk.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid gap-12 lg:grid-cols-2">

          {/* Left Side */}
          <div className="flex flex-col justify-center">

            <h3 className="max-w-md text-3xl font-bold leading-tight sm:text-4xl">
              Let&apos;s build something
              <span className="text-emerald-500">
                {" "}meaningful{" "}
              </span>
              together.
            </h3>

            <p className="mt-6 max-w-lg leading-7 text-muted-foreground">
              I&apos;m open to professional opportunities,
              collaborations, and interesting projects.
              Whether you have an idea, an opportunity, or
              simply want to connect, I&apos;d be glad to hear
              from you.
            </p>

            {/* Contact Information */}
            <div className="mt-10 space-y-6">

              {/* Email */}
              <a
                href="mailto:adeniyiolalekanquadri@gmail.com"
                className="group flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 transition-colors group-hover:bg-emerald-500/20 dark:text-emerald-400">
                  <Mail size={21} />
                </div>

                <div className="min-w-0">
                  <p className="text-sm text-muted-foreground">
                    Email
                  </p>

                  <p className="break-all font-medium transition-colors group-hover:text-emerald-500">
                    adeniyiolalekanquadri@gmail.com
                  </p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/2348143439831"
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 transition-colors group-hover:bg-emerald-500/20 dark:text-emerald-400">
                  <FaWhatsapp size={22} />
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    WhatsApp
                  </p>

                  <p className="font-medium transition-colors group-hover:text-emerald-500">
                    +234 814 343 9831
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                  <MapPin size={21} />
                </div>

                <div>
                  <p className="text-sm text-muted-foreground">
                    Location
                  </p>

                  <p className="font-medium">
                    Nigeria
                  </p>
                </div>
              </div>

            </div>

            {/* Social Links */}
            <div className="mt-10">

              <p className="mb-4 text-sm font-semibold">
                FIND ME ONLINE
              </p>

              <div className="flex items-center gap-4">

                {/* GitHub */}
                <a
                  href="https://github.com/lerrykay"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my GitHub profile"
                  title="GitHub"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-gray-300 bg-gray-100 text-gray-900 transition-all duration-300 hover:-translate-y-1 hover:border-gray-500 hover:bg-gray-200 hover:shadow-md dark:border-zinc-700 dark:bg-zinc-900 dark:text-white dark:hover:bg-zinc-800"
                >
                  <FaGithub size={22} />
                </a>

                {/* LinkedIn */}
                <a
                  href="https://www.linkedin.com/in/adeniyi-olalekan-5603b144a/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Visit my LinkedIn profile"
                  title="LinkedIn"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-blue-500/20 bg-blue-500/10 text-[#0A66C2] transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/50 hover:bg-blue-500/20 hover:shadow-md"
                >
                  <FaLinkedinIn size={21} />
                </a>

                {/* WhatsApp */}
                <a
                  href="https://wa.me/2348143439831"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Contact me on WhatsApp"
                  title="WhatsApp"
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 text-emerald-600 transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/50 hover:bg-emerald-500/20 hover:shadow-md dark:text-emerald-400"
                >
                  <FaWhatsapp size={22} />
                </a>

              </div>
            </div>
          </div>

          {/* Right Side - Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="rounded-2xl border border-emerald-500/20 bg-white/70 p-6 shadow-[0_5px_25px_rgba(16,185,129,0.12)] backdrop-blur-md dark:bg-zinc-900/70 sm:p-8"
          >

            <h3 className="text-xl font-semibold">
              Send Me a Message
            </h3>

            <p className="mt-2 text-sm text-muted-foreground">
              I&apos;d be glad to hear from you.
            </p>

            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="mt-8 space-y-5"
            >

              {/* Spam Protection */}
              <input
                type="checkbox"
                name="botcheck"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Name */}
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your name"
                  required
                  maxLength={100}
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                />
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Email
                </label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  maxLength={150}
                  className="w-full rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                />
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  Your Message
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  required
                  maxLength={5000}
                  className="w-full resize-none rounded-xl border border-border bg-transparent px-4 py-3 text-sm outline-none transition-all placeholder:text-muted-foreground focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/10"
                />
              </div>

              {/* Success Message */}
              {status === "success" && (
                <div
                  role="status"
                  className="flex items-center gap-2 rounded-xl border border-emerald-500/20 bg-emerald-500/10 p-4 text-sm text-emerald-600 dark:text-emerald-400"
                >
                  <CheckCircle2 size={19} />
                  Your message has been sent successfully!
                </div>
              )}

              {/* Error Message */}
              {status === "error" && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-500/20 bg-red-500/10 p-4 text-sm text-red-600 dark:text-red-400"
                >
                  <AlertCircle size={19} />
                  {errorMessage}
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3 font-semibold text-white transition-all hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <Loader2
                      size={18}
                      className="animate-spin"
                    />
                    Sending Message...
                  </>
                ) : (
                  <>
                    Send Message
                    <Send size={17} />
                  </>
                )}
              </button>

              <p className="text-xs text-muted-foreground">
                Your message will be delivered directly to my email.
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
