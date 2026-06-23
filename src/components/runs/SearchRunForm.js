"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";
import Input from "@/components/ui/Input";
import Card from "@/components/ui/Card";

export default function SearchRunForm({ onRunCreated }) {
  const [form, setForm] = useState({
    keyword: "",
    location: "",
    max_profiles: 50,
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);

    const res = await fetch("/api/runs", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const result = await res.json();

    setLoading(false);

    if (result.success) {
      setForm({
        keyword: "",
        location: "",
        max_profiles: 50,
      });

      if (onRunCreated) onRunCreated(result.data);
    }
  }

  return (
    <Card>
      <h2 className="mb-1 text-lg font-semibold">Create Search Run</h2>
      <p className="mb-5 text-sm text-gray-500">
        Start a new Instagram lead research run.
      </p>

      <form onSubmit={handleSubmit} className="grid gap-4 md:grid-cols-4">
        <Input
          label="Keyword"
          name="keyword"
          value={form.keyword}
          onChange={handleChange}
          placeholder="Dentist"
        />

        <Input
          label="Location"
          name="location"
          value={form.location}
          onChange={handleChange}
          placeholder="Bhopal"
        />

        <Input
          label="Max Profiles"
          name="max_profiles"
          type="number"
          value={form.max_profiles}
          onChange={handleChange}
          placeholder="50"
        />

        <div className="flex items-end">
          <Button type="submit" disabled={loading}>
            {loading ? "Creating..." : "Start Search"}
          </Button>
        </div>
      </form>
    </Card>
  );
}