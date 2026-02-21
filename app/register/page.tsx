"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/components/Logo";

export default function Auth() {
  const [tab, setTab] = useState("register");
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegisterSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/register", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
      const data = await res.json();
      if (data.message === "Registration successful!") {
        setMessageType("success");
        setMessage("Account created!");
        setForm({ name: "", email: "", password: "" });
        setTimeout(() => { setTab("login"); setMessage(""); }, 1500);
      } else {
        setMessageType("error");
        setMessage(data.message);
      }
    } catch (e) { setMessageType("error"); setMessage("Error registering"); } finally { setIsLoading(false); }
  };

  const handleLoginSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage("");
    try {
      const res = await fetch("/api/login", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: form.email, password: form.password }) });
      const data = await res.json();
      if (data.message === "Login successful!") { if (data.user) { localStorage.setItem("tmup_user", JSON.stringify(data.user)); } setMessageType("success"); setTimeout(() => router.push("/dashboard"), 500); }
      else { setMessageType("error"); setMessage(data.message); }
    } catch (e) { setMessageType("error"); setMessage("Error logging in"); } finally { setIsLoading(false); }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-200 to-blue-200 rounded-full opacity-30 blur-3xl animate-pulse"></div>
      </div>
      <div className="relative z-10 w-full max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="hidden lg:block text-center">
            <div className="text-6xl mb-6"></div>
            <h2 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">Teacher Portal</h2>
            <p className="text-gray-600 text-lg mb-8">Smart tools for classroom</p>
            <div className="space-y-4 w-full max-w-sm mx-auto">
              <div className="flex items-center gap-3 p-4 bg-white/50 backdrop-blur rounded-xl"><span className="text-2xl"></span><div><p className="font-semibold text-gray-800">Classes</p><p className="text-sm text-gray-600">Manage</p></div></div>
              <div className="flex items-center gap-3 p-4 bg-white/50 backdrop-blur rounded-xl"><span className="text-2xl"></span><div><p className="font-semibold text-gray-800">Schedule</p><p className="text-sm text-gray-600">Plan</p></div></div>
            </div>
          </div>
          <div className="flex justify-center">
            <div className="w-full max-w-md bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10">
              <div className="flex justify-center mb-8"><Logo size={48} /></div>
              <div className="flex gap-4 mb-8 justify-center">
                <button type="button" onClick={() => setTab("register")} className={tab === "register" ? "px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl text-2xl" : "px-6 py-3 bg-gray-100 rounded-xl text-2xl"}></button>
                <button type="button" onClick={() => setTab("login")} className={tab === "login" ? "px-6 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl text-2xl" : "px-6 py-3 bg-gray-100 rounded-xl text-2xl"}></button>
              </div>
              {tab === "register" && <form onSubmit={handleRegisterSubmit} className="space-y-4"><input name="name" type="text" placeholder="Name" value={form.name} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-gray-100" required/><input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-gray-100" required/><input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-gray-100" required/>{message && <div className={messageType === "success" ? "text-sm px-4 py-2 rounded-lg bg-green-50 text-green-700" : "text-sm px-4 py-2 rounded-lg bg-red-50 text-red-700"}>{message}</div>}<button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl">{isLoading ? "Creating..." : "Create"}</button></form>}
              {tab === "login" && <form onSubmit={handleLoginSubmit} className="space-y-4"><input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-gray-100" required/><input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} className="w-full px-4 py-3 rounded-xl border-2 border-gray-100" required/>{message && <div className={messageType === "success" ? "text-sm px-4 py-2 rounded-lg bg-green-50 text-green-700" : "text-sm px-4 py-2 rounded-lg bg-red-50 text-red-700"}>{message}</div>}<button type="submit" disabled={isLoading} className="w-full bg-gradient-to-r from-purple-500 to-blue-500 text-white py-3 rounded-xl">{isLoading ? "Signing..." : "Sign In"}</button></form>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
