import React from "react";
import { Link } from "react-router-dom";

const SigninUI = ({
  register,
  handleSubmit,
  errors,
  isSubmitting,
  onSubmit,
  navigate
}) => {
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

      {/* Background shapes - Various shapes */}
      <div className="absolute w-72 h-72 sm:w-96 sm:h-96 bg-gradient-to-br from-amber-200 to-orange-300 rounded-full -top-40 -left-40 opacity-10 animate-float"></div>
      <div className="absolute w-64 h-64 bg-gradient-to-tr from-yellow-300 to-amber-400 rounded-tl-full rounded-br-full -bottom-32 -right-32 opacity-10 animate-float delay-200"></div>
      <div className="absolute w-48 h-48 bg-gradient-to-r from-orange-200 to-yellow-200 rounded-3xl top-1/3 left-10 opacity-10 animate-float delay-400"></div>
      <div className="absolute w-56 h-56 bg-gradient-to-r from-amber-300 to-orange-400 rounded-bl-full rounded-tr-full bottom-1/3 right-10 opacity-10 animate-float delay-600"></div>
      {/* Diamond shape */}
      <div className="absolute w-60 h-60 bg-gradient-to-r from-yellow-200/30 to-orange-300/30 rotate-45 top-20 right-20 opacity-10"></div>
      {/* Hexagon shape */}
      <div className="absolute w-52 h-52 bg-gradient-to-br from-amber-400/20 to-orange-500/20 clip-hexagon bottom-20 left-20 opacity-10"></div>

      <div className="max-w-md w-full relative z-10">
        <div className="text-center mb-8 animate-fade-in-up">
          <div className="inline-block mb-4">
            <div className="w-20 h-20 mx-auto bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center shadow-lg">
              <i className="fas fa-sign-in-alt text-3xl text-white"></i>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Welcome <span className="bg-gradient-to-r from-amber-500 to-orange-500 bg-clip-text text-transparent">Back</span>
          </h1>
          <p className="text-gray-600 dark:text-gray-300">Sign in to your account</p>
        </div>

        <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg rounded-2xl shadow-2xl border border-white/20 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Email Address *</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <i className="fas fa-envelope"></i>
                </div>
                <input
                  type="email"
                  {...register("email", { 
                    required: "Email is required",
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: "Invalid email address"
                    }
                  })}
                  placeholder="Enter your email"
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                />
              </div>
              {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
            </div>
            
            <div>
              <label className="block text-gray-700 dark:text-gray-300 font-medium mb-2">Password *</label>
              <div className="relative">
                <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-amber-600">
                  <i className="fas fa-lock"></i>
                </div>
                <input
                  type="password"
                  {...register("password", { 
                    required: "Password is required",
                    minLength: { value: 6, message: "Password must be at least 6 characters" }
                  })}
                  placeholder="Enter your password"
                  className={`w-full pl-10 pr-4 py-3 bg-gray-50 dark:bg-gray-700/50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent transition ${errors.password ? "border-red-500" : "border-gray-300 dark:border-gray-600"}`}
                />
              </div>
              {errors.password && <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>}
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input
                  id="remember-me"
                  type="checkbox"
                  className="h-4 w-4 text-amber-600 focus:ring-amber-500 border-gray-300 dark:border-gray-600 rounded"
                />
                <label htmlFor="remember-me" className="ml-2 block text-sm text-gray-700 dark:text-gray-300">
                  Remember me
                </label>
              </div>
              <Link to="/forgot-password" className="text-sm text-amber-600 hover:text-amber-700 font-medium">
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className={`w-full py-3 rounded-xl font-semibold transition-all ${isSubmitting ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-gradient-to-r from-amber-500 to-orange-500 text-white hover:opacity-90 shadow-lg hover:shadow-xl hover:scale-105 transform"}`}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Signing in...
                </div>
              ) : (
                <span className="flex items-center justify-center">
                  <i className="fas fa-sign-in-alt mr-2"></i>
                  Sign In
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
              Don't have an account?{" "}
              <Link to="/signup" className="text-amber-600 dark:text-amber-400 hover:text-amber-700 dark:hover:text-amber-300 font-semibold">Sign up here</Link>
            </p>
          </div>

          <div className="text-center mt-6">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="text-gray-600 dark:text-gray-300 hover:text-gray-800 dark:hover:text-gray-100 font-medium text-sm"
            >
              <i className="fas fa-arrow-left mr-2"></i>
              Back to Home
            </button>
          </div>
        </div>

        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 dark:text-gray-400">
            By signing in, you agree to our Terms of Service and Privacy Policy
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

export default SigninUI;