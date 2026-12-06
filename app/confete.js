"use client";

import { useEffect } from "react";

export default function Confete({ ativo }) {
  if (!ativo) {
    return null;
  }

  useEffect(() => {
    // Carrega a biblioteca só no navegador, depois da página pronta,
    // para não pesar no bundle inicial.
    import("canvas-confetti").then(({ default: confetti }) => {
      confetti({
        particleCount: 150,
        spread: 90,
        origin: { y: 0.6 },
        disableForReducedMotion: true,
      });
    });
  }, []);

  return null;
}
