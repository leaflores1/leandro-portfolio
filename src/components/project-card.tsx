"use client";
import Image from "next/image";
import { useState } from "react";
import type { Project } from "@/types/project";

export default function ProjectCard({ p }: { p: Project }) {
  const [flip, setFlip] = useState(false);

  return (
    <article
      className={`flip glass h-72 cursor-pointer select-none ${flip ? "is-flipped" : ""}`}
      onClick={() => setFlip((s) => !s)}
      role="button"
      aria-label={`Ver detalle de ${p.title}`}
    >
      <div className="flip-inner">
        {/* Frente */}
        <div className="flip-face">
          {p.image ? (
            <Image
              src={p.image}
              alt={p.title}
              width={800}
              height={450}
              className="w-full h-40 object-cover"
              priority={false}
            />
          ) : (
            <div className="w-full h-40 bg-white/5" />
          )}
          <div className="p-4">
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-sm text-white/70 line-clamp-2">{p.summary}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {p.stack.slice(0, 4).map((s) => (
                <span key={s} className="text-xs px-2 py-1 rounded-full bg-white/10 border border-white/10">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dorso */}
        <div className="flip-face flip-back p-4 flex flex-col justify-between bg-[var(--bg-2)]">
          <div>
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-sm text-white/80 mt-2">
              {p.description ?? p.summary}
            </p>
          </div>
          <div className="flex gap-3">
            <a
              href={p.repo}
              target="_blank"
              className="flex-1 text-center rounded-md bg-[var(--primary)] hover:bg-[var(--accent)] px-3 py-2"
            >
              Repositorio
            </a>
            {p.demo && (
              <a
                href={p.demo}
                target="_blank"
                className="flex-1 text-center rounded-md bg-white/10 hover:bg-white/20 px-3 py-2"
              >
                Demo
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
