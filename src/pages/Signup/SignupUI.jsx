import React from "react";
import { Link } from "react-router-dom";
import { validateName, validateEmail, validatePassword, validatePhone } from "../../utils/validation";

const SignupUI = ({
  register,
  handleSubmit,
  watch,
  errors,
  isSubmitting,
  navigate
}) => {
  
  const password = watch?.("password");

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 via-amber-50 to-orange-50 dark:from-gray-900 dark:via-amber-900 dark:to-gray-900 pt-16 flex items-center justify-center px-4 overflow-hidden relative">
      {/* SVG Background */}
      <div className="absolute inset-0 w-full h-full -z-10 overflow-hidden">
        <svg 
          viewBox="0 0 1920 1080" 
          preserveAspectRatio="xMidYMid slice"
          className="w-full h-full"
        >
          <path d="M 0,150 Q 300,80 600,120 T 1200,100 T 1920,150 L 1920,0 L 0,0 Z" fill="#ffe4b5" opacity="0.6"/>
          <path d="M 0,300 Q 150,250 200,350 Q 250,450 150,550 Q 50,650 0,600 Z" fill="#ffefd5" opacity="0.5"/>
          <path d="M 500,400 Q 650,300 800,380 Q 950,460 900,600 Q 850,740 700,720 Q 550,700 500,600 Q 450,500 500,400 Z" fill="#fff3cd" opacity="0.6"/>
          <path d="M 1920,200 Q 1700,250 1600,300 T 1500,500 Q 1550,650 1650,700 Q 1750,750 1920,700 Z" fill="#ffe8cc" opacity="0.5"/>
          <path d="M 0,1080 L 0,900 Q 200,850 400,900 T 800,920 T 1200,880 T 1600,920 Q 1800,940 1920,900 L 1920,1080 Z" fill="#ffebcd" opacity="0.6"/>
          <path d="M 100,800 Q 250,750 350,820 Q 450,890 380,980 Q 310,1070 200,1000 Q 90,930 100,800 Z" fill="#ffe5b4" opacity="0.5"/>
          <path d="M 1400,150 Q 1550,100 1650,180 Q 1750,260 1700,350 Q 1650,440 1550,400 Q 1450,360 1400,280 Q 1350,200 1400,150 Z" fill="#fff8dc" opacity="0.6"/>
          <path d="M 300,500 Q 400,450 500,520 Q 600,590 530,680 Q 460,770 360,700 Q 260,630 300,500 Z" fill="#ffd699" opacity="0.4"/>
          <path d="M 1200,450 Q 1300,420 1380,480 Q 1460,540 1400,620 Q 1340,700 1250,650 Q 1160,600 1200,450 Z" fill="#fff4e6" opacity="0.5"/>
          <path d="M 600,600 Q 750,550 900,610 Q 1050,670 950,750 Q 850,830 700,780 Q 550,730 600,600 Z" fill="#ffe0b3" opacity="0.4"/>
          <path d="M 800,100 Q 950,60 1050,130 Q 1150,200 1080,280 Q 1010,360 900,320 Q 790,280 800,100 Z" fill="#ffedcc" opacity="0.5"/>
          <path d="M 1400,850 Q 1500,800 1600,860 Q 1700,920 1650,1000 Q 1600,1080 1500,1050 Q 1400,1020 1400,850 Z" fill="#fff9e6" opacity="0.5"/>
        </svg>
      </div>

      {/* Background shapes */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-40 -left-40 opacity-10 animate-float"></div>
      <div className="absolute w-64 h-64 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-tl-full rounded-br-full -bottom-32 -right-32 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-48 h-48 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl top-1/3 left-10 opacity-10 animate-float delay-400"></div>
      <div className="absolute w-56 h-56 bg-gradient-to-r from-amber-300 to-orange-400 rounded-bl-full rounded-tr-full bottom-1/3 right-10 opacity-10 animate-float delay-600"></div>
      <div className="absolute w-60 h-60 bg-gradient-to-r from-yellow-200/30 to-orange-300/30 rotate-45 top-20 right-20 opacity-10"></div>
      <div className="absolute w-52 h-52 bg-gradient-to-br from-amber-400/20 to-orange-500/20 clip-hexagon bottom-20 left-20 opacity-10"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
              <i className="fas fa-user-plus text-3xl text-white"></i>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Create Your <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Account</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Join our community today</p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-6 sm:p-8 animate-fade-in-up delay-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="firstName" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">First Name *</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                    <i className="fas fa-user"></i>
                  </div>
                  <input
                    id="firstName"
                    type="text"
                    {...register("firstName", {
                      required: "First name is required",
                      validate: value => validateName(value) || "Only alphabets are allowed",
                      minLength: { value: 2, message: "First name must be at least 2 characters" },
                      maxLength: { value: 50, message: "First name cannot exceed 50 characters" },
                    })}
                    placeholder="First name"
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.firstName ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                  />
                </div>
                {errors.firstName && <p className="text-red-500 text-sm mt-1">{errors.firstName.message}</p>}
              </div>

              <div>
                <label htmlFor="lastName" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Last Name *</label>
                <div className="relative">
                  <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                    <i className="fas fa-user"></i>
                  </div>
                  <input
                    id="lastName"
                    type="text"
                    {...register("lastName", {
                      required: "Last name is required",
                      validate: value => validateName(value) || "Only alphabets are allowed",
                      minLength: { value: 2, message: "Last name must be at least 2 characters" },
                      maxLength: { value: 50, message: "Last name cannot exceed 50 characters" },
                    })}
                    placeholder="Last name"
                    className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.lastName ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                  />
                </div>
                {errors.lastName && <p className="text-red-500 text-sm mt-1">{errors.lastName.message}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Email Address *</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <i className="fas fa-envelope"></i>
                </div>
                <input
                  id="email"
                  type="email"
                  {...register("email", {
                    required: "Email is required",
                    validate: value => validateEmail(value) || "Please enter a valid email address",
                    pattern: { value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i, message: "Invalid email address" },
                  })}
                  placeholder="your@email.com"
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label htmlFor="phone" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Phone Number</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <i className="fas fa-phone"></i>
                </div>
                <input
                  id="phone"
                  type="tel"
                  {...register("phone", { validate: value => !value || validatePhone(value) || "Please enter a valid phone number" })}
                  placeholder="+92 300 1234567 (optional)"
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.phone ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                />
              </div>
              {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>}
            </div>

            <div>
              <label htmlFor="password" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Password *</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <i className="fas fa-lock"></i>
                </div>
                <input
                  id="password"
                  type="password"
                  {...register("password", {
                    required: "Password is required",
                    minLength: { value: 6, message: "Password must be at least 6 characters" },
                    validate: value => validatePassword(value) || "Password must be at least 6 characters",
                  })}
                  placeholder="Create a strong password"
                  className={`w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.password ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                />
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Minimum 6 characters</p>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Confirm Password *</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <i className="fas fa-lock"></i>
                </div>
                <input
                  id="confirmPassword"
                  type="password"
                  {...register("confirmPassword", {
                    required: "Please confirm your password",
                    validate: value => value === password || "Passwords do not match",
                  })}
                  placeholder="Confirm your password"
                  className={`w-full pl-10 pr-10 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.confirmPassword ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                />
              </div>
              {errors.confirmPassword && <p className="text-red-500 text-sm mt-1">{errors.confirmPassword.message}</p>}
            </div>

            <div className="flex items-start">
              <div className="flex items-center h-5">
                <input
                  id="acceptTerms"
                  type="checkbox"
                  {...register("acceptTerms", { required: "You must accept the terms and conditions" })}
                  className="w-4 h-4 text-amber-600 border-gray-300 dark:border-gray-600 rounded focus:ring-amber-500"
                />
              </div>
              <div className="ml-3">
                <label htmlFor="acceptTerms" className="text-gray-700 dark:text-gray-300 text-sm">
                  I agree to the{" "}
                  <Link to="/terms" className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-medium">Terms and Conditions</Link>{" "}and{" "}
                  <Link to="/privacy" className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-medium">Privacy Policy</Link>
                </label>
                {errors.acceptTerms && <p className="text-red-500 text-sm mt-1">{errors.acceptTerms.message}</p>}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-xl font-semibold transition-all ${isSubmitting ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 shadow-lg hover:shadow-xl hover:scale-105 transform"}`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Creating Account...
                </div>
              ) : (
                <span className="flex items-center justify-center">
                  <i className="fas fa-user-plus mr-2"></i>
                  Create Account
                </span>
              )}
            </button>
          </form>

          <div className="flex items-center my-6">
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
            <span className="mx-4 text-gray-500 dark:text-gray-400 text-sm">OR</span>
            <div className="flex-grow border-t border-gray-300 dark:border-gray-600"></div>
          </div>

          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-300">
              Already have an account?{" "}
              <Link to="/signin" className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-semibold">Sign in here</Link>
            </p>
          </div>

          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-medium text-sm flex items-center justify-center mx-auto"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Home
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Your information is secure and encrypted. We never share your personal data.
          </p>
        </div>
      </div>

      <style jsx>{`
        .clip-hexagon {
          clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
        }
      `}</style>
    </div>
  );
};

export default SignupUI;