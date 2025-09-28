"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  FaCoffee,
  FaUser,
  FaLock,
  FaSignInAlt,
  FaCheck,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

export default function LoginPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [usernameError, setUsernameError] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [shakeUser, setShakeUser] = useState(false);
  const [shakePass, setShakePass] = useState(false);

  // Demo credentials
  const demoUser = { username: "admin", password: "password123" };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    setUsernameError("");
    setPasswordError("");

    let valid = true;
    if (!username) {
      setUsernameError("Username harus diisi");
      setShakeUser(true);
      valid = false;
    }
    if (!password) {
      setPasswordError("Password harus diisi");
      setShakePass(true);
      valid = false;
    }

    if (!valid) return;

    setLoading(true);

    setTimeout(() => {
      if (username === demoUser.username && password === demoUser.password) {
        setSuccess(true);
        setTimeout(() => {
          router.push("/dashboard");
        }, 1000);
      } else {
        setPasswordError("Username atau password salah!");
        setLoading(false);
        setShakePass(true);
      }
    }, 1500);
  };

  // Reset shake after animation
  useEffect(() => {
    if (shakeUser) {
      const timer = setTimeout(() => setShakeUser(false), 500);
      return () => clearTimeout(timer);
    }
  }, [shakeUser]);

  useEffect(() => {
    if (shakePass) {
      const timer = setTimeout(() => setShakePass(false), 500);
      return () => clearTimeout(timer);
    }
  }, [shakePass]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-100 to-gray-300 p-4 font-[Segoe_UI]">
      <div className="bg-white rounded-xl shadow-lg max-w-md w-full overflow-hidden transition duration-300 hover:-translate-y-1 hover:shadow-2xl">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-800 to-indigo-800 text-white p-8 text-center">
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCoffee className="text-2xl" />
          </div>
          <h1 className="text-2xl font-bold">Cafe Kasir System</h1>
          <p className="opacity-90 mt-1">Panel Administrasi</p>
        </div>

        {/* Body */}
        <div className="p-8">
          <form onSubmit={handleLogin}>
            {/* Username */}
            <div className={`mb-6 ${shakeUser ? "animate-shake" : ""}`}>
              <label
                htmlFor="username"
                className="block mb-2 font-medium text-gray-700"
              >
                Username
              </label>
              <div className="relative">
                <FaUser className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="username"
                  type="text"
                  value={username}
                  onChange={(e) => {
                    setUsername(e.target.value);
                    setUsernameError("");
                  }}
                  className="w-full pl-10 pr-3 py-3 border rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan username"
                />
              </div>
              {usernameError && (
                <p className="text-red-500 text-sm mt-1">{usernameError}</p>
              )}
            </div>

            {/* Password */}
            <div className={`mb-6 ${shakePass ? "animate-shake" : ""}`}>
              <label
                htmlFor="password"
                className="block mb-2 font-medium text-gray-700"
              >
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                <input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    setPasswordError("");
                  }}
                  className="w-full pl-10 pr-3 py-3 border rounded-lg text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Masukkan password"
                />
              </div>
              {passwordError && (
                <p className="text-red-500 text-sm mt-1">{passwordError}</p>
              )}
            </div>

            {/* Remember & Forgot */}
            <div className="flex items-center justify-between text-sm text-gray-600 mb-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded"
                />
                Ingat saya
              </label>
              <a href="#" className="text-blue-700 hover:underline">
                Lupa password?
              </a>
            </div>

            {/* Tombol */}
            <button
              type="submit"
              disabled={loading || success}
              className={`w-full py-3 rounded-lg font-semibold flex items-center justify-center transition-all ${
                success
                  ? "bg-green-600 hover:bg-green-700 text-white"
                  : "bg-gradient-to-r from-blue-800 to-indigo-800 hover:from-indigo-800 hover:to-blue-800 text-white"
              } ${loading ? "opacity-70 cursor-not-allowed" : ""}`}
            >
              {loading ? (
                <>
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></span>
                  Memproses...
                </>
              ) : success ? (
                <>
                  <FaCheck className="mr-2" /> Login Berhasil!
                </>
              ) : (
                <>
                  <FaSignInAlt className="mr-2" /> Masuk ke Sistem
                </>
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="text-center mt-6 text-sm text-gray-500 border-t pt-4">
            <p>Hubungi administrator untuk mendapatkan akses</p>
            <p className="mt-2 flex items-center justify-center gap-2">
              <FaPhoneAlt /> (021) 1234-5678 | <FaEnvelope /> admin@cafe.com
            </p>
          </div>
        </div>
      </div>

      {/* Tambahan animasi keyframes untuk shake */}
      <style jsx>{`
        @keyframes shake {
          0%,
          100% {
            transform: translateX(0);
          }
          20%,
          60% {
            transform: translateX(-5px);
          }
          40%,
          80% {
            transform: translateX(5px);
          }
        }
        .animate-shake {
          animation: shake 0.5s;
        }
      `}</style>
    </div>
  );
}
