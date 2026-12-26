"use client";

import { useActionState, useState } from "react";
import { Arrow } from "@/components/arrow";
import { BUDGET_RANGES, PROJECT_TYPES, TIMELINES } from "@/lib/enquiry";
import { submitContact, type ContactState } from "./actions";

const initialState: ContactState = { status: "idle" };

const STEPS = [
  { n: 1, label: "The work" },
  { n: 2, label: "The project" },
  { n: 3, label: "You" },
] as const;

export function ProjectWizard() {
  const [state, formAction, pending] = useActionState(
    submitContact,
    initialState
  );
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState("");
  const [budget, setBudget] = useState("");
  const [timeline, setTimeline] = useState("");
  const [message, setMessage] = useState("");
  const [stepError, setStepError] = useState("");

  if (state.status === "success") {
    return (
      <div role="status">
        <h2 className="display text-[clamp(2.5rem,5vw,4.5rem)]">
          Brief received. Thank you.
        </h2>
        <p className="mt-6 max-w-[44ch] text-lg leading-relaxed">
          We read every one. Expect a reply from a real person within two
          working days.
        </p>
      </div>
    );
  }

  const next = () => {
    if (step === 1 && !projectType) {
      setStepError("Pick the closest fit. You can change your mind later.");
      return;
    }
    if (step === 2 && !message.trim()) {
      setStepError("A few sentences is enough. It makes our first reply useful.");
      return;
    }
    setStepError("");
    setStep(step + 1);
  };

  const back = () => {
    setStepError("");
    setStep(step - 1);
  };

  return (
    <form action={formAction} className="relative max-w-2xl space-y-10">
      {/* Honeypot — visually hidden, off-screen, skipped by keyboard and screen
          readers. Real users never see it; bots that fill every input get
          silently dropped by the action. */}
      <div
        className="pointer-events-none absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
        aria-hidden
      >
        <label>
          Website
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            defaultValue=""
          />
        </label>
      </div>

      {/* Values from earlier steps ride along as hidden fields so the final
          submit carries the whole wizard. */}
      <input type="hidden" name="projectType" value={projectType} />
      <input type="hidden" name="budget" value={budget} />
      <input type="hidden" name="timeline" value={timeline} />
      {step !== 2 && <input type="hidden" name="message" value={message} />}

      {/* Progress */}
      <div className="flex items-center justify-between">
        <p className="font-semibold" aria-live="polite">
          Step {step} of {STEPS.length}: {STEPS[step - 1].label}
        </p>
        <div className="flex gap-1" aria-hidden>
          {STEPS.map((s) => (
            <span
              key={s.n}
              className={`h-2 w-10 transition-colors duration-300 ${
                s.n <= step ? "bg-ink" : "bg-ink/15"
              }`}
            />
          ))}
        </div>
      </div>

      {/* Step 1 — what do you need */}
      {step === 1 && (
        <fieldset>
          <legend className="text-3xl font-bold leading-tight tracking-[-0.025em] lg:text-4xl">
            What kind of work do you need?
          </legend>
          <div className="mt-8 grid gap-2 sm:grid-cols-2">
            {PROJECT_TYPES.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => {
                  setProjectType(t);
                  setStepError("");
                }}
                aria-pressed={projectType === t}
                className={`min-h-20 px-5 py-4 text-left text-xl font-bold tracking-[-0.015em] transition-colors duration-200 ${
                  projectType === t
                    ? "bg-ink text-marigold"
                    : "bg-ink/[0.07] hover:bg-marigold"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </fieldset>
      )}

      {/* Step 2 — the project */}
      {step === 2 && (
        <div className="space-y-8">
          <label className="block">
            <span className="block text-3xl font-bold leading-tight tracking-[-0.025em] lg:text-4xl">
              Tell us about the project.
            </span>
            <textarea
              name="message"
              rows={5}
              required
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                if (e.target.value.trim()) setStepError("");
              }}
              maxLength={4000}
              placeholder="What you're making, who it's for, and anything already decided."
              className="field mt-6 resize-y"
            />
          </label>

          <div className="grid gap-8 sm:grid-cols-2">
            <label className="block">
              <span className="font-semibold">
                Budget (optional)
              </span>
              <select
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                className="field"
              >
                <option value="">Select one…</option>
                {BUDGET_RANGES.map((b) => (
                  <option key={b} value={b}>
                    {b}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="font-semibold">
                Timeline (optional)
              </span>
              <select
                value={timeline}
                onChange={(e) => setTimeline(e.target.value)}
                className="field"
              >
                <option value="">Select one…</option>
                {TIMELINES.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>
      )}

      {/* Step 3 — about you */}
      {step === 3 && (
        <div className="space-y-8">
          <div>
            <p className="text-3xl font-bold leading-tight tracking-[-0.025em] lg:text-4xl">
              Where should we send our reply?
            </p>
            <div className="mt-5 flex flex-wrap gap-2 font-semibold">
              {[projectType, budget, timeline].filter(Boolean).map((v) => (
                <span
                  key={v}
                  className="bg-marigold px-3 py-1"
                >
                  {v}
                </span>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <label className="block">
              <span className="font-semibold">
                Your name
              </span>
              <input
                type="text"
                name="name"
                required
                autoComplete="name"
                className="field"
              />
            </label>
            <label className="block">
              <span className="font-semibold">
                Email
              </span>
              <input
                type="email"
                name="email"
                required
                autoComplete="email"
                className="field"
              />
            </label>
          </div>
          <label className="block">
            <span className="font-semibold">
              Company / brand (optional)
            </span>
            <input
              type="text"
              name="company"
              autoComplete="organization"
              className="field"
            />
          </label>
        </div>
      )}

      {(stepError || state.status === "error") && (
        <p role="alert" className="font-semibold text-[#b3261e]">
          {stepError || (state.status === "error" ? state.message : "")}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        {step > 1 && (
          <button
            type="button"
            onClick={back}
            className="btn btn-ghost"
          >
            Back
          </button>
        )}
        {step < STEPS.length ? (
          <button
            type="button"
            onClick={next}
            className="btn"
          >
            Continue
            <Arrow />
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            className="btn disabled:opacity-60"
          >
            {pending ? "Sending…" : "Send brief"}
            {!pending && <Arrow />}
          </button>
        )}
        {step === STEPS.length && (
          <p className="ml-2 text-ink/75">We reply within two working days.</p>
        )}
      </div>
    </form>
  );
}
