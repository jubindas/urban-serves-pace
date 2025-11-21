/* eslint-disable @typescript-eslint/no-explicit-any */
import { useState } from "react";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);

  const [errors, setErrors] = useState({
    email: "",
    password: "",
  });

  const validate = () => {
    let valid = true;
    const newErrors = { email: "", password: "" };

    if (!email.trim()) {
      newErrors.email = "Email is required";
      valid = false;
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = "Enter a valid email";
      valid = false;
    }

    if (!password.trim()) {
      newErrors.password = "Password is required";
      valid = false;
    } else if (password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (validate()) {
      console.log("Login success:", { email, password });
      alert("Logged in successfully!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-6">
          Login
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-gray-700 font-medium">Email</label>
            <div className="flex items-center mt-1 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2">
              <Mail className="text-gray-500 mr-2" size={20} />
              <input
                type="text"
                className="w-full bg-transparent outline-none text-gray-800"
                placeholder="Enter your email..."
                onChange={(e) => setEmail(e.target.value)}
                value={email}
              />
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email}</p>
            )}
          </div>

          <div>
            <label className="block text-gray-700 font-medium">Password</label>
            <div className="flex items-center mt-1 bg-gray-50 border border-gray-300 rounded-lg px-3 py-2">
              <Lock className="text-gray-500 mr-2" size={20} />
              <input
                type={showPass ? "text" : "password"}
                className="w-full bg-transparent outline-none text-gray-800"
                placeholder="Enter your password..."
                onChange={(e) => setPassword(e.target.value)}
                value={password}
              />

              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="ml-2 text-gray-600"
              >
                {showPass ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password}</p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-green-700 text-white font-semibold py-2 rounded-lg hover:bg-green-800 transition"
          >
            Login
          </button>
        </form>

        <p className="text-center text-gray-600 mt-5">
          Don’t have an account?{" "}
          <span className="text-green-700 font-semibold cursor-pointer">
            Register
          </span>
        </p>
      </div>
    </div>
  );
}
