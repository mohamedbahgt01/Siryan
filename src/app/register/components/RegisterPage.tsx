"use client"
import { supabase } from "@/supabase";
import Link from "next/link";
import { useState } from "react";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleRegister(e: React.FormEvent) {
    e.preventDefault();

    try {
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        alert(error.message);
      } else {
        alert("Account Created Check your email to verify!");
        console.log(data);
      }
    } catch (err) {
      console.error("Fetch error:", err);
      alert("Something went wrong with the network.");
    }
  }

  return (
   <div className="min-h-screen bg-[#f9f8f6] flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        
        <div className="p-8 md:p-10">
          {/* Header */}
          <h1 className="text-3xl font-bold text-[#1a2b49] mb-8">Create your Account</h1>

          {/* Sub-header */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-[#1a2b49] mb-2">Personal Information</h2>
            <p className="text-gray-500 text-sm md:text-base">
              Please provide your legal name, contact details, and create a password to set up your profile.
            </p>
          </div>

          {/* Form */}
          {/* نقلنا الـ onSubmit للـ form نفسه */}
          <form className="space-y-6" onSubmit={handleRegister}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* First Name */}
              <div className="space-y-2">
                <label htmlFor="firstName" className="block text-sm font-semibold text-[#1a2b49]">
                  First Name
                </label>
                <input
                  type="text"
                  id="firstName"
                  placeholder="Dr. Jane"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ce125d] focus:border-transparent transition-colors text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label htmlFor="lastName" className="block text-sm font-semibold text-[#1a2b49]">
                  Last Name
                </label>
                <input
                  type="text"
                  id="lastName"
                  placeholder="Doe"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ce125d] focus:border-transparent transition-colors text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Professional Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-[#1a2b49]">
                  Professional Email
                </label>
                <input
                  type="email"
                  id="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="jane.doe@hospital.org"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ce125d] focus:border-transparent transition-colors text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Password */}
              <div className="space-y-2">
                <label htmlFor="password" className="block text-sm font-semibold text-[#1a2b49]">
                  Password
                </label>
                <input
                 value={password}
                onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  id="password"
                  placeholder="••••••••"
                  required
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ce125d] focus:border-transparent transition-colors text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Phone Number */}
              <div className="space-y-2">
                <label htmlFor="phone" className="block text-sm font-semibold text-[#1a2b49]">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  placeholder="+1 (555) 000-0000"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ce125d] focus:border-transparent transition-colors text-gray-700 placeholder-gray-400"
                />
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <label htmlFor="dob" className="block text-sm font-semibold text-[#1a2b49]">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="dob"
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#ce125d] focus:border-transparent transition-colors text-gray-700 bg-white"
                />
              </div>


            </div>

            {/* Footer Buttons */}
            <div className="pt-8 mt-4 border-t border-gray-100 flex items-center justify-between">
              <Link 
              href={'/'}
                type="button"
                className="px-4 py-2 text-sm font-bold text-[#1a2b49] hover:text-gray-500 transition-colors"
                
              >
                Cancel
              </Link>
              <button
                
                type="submit"
                className="px-8 py-3 bg-[#ce125d] hover:bg-[#a80f4c] text-white text-sm font-bold rounded-lg shadow-sm transition-colors flex items-center gap-2"
              >
                Create Account
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </div>
          </form>

        </div>
      </div>
    </div>
  );
}