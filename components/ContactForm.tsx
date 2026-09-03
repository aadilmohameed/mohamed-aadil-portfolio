"use client";

import { useEffect, useRef, useState, FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { Send, CheckCircle2, Loader2, AlertTriangle, X } from "lucide-react";

const EMAILJS_SERVICE_ID = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;
const EMAILJS_AUTOREPLY_TEMPLATE_ID = process.env.NEXT_PUBLIC_EMAILJS_AUTOREPLY_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FormState = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

type ToastState = {
  type: "success" | "error";
  message: string;
} | null;

function validate(form: FormState): FieldErrors {
  const errors: FieldErrors = {};

  const name = form.name.trim();
  const email = form.email.trim();
  const subject = form.subject.trim();
  const message = form.message.trim();

  if (!name) errors.name = "Name is required.";
  else if (name.length < 2) errors.name = "Name looks too short.";

  if (!email) errors.email = "Email is required.";
  else if (!EMAIL_REGEX.test(email)) errors.email = "Enter a valid email address.";

  if (!subject) errors.subject = "Subject is required.";

  if (!message) errors.message = "Message is required.";
  else if (message.length < 10) errors.message = "Message should be at least 10 characters.";

  return errors;
}

export default function ContactForm({ defaultSubject = "" }: { defaultSubject?: string }) {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: defaultSubject,
    message: ""
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [toast, setToast] = useState<ToastState>(null);
  const [errorMessage, setErrorMessage] = useState("");

  const isSubmittingRef = useRef(false);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const toastTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    };
  }, []);

  const showToast = (next: ToastState) => {
    setToast(next);
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    toastTimeoutRef.current = setTimeout(() => setToast(null), 4500);
  };

  const updateField = (field: keyof FormState) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Prevent double submission (rapid double-click / repeated Enter presses).
    if (isSubmittingRef.current || status === "loading") return;

    // Honeypot check — if this hidden field has any value, it was filled by a bot.
    // Silently pretend success and stop, without sending anything through EmailJS.
    if (honeypotRef.current?.value) {
      setStatus("success");
      return;
    }

    const trimmed: FormState = {
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim()
    };

    const validationErrors = validate(trimmed);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      showToast({ type: "error", message: "Please fix the highlighted fields and try again." });
      return;
    }

    if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
      setStatus("error");
      setErrorMessage(
        "Email service is not configured yet. Please reach out directly using the contact details on this page."
      );
      showToast({
        type: "error",
        message: "Email service is not configured. Please use the contact details instead."
      });
      return;
    }

    isSubmittingRef.current = true;
    setStatus("loading");
    setErrorMessage("");

    const submittedDate = new Date().toLocaleString("en-US", {
      dateStyle: "long",
      timeStyle: "short"
    });

    const templateParams = {
      name: trimmed.name,
      email: trimmed.email,
      reply_to: trimmed.email,
      subject: trimmed.subject,
      message: trimmed.message,
      submitted_date: submittedDate
    };

    // TEMPORARY DEBUGGING — remove once auto-reply delivery is confirmed working.
    console.log("Service ID:", EMAILJS_SERVICE_ID);
    console.log("Notification Template:", EMAILJS_TEMPLATE_ID);
    console.log("Auto Reply Template:", EMAILJS_AUTOREPLY_TEMPLATE_ID);
    console.log("Public Key:", EMAILJS_PUBLIC_KEY);

    try {
      // 1. Send the enquiry notification to Mohamed Aadil.
      await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, templateParams, {
        publicKey: EMAILJS_PUBLIC_KEY
      });
      // TEMPORARY DEBUGGING — remove once auto-reply delivery is confirmed working.
      console.log("Notification email sent successfully");

      // 2. Best-effort auto-reply to the visitor. This should never block or fail
      // the overall submission — the enquiry has already been delivered above.
      if (EMAILJS_AUTOREPLY_TEMPLATE_ID) {
        try {
          // TEMPORARY DEBUGGING — remove once auto-reply delivery is confirmed working.
          console.log("Sending auto reply...");
          await emailjs.send(EMAILJS_SERVICE_ID, EMAILJS_AUTOREPLY_TEMPLATE_ID, templateParams, {
            publicKey: EMAILJS_PUBLIC_KEY
          });
          // TEMPORARY DEBUGGING — remove once auto-reply delivery is confirmed working.
          console.log("Auto reply sent successfully");
        } catch (autoReplyError) {
          console.error("Auto reply failed:", autoReplyError);
        }
      }

      setStatus("success");
      showToast({ type: "success", message: "Message sent successfully." });
      setForm({ name: "", email: "", subject: "", message: "" });
      setErrors({});
    } catch (err) {
      console.error("EmailJS send failed:", err);
      setStatus("error");
      setErrorMessage(
        "Something went wrong sending your message. Please try again, or email me directly instead."
      );
      showToast({ type: "error", message: "Failed to send your message. Please try again." });
    } finally {
      isSubmittingRef.current = false;
    }
  };

  return (
    <>
      {/* Toast notification */}
      <div className="pointer-events-none fixed inset-x-0 top-4 z-[100] flex justify-center px-4 sm:justify-end sm:px-6">
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: -16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.96 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className={`glass-card pointer-events-auto flex w-full max-w-sm items-start gap-3 border p-4 ${
                toast.type === "success"
                  ? "border-success/30 bg-success/[0.07]"
                  : "border-red-500/30 bg-red-500/[0.07]"
              }`}
            >
              <div
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full ${
                  toast.type === "success" ? "bg-success/15 text-success" : "bg-red-500/15 text-red-400"
                }`}
              >
                {toast.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <AlertTriangle className="h-4 w-4" />
                )}
              </div>
              <p className="mt-1 flex-1 text-[13px] leading-relaxed text-gray-200">{toast.message}</p>
              <button
                onClick={() => setToast(null)}
                className="mt-0.5 text-gray-500 transition-colors hover:text-white"
                aria-label="Dismiss notification"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {status === "success" ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="glass-card flex h-full flex-col items-center justify-center gap-3 p-10 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.1, duration: 0.5, type: "spring", stiffness: 200 }}
            className="flex h-16 w-16 items-center justify-center rounded-full bg-success/10"
          >
            <motion.div
              initial={{ scale: 0, rotate: -45 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 0.25, duration: 0.4, type: "spring", stiffness: 220 }}
            >
              <CheckCircle2 className="h-8 w-8 text-success" />
            </motion.div>
          </motion.div>
          <h3 className="font-display text-lg font-semibold text-white">Message Sent</h3>
          <p className="max-w-sm text-sm text-gray-400">
            Thank you for reaching out. I typically respond within 24–48 hours. A confirmation has
            also been sent to your inbox.
          </p>
          <button
            onClick={() => setStatus("idle")}
            className="btn-secondary mt-2 !py-2 !px-5 text-sm"
          >
            Send Another Message
          </button>
        </motion.div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="glass-card space-y-5 p-7 sm:p-8">
          {/* Honeypot field — hidden from real users via CSS, but visible to most bots. */}
          <div className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden" aria-hidden="true">
            <label htmlFor="company">Company</label>
            <input
              ref={honeypotRef}
              id="company"
              name="company"
              type="text"
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-gray-400">
                Name
              </label>
              <input
                value={form.name}
                onChange={updateField("name")}
                className={`w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:bg-white/[0.05] ${
                  errors.name ? "border-red-500/50 focus:border-red-500/60" : "border-white/10 focus:border-accent/50"
                }`}
                placeholder="Your full name"
              />
              {errors.name && <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>}
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-gray-400">
                Email
              </label>
              <input
                type="email"
                value={form.email}
                onChange={updateField("email")}
                className={`w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:bg-white/[0.05] ${
                  errors.email ? "border-red-500/50 focus:border-red-500/60" : "border-white/10 focus:border-accent/50"
                }`}
                placeholder="you@company.com"
              />
              {errors.email && <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>}
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-gray-400">
              Subject
            </label>
            <input
              value={form.subject}
              onChange={updateField("subject")}
              className={`w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:bg-white/[0.05] ${
                errors.subject ? "border-red-500/50 focus:border-red-500/60" : "border-white/10 focus:border-accent/50"
              }`}
              placeholder="Penetration testing engagement, SIEM deployment, etc."
            />
            {errors.subject && <p className="mt-1.5 text-xs text-red-400">{errors.subject}</p>}
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium uppercase tracking-wider text-gray-400">
              Message
            </label>
            <textarea
              rows={5}
              value={form.message}
              onChange={updateField("message")}
              className={`w-full resize-none rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-gray-600 focus:bg-white/[0.05] ${
                errors.message ? "border-red-500/50 focus:border-red-500/60" : "border-white/10 focus:border-accent/50"
              }`}
              placeholder="Tell me a little about your project or requirement..."
            />
            {errors.message && <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>}
          </div>

          {status === "error" && errorMessage && (
            <div className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-500/[0.07] p-3.5">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" />
              <p className="text-[13px] leading-relaxed text-red-300">{errorMessage}</p>
            </div>
          )}

          <button
            type="submit"
            disabled={status === "loading"}
            className="btn-primary w-full disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
          >
            {status === "loading" ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Send className="h-4 w-4" />
                Send Message
              </>
            )}
          </button>
        </form>
      )}
    </>
  );
}
