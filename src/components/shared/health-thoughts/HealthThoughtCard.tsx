"use client";

import { Heart, MessageCircle, Bookmark, Share2, Clock3 } from "lucide-react";
import { cn } from "@/lib/utils";
import type { DemoHealthThought } from "@/data/demo/healthThoughts";
import HealthThoughtAuthor from "./HealthThoughtAuthor";
import ThoughtImage from "./ThoughtImage";

export type ThoughtCardVariant = "feature" | "standard" | "compact";

export default function HealthThoughtCard({
  thought,
  variant,
  liked,
  saved,
  following,
  onLike,
  onSave,
  onFollow,
}: {
  thought: DemoHealthThought;
  variant: ThoughtCardVariant;
  liked: boolean;
  saved: boolean;
  following: boolean;
  onLike: () => void;
  onSave: () => void;
  onFollow: () => void;
}) {
  const handleComment = () => {
    if (typeof window === "undefined") return;
    window.dispatchEvent(new CustomEvent("surecure:feedback", { detail: "Comments will open in the full Thoughts view" }));
  };

  if (variant === "compact") {
    return (
      <article className="border-b border-[#E9E4DA] pb-4">
        <HealthThoughtAuthor thought={thought} following={following} onFollow={onFollow} compact />
        <div className="mt-3 grid grid-cols-[1fr_76px] gap-3">
          <div>
            <h3 className="line-clamp-2 text-[13px] font-semibold leading-[1.35] text-[#141716]">
              {thought.title}
            </h3>
            <span className="mt-2 flex items-center gap-1 text-[10px] text-[#68645C]">
              <Clock3 className="h-3 w-3" />{thought.readTime}
            </span>
          </div>
          <div className="relative aspect-square overflow-hidden rounded-[8px] bg-[#E9E4DA]">
            <ThoughtImage src={thought.image} alt="" />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="border-b border-[#E9E4DA] pb-5">
      <HealthThoughtAuthor thought={thought} following={following} onFollow={onFollow} />
      {variant === "feature" && (
        <div className="relative mt-3 block aspect-[16/9] overflow-hidden rounded-[10px] bg-[#E9E4DA]">
          <ThoughtImage src={thought.image} alt={thought.title} className="transition-transform duration-150 hover:scale-[1.02]" />
        </div>
      )}
      <h3 className={cn("mt-3 font-semibold leading-[1.35] text-[#141716]", variant === "feature" ? "text-[15px]" : "text-[14px]")}>
        {thought.title}
      </h3>
      <p className="mt-1.5 line-clamp-2 text-[11px] leading-[1.55] text-[#57544E]">
        {thought.excerpt}
      </p>
      <div className="mt-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onLike}
            aria-label={liked ? "Unlike post" : "Like post"}
            className={cn("flex items-center gap-1 text-[10px]", liked ? "text-[#C93635]" : "text-[#68645C] hover:text-[#173F38]")}
          >
            <Heart className={cn("h-3.5 w-3.5", liked && "fill-current")} />
            {thought.likes + (liked ? 1 : 0)}
          </button>
          <button
            type="button"
            onClick={handleComment}
            aria-label={`Read comments on ${thought.title}`}
            className="flex items-center gap-1 text-[10px] text-[#68645C] hover:text-[#173F38]"
          >
            <MessageCircle className="h-3.5 w-3.5" />{thought.comments}
          </button>
          <button
            type="button"
            onClick={() => navigator.clipboard?.writeText(`${window.location.origin}/health-thoughts?post=${thought.id}`)}
            aria-label="Share post"
            className="text-[#68645C] hover:text-[#173F38]"
          >
            <Share2 className="h-3.5 w-3.5" />
          </button>
        </div>
        <button
          type="button"
          onClick={onSave}
          aria-label={saved ? "Remove saved post" : "Save post"}
          className={cn(saved ? "text-[#173F38]" : "text-[#68645C] hover:text-[#173F38]")}
        >
          <Bookmark className={cn("h-3.5 w-3.5", saved && "fill-current")} />
        </button>
      </div>
    </article>
  );
}
