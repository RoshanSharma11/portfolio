"use client";

import { useState } from "react";

interface ExpandableDescriptionProps {
  description: string;
  detailedDescription?: string;
  details?: string[];
}

export default function ExpandableDescription({
  description,
  detailedDescription,
  details,
}: ExpandableDescriptionProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const bullets = details?.filter(Boolean) ?? [];

  if (bullets.length === 0) {
    return (
      <p className="text-zinc-300 text-sm sm:text-base leading-relaxed">
        {isExpanded ? detailedDescription : description}{" "}
        <button
          type="button"
          onClick={() => setIsExpanded((prev) => !prev)}
          className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline"
          aria-expanded={isExpanded}
        >
          {isExpanded ? "Read less" : "Read more"}
        </button>
      </p>
    );
  }

  return (
    <div className="text-sm sm:text-base leading-relaxed">
      <p className="text-zinc-300">
        {description}
        {!isExpanded && (
          <>
            {" "}
            <button
              type="button"
              onClick={() => setIsExpanded(true)}
              className="text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline"
              aria-expanded={false}
            >
              Read more
            </button>
          </>
        )}
      </p>
      {isExpanded && (
        <>
          <ul className="mt-3 space-y-2.5">
            {bullets.map((item) => (
              <li key={item} className="flex gap-3 text-zinc-300">
                <span
                  className="mt-[0.55rem] h-1 w-1 shrink-0 rounded-full bg-zinc-400"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            className="mt-3 text-zinc-300 hover:text-white transition-colors underline-offset-2 hover:underline"
            aria-expanded={true}
          >
            Read less
          </button>
        </>
      )}
    </div>
  );
}
