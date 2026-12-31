import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useSelector } from "react-redux";

const SignUp = () => {

    const navigate = useNavigate()
    const {handleSignup} = useAuth()

    const [showPassword, setShowPassword] = useState(false);
    const [userName, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")

    const loading = useSelector(state => state.auth.loading)
    const error = useSelector(state => state.auth.error)

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await handleSignup({ userName, email, password });
            if (res) {
                navigate("/");
            }
        } catch (err) {
            console.error("Signup failed:", err);
        }
    }

    return (
        <div className="min-h-screen w-full bg-white flex items-center justify-center p-4">
            <div className="w-full max-w-sm rounded-3xl bg-gradient-to-b from-sky-200 via-sky-50 to-white border border-sky-200 p-6 shadow-lg shadow-sky-200/50">
                {/* Brand */}
                <div className="flex flex-col items-center mb-6">
                    <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-400 to-sky-600 flex items-center justify-center text-white">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M8 10h.01M12 10h.01M16 10h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                        </svg>
                    </div>
                    <span className="mt-2.5 text-xl font-bold text-black">
                        Chat<span className="text-sky-600">Bridge</span>
                    </span>
                </div>

                {/* Form */}
                <div className="bg-white rounded-2xl p-5 border border-sky-200/70">
                    <h1 className="text-xl font-bold text-black">Create account</h1>
                    <p className="mt-1 text-xs text-black/55">Fill in your details to get started.</p>

                    <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                        <div>
                            <label className="block text-xs font-semibold uppercase text-black/65 mb-1.5">Username</label>
                            <input
                                onChange={(e) => { setUsername(e.target.value) }}
                                type="text"
                                id="userName"
                                name="userName"
                                value={userName}
                                required
                                placeholder="Choose a username"
                                className="w-full rounded-xl border border-sky-200 bg-sky-50/60 px-3.5 py-2.5 text-sm text-black placeholder:text-black/35 outline-none focus:bg-white focus:border-sky-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase text-black/65 mb-1.5">Email</label>
                            <input
                                onChange={(e) => { setEmail(e.target.value) }}
                                type="email"
                                id="email"
                                name="email"
                                value={email}
                                required
                                placeholder="you@example.com"
                                className="w-full rounded-xl border border-sky-200 bg-sky-50/60 px-3.5 py-2.5 text-sm text-black placeholder:text-black/35 outline-none focus:bg-white focus:border-sky-500"
                            />
                        </div>

                        <div>
                            <label className="block text-xs font-semibold uppercase text-black/65 mb-1.5">Password</label>
                            <div className="relative">
                                <input
                                    onChange={(e) => { setPassword(e.target.value) }}
                                    type={showPassword ? "text" : "password"}
                                    id="password"
                                    name="password"
                                    value={password}
                                    required
                                    placeholder="Create a password"
                                    className="w-full rounded-xl border border-sky-200 bg-sky-50/60 px-3.5 pr-11 py-2.5 text-sm text-black placeholder:text-black/35 outline-none focus:bg-white focus:border-sky-500"
                                />
                                {/* Show / hide password */}
                                <button
                                    type="button"
                                    onClick={() => setShowPassword((prev) => !prev)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-black/50 hover:text-sky-600 cursor-pointer"
                                >
                                    {showPassword ? (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.875 18.825A10.05 10.05 0 0112 19c-5 0-9-4-10-7a18.2 18.2 0 014.12-5.94M9.88 9.88A3 3 0 0014.12 14.12M6.1 6.1L3 3m18 18l-3.1-3.1M17.94 14.94A18.2 18.2 0 0022 12c-1-3-5-7-10-7-1.1 0-2.17.18-3.17.5" />
                                        </svg>
                                    ) : (
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.477 0 8.268 2.943 9.542 7-1.274 4.057-5.065 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                                        </svg>
                                    )}
                                </button>
                            </div>
                        </div>

                        {/* Error message */}
                        {error && (
                            <p className="text-xs text-red-500 text-center">{error}</p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-xl bg-gradient-to-r from-sky-400 via-sky-500 to-sky-600 py-3 text-sm font-semibold text-white cursor-pointer disabled:opacity-60"
                        >
                            {loading ? "Signing up..." : "Sign up"}
                        </button>
                    </form>
                </div>

                <p className="mt-5 text-center text-xs text-black/60">
                    Already have an account?{" "}
                    <Link to="/login" className="font-semibold text-sky-600">Log in</Link>
                </p>
            </div>
        </div>
    );
};

export default SignUp;
