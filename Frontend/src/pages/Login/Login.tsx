import { useState, type ChangeEvent, type SubmitEvent } from "react";
import { Link } from "react-router";

const Login = () => {
    const [form, setForm] = useState({ email: "", password: "" });
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8000/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form), // sends { email, password }
            });
            const data = await response.json();

            if (!response.ok || !data.token) {
                setError(data.message || "Login failed");
                return;
            }

            localStorage.setItem("token", data.token);
            window.location.href = "/";
        } catch {
            setError("Could not reach the server");
        } finally {
            setLoading(false);
        }
    };

        const inputClass =
        "w-full rounded-md border border-gray-200 px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:border-black focus:outline-none";

    return (
        <div className="flex min-h-screen items-center justify-center bg-white px-4">
            <div className="w-full max-w-xs">
                <h1 className="mb-6 text-center text-xl font-semibold text-gray-900">
                    Login
                </h1>

                <form onSubmit={handleSubmit} className="flex flex-col gap-3">
                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        aria-label="Email"
                        autoComplete="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />
                    <input
                        name="password"
                        type="password"
                        placeholder="Password"
                        aria-label="Password"
                        autoComplete="current-password"
                        value={form.password}
                        onChange={handleChange}
                        required
                        className={inputClass}
                    />

                    {error && (
                        <p role="alert" className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="mt-1 w-full rounded-md bg-black py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>
                </form>

                <p className="mt-4 text-center text-sm text-gray-500">
                    Don&apos;t have an account?{" "}
                    <Link to="/register" className="font-medium text-gray-900 hover:underline">
                        Register
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Login;
