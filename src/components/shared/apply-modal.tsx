"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  type FormEvent,
} from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, CheckCircle, Loader2 } from "lucide-react";

/* ── Context ── */

type ModalContextType = { open: () => void };
const ModalContext = createContext<ModalContextType>({ open: () => {} });
export const useApplyModal = () => useContext(ModalContext);

/* ── Provider + Modal ── */

type FormState = "idle" | "submitting" | "success";

export function ApplyModalProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [formState, setFormState] = useState<FormState>("idle");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const overlayRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);

  const open = useCallback(() => {
    setIsOpen(true);
    setFormState("idle");
    setErrors({});
  }, []);

  const close = useCallback(() => {
    setIsOpen(false);
    setTimeout(() => {
      setFormState("idle");
      setErrors({});
    }, 300);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      setTimeout(() => nameRef.current?.focus(), 400);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [close]);

  function validate(fd: FormData) {
    const e: Record<string, string> = {};
    const name = (fd.get("name") as string)?.trim();
    const email = (fd.get("email") as string)?.trim();
    const phone = (fd.get("phone") as string)?.trim();

    if (!name || name.length < 2) e.name = "Please enter your name.";
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
      e.email = "Please enter a valid email.";
    if (!phone || phone.length < 6) e.phone = "Please enter a valid number.";

    return e;
  }

  async function handleSubmit(ev: FormEvent<HTMLFormElement>) {
    ev.preventDefault();
    const fd = new FormData(ev.currentTarget);
    const errs = validate(fd);

    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }

    setErrors({});
    setFormState("submitting");

    // Simulate submission (replace with real API call)
    await new Promise((r) => setTimeout(r, 1500));
    setFormState("success");
  }

  return (
    <ModalContext.Provider value={{ open }}>
      {children}

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center">
            {/* Overlay */}
            <motion.div
              ref={overlayRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm"
              onClick={close}
            />

            {/* Glass modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{
                duration: 0.35,
                ease: [0.16, 1, 0.3, 1],
              }}
              role="dialog"
              aria-modal="true"
              aria-label="Apply to StarBeta"
              className="relative z-10 mx-4 w-full max-w-[460px] overflow-hidden rounded-[24px] border border-white/[0.08] bg-white/[0.04] shadow-[0_32px_100px_rgba(0,0,0,0.5)] backdrop-blur-xl"
            >
              {/* Inner glow border */}
              <div className="pointer-events-none absolute inset-0 rounded-[24px] ring-1 ring-inset ring-white/[0.06]" />

              {/* Close button */}
              <button
                onClick={close}
                className="absolute right-4 top-4 z-20 flex h-8 w-8 items-center justify-center rounded-full bg-white/[0.06] text-white/50 transition-all duration-200 hover:bg-white/[0.12] hover:text-white/80"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="p-8 md:p-10">
                <AnimatePresence mode="wait">
                  {formState === "success" ? (
                    <motion.div
                      key="success"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col items-center py-8 text-center"
                    >
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{
                          delay: 0.15,
                          duration: 0.5,
                          ease: [0.16, 1, 0.3, 1],
                        }}
                      >
                        <CheckCircle className="h-12 w-12 text-emerald-400" strokeWidth={1.5} />
                      </motion.div>
                      <h3 className="mt-5 text-2xl font-semibold tracking-[-0.01em] text-white">
                        Application Received
                      </h3>
                      <p className="mt-3 max-w-[320px] text-[15px] leading-relaxed text-white/50">
                        Thank you for your interest. We review every
                        submission personally and will be in touch within 10
                        business days.
                      </p>
                      <button
                        onClick={close}
                        className="mt-8 inline-flex h-11 items-center rounded-full bg-white/[0.08] px-6 text-sm font-medium text-white/70 transition-all duration-200 hover:bg-white/[0.14] hover:text-white"
                      >
                        Close
                      </button>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="form"
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* Header */}
                      <div className="mb-8">
                        <h3 className="text-2xl font-semibold tracking-[-0.01em] text-white">
                          Apply to StarBeta
                        </h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-white/40">
                          Tell us a little about yourself. We&rsquo;ll take it
                          from here.
                        </p>
                      </div>

                      {/* Form */}
                      <form onSubmit={handleSubmit} noValidate>
                        <div className="space-y-4">
                          <Field
                            ref={nameRef}
                            label="Name"
                            name="name"
                            placeholder="Your full name"
                            error={errors.name}
                            disabled={formState === "submitting"}
                          />
                          <Field
                            label="Email"
                            name="email"
                            type="email"
                            placeholder="you@company.com"
                            error={errors.email}
                            disabled={formState === "submitting"}
                          />
                          <Field
                            label="Phone"
                            name="phone"
                            type="tel"
                            placeholder="+1 (555) 000-0000"
                            error={errors.phone}
                            disabled={formState === "submitting"}
                          />
                          <div>
                            <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-white/30">
                              Notes
                              <span className="ml-1 normal-case tracking-normal text-white/20">
                                (optional)
                              </span>
                            </label>
                            <textarea
                              name="notes"
                              rows={3}
                              disabled={formState === "submitting"}
                              placeholder="Tell us briefly about your AI venture idea..."
                              className="w-full resize-none rounded-xl border border-white/[0.06] bg-white/[0.04] px-4 py-3 text-[15px] text-white placeholder-white/20 outline-none transition-all duration-200 focus:border-white/[0.16] focus:bg-white/[0.06] focus:ring-1 focus:ring-white/[0.08] disabled:opacity-40"
                            />
                          </div>
                        </div>

                        <button
                          type="submit"
                          disabled={formState === "submitting"}
                          className="group mt-8 flex h-12 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-ink-950 transition-all duration-200 hover:bg-white/90 hover:scale-[1.01] active:scale-[0.99] disabled:pointer-events-none"
                        >
                          {formState === "submitting" ? (
                            <Loader2 className="h-5 w-5 animate-spin" />
                          ) : (
                            <>
                              Submit Application
                              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                            </>
                          )}
                        </button>
                      </form>

                      <p className="mt-4 text-center text-[11px] leading-relaxed text-white/20">
                        By submitting, you agree to our Privacy Policy and Terms
                        of Service.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </ModalContext.Provider>
  );
}

