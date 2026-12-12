"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "./site";

// El número vive en el back (WHATSAPP_NUMBER) y se pide una sola vez por visita.
let pending: Promise<string | null> | null = null;

function loadWhatsapp(): Promise<string | null> {
  pending ??= fetch(`${siteConfig.apiUrl}/config`)
    .then((res) => (res.ok ? res.json() : null))
    .then((data: { whatsapp?: string | null } | null) => data?.whatsapp ?? null)
    .catch(() => null);
  return pending;
}

/** Número de WhatsApp configurado en el back, o null si no hay (o aún carga). */
export function useWhatsapp() {
  const [number, setNumber] = useState<string | null>(null);
  useEffect(() => {
    let alive = true;
    loadWhatsapp().then((n) => alive && setNumber(n));
    return () => {
      alive = false;
    };
  }, []);
  return number;
}

export const whatsappLink = (number: string, text: string) => `https://wa.me/${number}?text=${encodeURIComponent(text)}`;
