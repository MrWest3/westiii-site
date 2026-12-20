"use client";

import { useState } from "react";

const permissions = [
  ["read", "Read the selected email thread"],
  ["draft", "Save a draft for review"],
  ["send", "Send email as you"],
  ["delete", "Delete messages"],
] as const;

type Permission = typeof permissions[number][0];

export default function AccessDemo() {
  const [allowed, setAllowed] = useState<Permission[]>(["read", "draft", "send", "delete"]);
  const missing = permissions.filter(([key]) => (key === "read" || key === "draft") && !allowed.includes(key));
  const extra = permissions.filter(([key]) => (key === "send" || key === "delete") && allowed.includes(key));
  return (
    <fieldset className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8">
      <legend className="sr-only">Agent permissions exercise</legend>
      <p className="west-label">Simulation · No email connected</p>
      <p className="my-4 text-xl font-black">Give an agent just enough access to read one thread and save a reply for review.</p>
      {permissions.map(([key, label]) => (
        <label key={key} className="flex min-h-12 cursor-pointer items-center gap-3 border-b border-[var(--border)] py-2">
          <input type="checkbox" className="size-5 shrink-0 accent-[var(--crimson)]"
            checked={allowed.includes(key)}
            onChange={event => setAllowed(event.target.checked ? [...allowed, key] : allowed.filter(id => id !== key))} />
          {label}
        </label>
      ))}
      <div role="status" className="mt-5 text-sm leading-relaxed text-[var(--ink-secondary)]">
        {missing.length > 0 ? (
          <p>Blocked. The agent still needs permission to {missing.map(([, label]) => label.toLowerCase()).join(" and ")}.</p>
        ) : extra.length > 0 ? (
          <p>It can do the job. It can also {extra.map(([, label]) => label.toLowerCase()).join(" and ")}. What can you turn off?</p>
        ) : (
          <p><strong>That’s least privilege.</strong> The agent can prepare the reply. You decide whether it leaves your inbox.</p>
        )}
      </div>
    </fieldset>
  );
}
