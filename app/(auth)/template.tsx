"use client";
import { useState } from "react";

export default function AuthTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  const [input, setInput] = useState("");
  return (
    <>
      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      {children}
    </>
  );
}
