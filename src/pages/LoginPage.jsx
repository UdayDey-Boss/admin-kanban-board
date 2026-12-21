import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaFacebookF, FaEnvelope, FaLock, FaCheckSquare } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { supabase } from "../api/supabaseClient";

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isSignUp, setIsSignUp] = useState(false);
  const navigate = useNavigate();

  function handleAuth(e) {
    e.preventDefault();

    if (email === "" || password === "") {
      alert("Please fill all fields");
      return;
    }

    if (isSignUp === true) {
      supabase.auth
        .signUp({ email: email, password: password })
        .then(function (response) {
          if (response.error) {
            alert(response.error.message);
          } else {
            alert("Signup successful! Please login now.");
            setIsSignUp(false);
          }
        });
    } else {
      supabase.auth
        .signInWithPassword({ email: email, password: password })
        .then(function (response) {
          if (response.error) {
            alert(response.error.message);
          } else {
            alert("Login successful!");
            navigate("/");
            window.location.reload();
          }
        });
    }
  }

  function handleFacebookLogin() {
    supabase.auth.signInWithOAuth({
      provider: "facebook",
      options: {
        redirectTo: window.location.origin,
        scopes: "email",
      },
    });
  }

  function handleGoogleLogin() {
    supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: window.location.origin,
      },
    });
  }

  let headingText = "Welcome Back";
  let subText = "Sign in to continue to TaskFlow";
  let buttonText = "Sign In";
  let toggleText = "Don't have an account? Sign Up";

  if (isSignUp === true) {
    headingText = "Create Account";
    subText = "Sign up to start managing your tasks";
    buttonText = "Sign Up";
    toggleText = "Already have an account? Sign In";
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-slate-900 flex items-center justify-center p-4">
      <div className="absolute top-10 left-10 w-72 h-72 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-purple-500 rounded-full blur-3xl opacity-20"></div>

      <div className="relative bg-white rounded-3xl shadow-2xl w-full max-w-md p-8 border border-gray-100">
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl flex items-center justify-center text-white text-2xl shadow-lg mb-3">
            <FaCheckSquare />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900">
            {headingText}
          </h1>
          <p className="text-gray-500 text-sm mt-1">{subText}</p>
        </div>

        <form onSubmit={handleAuth}>
          <div className="mb-4">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Email
            </label>
            <div className="relative">
              <FaEnvelope className="absolute left-4 top-4 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={function (e) {
                  setEmail(e.target.value);
                }}
                className="w-full border border-gray-300 bg-gray-50 p-3 pl-11 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                placeholder="admin@example.com"
              />
            </div>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold text-gray-700 mb-1">
              Password
            </label>
            <div className="relative">
              <FaLock className="absolute left-4 top-4 text-gray-400" />
              <input
                type="password"
                value={password}
                onChange={function (e) {
                  setPassword(e.target.value);
                }}
                className="w-full border border-gray-300 bg-gray-50 p-3 pl-11 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition"
                placeholder="Enter your password"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold py-3 rounded-xl hover:from-indigo-700 hover:to-purple-700 transition shadow-lg shadow-indigo-200"
          >
            {buttonText}
          </button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="flex-1 h-px bg-gray-200"></div>
          <span className="text-xs font-semibold text-gray-400">
            OR CONTINUE WITH
          </span>
          <div className="flex-1 h-px bg-gray-200"></div>
        </div>

        <div className="flex flex-col gap-3">
          <button
            type="button"
            onClick={function () {
              handleGoogleLogin();
            }}
            className="w-full flex items-center justify-center gap-3 bg-white border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold py-3 rounded-xl transition shadow-sm"
          >
            <FcGoogle className="text-xl" />
            Continue with Google
          </button>

          <button
            type="button"
            onClick={function () {
              handleFacebookLogin();
            }}
            className="w-full flex items-center justify-center gap-3 bg-[#1877F2] hover:bg-[#166FE5] text-white font-bold py-3 rounded-xl transition shadow-md"
          >
            <FaFacebookF className="text-lg" />
            Continue with Facebook
          </button>
        </div>

        <div className="mt-6 text-center">
          <button
            type="button"
            onClick={function () {
              setIsSignUp(!isSignUp);
            }}
            className="text-sm font-semibold text-indigo-600 hover:underline"
          >
            {toggleText}
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
