'use client';

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function ContactForm() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!form.name || !form.email || !form.message) {
      setError("Please complete all fields.");
      return;
    }
    await fetch("/api/contact", { method: "POST", body: JSON.stringify(form) });
    setSuccess(true);
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <form onSubmit={onSubmit} className="rounded-xl border border-[#B76E79]/20 bg-[#FFF5EE] p-6 shadow-sm">
      <h3 className="font-[Cormorant_Garamond] text-3xl text-[#2D2D2D]">Contact Serenity Spa</h3>
      <div className="mt-4 grid gap-3">
        <Input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <Input type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <textarea
          className="min-h-[120px] rounded-md border border-input bg-background px-3 py-2 text-sm"
          placeholder="Your message"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
      </div>
      {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
      {success && <p className="mt-3 text-sm text-green-600">Message sent successfully. We will respond shortly.</p>}
      <Button type="submit" className="mt-5 rounded-lg bg-[#B76E79] text-white hover:bg-[#a85f6a]">
        Send Message
      </Button>
    </form>
  );
}
