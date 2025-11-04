"use client";
import React from "react";
import { Button } from "@/components/ui/Button";

export function SearchBar() {
  return (
    <div className="flex items-center gap-2 rounded-[var(--radius-md)] bg-[color:var(--color-surface)] px-3 py-2">
      <input
        placeholder="Search dishes, places, or cuisines"
        className="flex-1 bg-transparent outline-none text-[color:var(--color-neutral)] placeholder:text-[color:var(--color-neutral)]/60"
      />
      <Button variant="primary" size="sm">Search</Button>
    </div>
  );
}
