import { useState } from "react";
import axios from "axios";

export default function Login() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const login = async () => {
        const res = await axios.post("http://localhost:5000/api/auth/login", {
            email,
            password,
        });

        localStorage.setItem("token", res.data.token);
        window.location.href = "/dashboard";
    };

    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center"
            style={{
                backgroundImage:
                    "url('https://images.unsplash.com/photo-1557683316-973673baf926?q=80&w=2070&auto=format&fit=crop')",
                fontFamily: "Poppins, sans-serif",
            }}
        >
            {/* Overlay */}
            
            <div className="absolute inset-0 bg-black/60"></div>

            {/* Login Card */}


            <div className="relative z-10 w-[90%] max-w-md bg-white/10 backdrop-blur-lg rounded-2xl shadow-2xl p-8 text-white">
                <h2 className="text-3xl font-bold text-center mb-6 tracking-wide">
                    Welcome Back
                </h2>

                <div className="space-y-5">
                    <div>
                        <label className="text-sm opacity-80">Email</label>
                        <input
                            type="email"
                            placeholder="Enter your email"
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                        />
                    </div>

                    <div>
                        <label className="text-sm opacity-80">Password</label>
                        <input
                            type="password"
                            placeholder="Enter your password"
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full mt-1 px-4 py-3 rounded-lg bg-white/20 border border-white/30 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
                        />
                    </div>

                    <button
                        onClick={login}
                        className="w-full py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 transition duration-300 font-semibold tracking-wide shadow-lg"
                    >
                        Login
                    </button>
                </div>

                <p className="text-center text-sm mt-6 opacity-80">
                    Don't have an account?{" "}
                    <span
                        className="text-indigo-300 hover:underline cursor-pointer"
                        onClick={() => window.location.href = "/register"}>
                            Register
                    </span>
                </p>
            </div>
        </div>
    );
}
