"use client";

import { useState } from "react";
import Image from "next/image";
export default function QualificationPage() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({
    email: "",
    phone: "",
    frequency: "",
    contentFor: "",
    quality: "",
    budget: "",
  });

  const isStepOneValid = form.email.trim() !== "";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-sm p-6 sm:p-8">

        {/* Progress */}
        <div className="mb-6">
          <div className="h-1 w-full bg-gray-200 rounded">
            <div
              className={`h-1 bg-red-600 rounded transition-all`}
              style={{ width: step === 1 ? "50%" : "100%" }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">STEP {step} / 2</p>
        </div>

        {/* Logo */}
        <div className="mb-6">
          <Image
            src="/Asset/main_logo.png"
            alt="Jumper Media"
            width={200}
            height={200}
            style={{
              width: "72px",
              height: "72px",
              transform: "scale(1.6)",
              transformOrigin: "left center"
            }}
          />
        </div>

        {/* STEP 1 */}
        {step === 1 && (
          <div className="space-y-5 ">
            <h2 className="text-xl font-semibold">
              Let’s Get Started with Northern Post Production
            </h2>

            {/* Email */}
            <div>
              <label className="text-sm font-medium">Email Address</label>
              <input
                type="email"
                value={form.email}
                onChange={(e) =>
                  setForm({ ...form, email: e.target.value })
                }
                className={`mt-1 w-full rounded-lg border px-4 py-2 text-sm outline-none ${!form.email
                    ? "border-red-500"
                    : "border-gray-300 focus:border-blue-500"
                  }`}
                placeholder="Enter your email"
              />
              {!form.email && (
                <p className="text-xs text-red-500 mt-1">
                  Email is required
                </p>
              )}
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-medium">Phone Number</label>
              <input
                type="tel"
                value={form.phone}
                onChange={(e) =>
                  setForm({ ...form, phone: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
                placeholder="Phone number"
              />
            </div>

            <button
              disabled={!isStepOneValid}
              onClick={() => setStep(2)}
              className={`w-full rounded-lg py-3 text-white font-medium transition ${isStepOneValid
                  ? "bg-red-700 hover:bg-red-600"
                  : "bg-gray-300 cursor-not-allowed"
                }`}
            >
              Continue
            </button>
          </div>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold">
              Tell us a little about yourself before you send your edits!
            </h2>

            {/* Frequency */}
            <SelectField
              label="How often do you typically need video editing support?"
              value={form.frequency}
              onChange={(v) => setForm({ ...form, frequency: v })}
              options={[
                "One-off",
                "Monthly",
                "Weekly",
                "Daily",
              ]}
            />

            {/* Content For */}
            <SelectField
              label="Who’s the content for, mostly?"
              value={form.contentFor}
              onChange={(v) => setForm({ ...form, contentFor: v })}
              options={[
                "YouTube",
                "Instagram / Reels",
                "Business / Ads",
                "Personal",
              ]}
            />

            {/* Quality */}
            <div>
              <label className="text-sm font-medium">
                What’s the typical quality of the footage you provide?
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                {[
                  "Shot on DSLR/mirrorless or pro gear – well lit and planned",
                  "iPhone or casual but decent",
                  "A mix — some polished, some raw",
                  "Pretty rough — I usually just wing it",
                ].map((item) => (
                  <button
                    key={item}
                    onClick={() =>
                      setForm({ ...form, quality: item })
                    }
                    className={`rounded-lg border px-4 py-2 text-sm text-left ${form.quality === item
                        ? "border-blue-600 bg-blue-50"
                        : "border-gray-300"
                      }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>

            {/* Budget */}
            <SelectField
              label="What do you typically budget for video editing per project?"
              value={form.budget}
              onChange={(v) => setForm({ ...form, budget: v })}
              options={[
                "$50 – $100",
                "$100 – $300",
                "$300 – $500",
                "$500+",
              ]}
            />

            {/* Buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => setStep(1)}
                className="w-full sm:w-auto px-6 py-3 rounded-lg border border-gray-300"
              >
                Back
              </button>

              <button
                className="w-full sm:flex-1 px-6 py-3 rounded-lg bg-red-700 text-white font-medium hover:bg-red-600"
              >
                Continue
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

/* Reusable Select */
function SelectField({ label, value, onChange, options }) {
  return (
    <div>
      <label className="text-sm font-medium">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 w-full rounded-lg border border-gray-300 px-4 py-2 text-sm outline-none focus:border-blue-500"
      >
        <option value="">Select Answer</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}
