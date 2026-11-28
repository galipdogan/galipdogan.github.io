interface RichContentBodyProps {
  htmlOrText: string;
}

function looksLikeHtml(value: string): boolean {
  return /<[a-z][\s\S]*>/i.test(value.trim());
}

export default function RichContentBody({ htmlOrText }: RichContentBodyProps) {
  const normalized = htmlOrText.trim();
  if (!normalized) return null;

  if (!looksLikeHtml(normalized)) {
    return <p className="whitespace-pre-line">{normalized}</p>;
  }

  return (
    <div
      className="max-w-none space-y-4 text-base leading-relaxed text-slate-700 [&_a]:font-medium [&_a]:text-indigo-600 [&_a]:underline hover:[&_a]:text-indigo-800 [&_blockquote]:my-4 [&_blockquote]:border-l-4 [&_blockquote]:border-slate-300 [&_blockquote]:pl-4 [&_blockquote]:italic [&_blockquote]:text-slate-600 [&_code]:rounded [&_code]:bg-slate-100 [&_code]:px-1.5 [&_code]:py-0.5 [&_code]:font-mono [&_code]:text-sm [&_code]:text-slate-800 [&_h2]:mt-7 [&_h2]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-slate-900 [&_h3]:mt-5 [&_h3]:mb-2 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-slate-900 [&_ol]:my-3 [&_ol]:list-decimal [&_ol]:space-y-1.5 [&_ol]:pl-6 [&_p]:my-3 [&_pre]:my-4 [&_pre]:overflow-x-auto [&_pre]:rounded-xl [&_pre]:bg-slate-900 [&_pre]:p-4 [&_pre]:text-sm [&_pre]:text-slate-100 [&_pre_code]:bg-transparent [&_pre_code]:p-0 [&_pre_code]:text-inherit [&_ul]:my-3 [&_ul]:list-disc [&_ul]:space-y-1.5 [&_ul]:pl-6"
      dangerouslySetInnerHTML={{ __html: normalized }}
    />
  );
}
