"use client";

import Link from "next/link";
import Image from "next/image";
import {
  HiOutlineUser,
  HiOutlineEnvelope,
  HiOutlinePhone,
  HiOutlineIdentification,
  HiOutlineCalendarDays,
  HiOutlineLockClosed,
  HiOutlineLockOpen,
  HiOutlineArrowRight,
  HiOutlineChevronDown,
} from "react-icons/hi2";
import { AuthFormField } from "./AuthFormField";

/**
 * Registration form card with glassmorphic styling.
 * Includes all fields from the reference: name, email, phone, national ID,
 * date of birth, gender, password, confirm password, and terms.
 */
export function RegisterForm() {
  return (
    <div className="w-full max-w-2xl bg-white/70 backdrop-blur-xl border border-white/80 shadow-[0_4px_30px_rgba(0,64,64,0.05)] rounded-xl p-8 relative z-10 mt-12 lg:mt-0">
      {/* Header */}
      <div className="mb-8 text-center">
        <h2 className="text-2xl font-semibold text-[var(--text-primary)] mb-2">
          Create Account
        </h2>
        <p className="text-base text-[var(--text-secondary)]">
          Please fill in your details to register.
        </p>
      </div>

      <form className="space-y-6">
        {/* 2-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AuthFormField
            id="fullName"
            label="Full Name"
            icon={<HiOutlineUser className="w-5 h-5" />}
            placeholder="Dr. Jane Doe"
          />

          <AuthFormField
            id="email"
            label="Email Address"
            icon={<HiOutlineEnvelope className="w-5 h-5" />}
            type="email"
            placeholder="jane.doe@hospital.com"
          />

          <AuthFormField
            id="phone"
            label="Phone Number"
            icon={<HiOutlinePhone className="w-5 h-5" />}
            type="tel"
            placeholder="+1 (555) 000-0000"
          />

          <AuthFormField
            id="nationalId"
            label="National ID / Patient ID"
            icon={<HiOutlineIdentification className="w-5 h-5" />}
            placeholder="ID-123456789"
          />

          <AuthFormField
            id="dob"
            label="Date of Birth"
            icon={<HiOutlineCalendarDays className="w-5 h-5" />}
            type="date"
          />

          {/* Gender — custom select */}
          <AuthFormField
            id="gender"
            label="Gender"
            icon={<HiOutlineUser className="w-5 h-5" />}
          >
            <select
              id="gender"
              name="gender"
              required
              defaultValue=""
              className="w-full pl-10 pr-10 py-3 bg-[var(--surface)] border border-[var(--border)] rounded-lg text-[var(--text-primary)] focus:outline-none focus:border-[var(--primary)] focus:ring-1 focus:ring-[var(--primary)] transition-colors text-sm shadow-sm appearance-none"
            >
              <option disabled value="">
                Select Gender
              </option>
              <option value="female">Female</option>
              <option value="male">Male</option>
              <option value="non-binary">Non-binary</option>
              <option value="prefer-not-to-say">Prefer not to say</option>
            </select>
            {/* Chevron */}
            <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-[var(--text-secondary)]">
              <HiOutlineChevronDown className="w-4 h-4" />
            </div>
          </AuthFormField>
        </div>

        {/* Password Fields — Full Width */}
        <div className="space-y-6">
          <AuthFormField
            id="password"
            label="Password"
            icon={<HiOutlineLockClosed className="w-5 h-5" />}
            type="password"
            placeholder="••••••••"
          />

          <AuthFormField
            id="confirmPassword"
            label="Confirm Password"
            icon={<HiOutlineLockOpen className="w-5 h-5" />}
            type="password"
            placeholder="••••••••"
          />
        </div>

        {/* Terms Checkbox */}
        <div className="flex items-start gap-3 mt-6">
          <div className="flex items-center h-5">
            <input
              id="terms"
              type="checkbox"
              required
              className="w-4 h-4 text-[var(--primary)] bg-white border-[var(--border)] rounded focus:ring-[var(--primary)] focus:ring-2 cursor-pointer"
            />
          </div>
          <label
            htmlFor="terms"
            className="text-sm text-[var(--text-secondary)] leading-snug"
          >
            I agree to the{" "}
            <Link
              href="#"
              className="text-[var(--primary)] hover:underline font-semibold"
            >
              Terms &amp; Conditions
            </Link>{" "}
            and{" "}
            <Link
              href="#"
              className="text-[var(--primary)] hover:underline font-semibold"
            >
              Privacy Policy
            </Link>
            .
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full flex justify-center items-center gap-2 py-3 px-6 rounded-lg shadow-sm font-semibold text-sm text-white bg-[var(--primary)] hover:bg-[var(--primary)]-light focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[var(--primary)] transition-colors mt-8 cursor-pointer"
        >
          Create Account
          <HiOutlineArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Footer Link */}
      <div className="mt-8 text-center">
        <p className="text-sm text-[var(--text-secondary)]">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-[var(--primary)] hover:underline"
          >
            Log In
          </Link>
        </p>
      </div>
    </div>
  );
}