/* ── Field ── */

import { forwardRef } from "react";

interface FieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
}

const Field = forwardRef<HTMLInputElement, FieldProps>(
  ({ label, name, type = "text", placeholder, error, disabled }, ref) => (
    <div>
      <label className="mb-1.5 block text-xs font-medium uppercase tracking-[0.06em] text-white/30">
        {label}
      </label>
      <input
        ref={ref}
        name={name}
        type={type}
        placeholder={placeholder}
        disabled={disabled}
        className={`h-11 w-full rounded-xl border bg-white/[0.04] px-4 text-[15px] text-white placeholder-white/20 outline-none transition-all duration-200 focus:bg-white/[0.06] focus:ring-1 disabled:opacity-40 ${
          error
            ? "border-red-400/40 focus:border-red-400/60 focus:ring-red-400/20"
            : "border-white/[0.06] focus:border-white/[0.16] focus:ring-white/[0.08]"
        }`}
      />
      <AnimatePresence>
        {error && (
          <motion.p
            initial={{ opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -4, height: 0 }}
            className="mt-1 text-xs text-red-400/80"
          >
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  )
);

Field.displayName = "Field";

/* ── Trigger Button ── */

export function ApplyButton({
  children,
  className,
  variant = "dark",
}: {
  children?: React.ReactNode;
  className?: string;
  variant?: "dark" | "light" | "ghost";
}) {
  const { open } = useApplyModal();

  const base = "inline-flex items-center justify-center rounded-full font-semibold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] cursor-pointer";

  const variants = {
    dark: "h-12 px-8 bg-ink-950 text-ink-0 text-sm uppercase tracking-[0.04em]",
    light:
      "h-14 px-10 bg-ink-0 text-ink-950 text-sm uppercase tracking-[0.04em] hover:bg-ink-100",
    ghost:
      "h-10 px-5 bg-ink-950 text-ink-0 text-sm font-semibold",
  };

  return (
    <button
      onClick={open}
      className={`${base} ${variants[variant]} ${className ?? ""}`}
    >
      {children ?? "Apply to StarBeta"}
    </button>
  );
}
