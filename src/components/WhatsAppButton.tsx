"use client";
import { MessageCircle } from "lucide-react";
import { normalizeWhatsapp } from "../lib/utils";

export default function WhatsAppButton({
  phone,
  message = "Olá! Vim pelo site da AgroMané.",
  className = "",
  size = "md",
  variant = "primary",
}: {
  phone?: string;
  message?: string;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "primary" | "outline";
}) {
  const href = normalizeWhatsapp(phone) + (message ? `?text=${encodeURIComponent(message)}` : "");
  const sizes = { sm: "text-sm px-3 py-2", md: "text-sm px-4 py-3", lg: "text-base px-5 py-4" }[size];
  const variants = {
    primary: "btn btn-primary",
    outline: "btn border border-teal-700 text-teal-700 hover:bg-teal-50",
  }[variant];
  return (
    <a href={href || "#"} target="_blank" rel="noopener noreferrer"
       className={`${variants} ${sizes} ${className}`} aria-label="Falar no WhatsApp">
      <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp
    </a>
  );
}