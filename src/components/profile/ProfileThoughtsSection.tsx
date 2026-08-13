import Link from "next/link";
import { MessageCircle, Waves } from "lucide-react";
import { commentCount, getAuthorById, getPublishedThoughtsByAuthor, getPulseCounts } from "@/lib/thoughts/store";
import Avatar from "@/components/shared/Avatar";
import ThoughtImage from "@/components/shared/health-thoughts/ThoughtImage";

export default function ProfileThoughtsSection({
  authorId,
  name,
}: {
  authorId: string;
  name: string;
}) {
  const records = getPublishedThoughtsByAuthor(authorId);
  const author = getAuthorById(authorId);
  const visible = records.slice(0, 3);
  const remaining = records.length - visible.length;

  return (
    <section className="rounded-[20px] border border-[#DDDCD7] bg-white p-6">
      <div className="flex items-center justify-between">
        <h2 className="text-[18px] font-semibold text-[#141716]">Thoughts from {name}</h2>
        <Link href="/health-thoughts" className="text-[12px] font-semibold text-[#173F38] hover:underline">
          View All Thoughts
        </Link>
      </div>

      {visible.length === 0 ? (
        <p className="mt-4 text-[13px] text-[#57544E]">No published Thoughts yet.</p>
      ) : (
        <div className="mt-5 space-y-4">
          {visible.map((record) => {
            const counts = getPulseCounts(record.id);
            const total = Object.values(counts).reduce((sum, count) => sum + count, 0);
            const discussions = commentCount(record.id);
            const published = record.publishedAt ? new Date(record.publishedAt) : null;
            const thoughtHref = `/health-thoughts/${record.id}`;

            return (
              <article key={record.id} className="overflow-hidden rounded-[16px] border border-[#E9E4DA] bg-[#FAF9F6]">
                <div className="p-4 sm:p-5">
                  <div className="flex items-center gap-3">
                    <Link href={author?.profileHref ?? "#"} aria-label={`Open ${author?.name ?? name} profile`}>
                      <Avatar src={author?.image} name={author?.name ?? name} size="md" />
                    </Link>
                    <div className="min-w-0 flex-1">
                      <Link
                        href={author?.profileHref ?? "#"}
                        className="block truncate text-[14px] font-semibold text-[#141716] hover:text-[#173F38]"
                      >
                        {author?.name ?? name}
                      </Link>
                      <p className="truncate text-[11px] text-[#6E6A63]">
                        {author?.credential ?? ""}
                        {published ? ` · ${published.toLocaleDateString(undefined, { month: "short", day: "numeric" })}` : ""}
                      </p>
                    </div>
                  </div>

                  {record.title && (
                    <Link href={thoughtHref} className="mt-4 block text-[17px] font-semibold leading-6 text-[#181A19] hover:text-[#173F38]">
                      {record.title}
                    </Link>
                  )}
                  <p className="mt-2 whitespace-pre-line text-[13px] leading-[1.65] text-[#454743]">{record.excerpt}</p>

                  {record.media?.[0] && (
                    <Link href={thoughtHref} className="relative mt-4 block aspect-[16/8.6] overflow-hidden rounded-[15px] bg-[#ECEAE5]">
                      <ThoughtImage src={record.media[0].url} alt={record.media[0].alt} />
                    </Link>
                  )}

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {record.topicIds.map((topic) => (
                      <span key={topic} className="rounded-full bg-[#F0F5F3] px-2.5 py-1 text-[10px] font-medium text-[#315D54]">
                        {topic.replace(/-/g, " ")}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between text-[11px] text-[#77736C]">
                    <span className="inline-flex items-center gap-1.5">
                      <Waves className="h-3.5 w-3.5 text-[#173F38]" /> {total} Pulses
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MessageCircle className="h-3.5 w-3.5 text-[#173F38]" /> {discussions} discussions
                    </span>
                    <Link href={thoughtHref} className="font-semibold text-[#173F38] hover:underline">
                      View Thought
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
          {remaining > 0 && (
            <Link href="/health-thoughts" className="block text-center text-[12px] font-semibold text-[#173F38] hover:underline">
              View {remaining} more Thought{remaining === 1 ? "" : "s"}
            </Link>
          )}
        </div>
      )}
    </section>
  );
}
