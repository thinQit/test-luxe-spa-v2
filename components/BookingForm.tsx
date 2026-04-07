'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function BookingForm() {
  const [form, setForm] = useState({ name: "", email: "", service: "", date: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.service || !form.date) {
      setError("Please fill in all required fields.");
      return;
    }
    await fetch("/api/booking", { method: "POST", body: JSON.stringify(form) });
    setSuccess(true);
    setForm({ name: "", email: "", service: "", date: "" });
  };

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-[#B76E79]/20 bg-white p-6 shadow-sm">
      <h3 className="font-[Cormorant_Garamond] text-3xl text-[#2D2D2D]">Request a Booking</h3>
      <div className="mt-4 grid gap-3">
        <Input placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input type="email" placeholder="Email address" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <Input placeholder="Preferred service" value={form.service} onChange={(e) => setForm({ ...form, service: e.target.value })} />
        <Input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} />
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {success && <p className="mt-3 text-sm text-green-600">Thank you! Your booking request was submitted.</p>}
      <Button type="submit" className="mt-5 w-full rounded-lg bg-[#B76E79] text-white hover:bg-[#a85f6a]">
        Submit Request
      </Button>
    </form>
  );
}
