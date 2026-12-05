import { Fragment } from 'react';
import { Link } from '@/navigation';

/** "[metin](/yol)" biçimindeki bağlantıları site içi Link'e çevirir. */
export default function RichText({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(<Fragment key={i++}>{text.slice(last, m.index)}</Fragment>);
    const [, label, href] = m;
    parts.push(
      href.startsWith('http') ? (
        <a key={i++} href={href} target="_blank" rel="noopener noreferrer" className="text-[#E35205] underline underline-offset-4 decoration-[#E35205]/40 hover:decoration-[#E35205]">
          {label}
        </a>
      ) : (
        <Link key={i++} href={href} className="text-[#E35205] underline underline-offset-4 decoration-[#E35205]/40 hover:decoration-[#E35205]">
          {label}
        </Link>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(<Fragment key={i++}>{text.slice(last)}</Fragment>);
  return <>{parts}</>;
}

/** Düz metin (meta / şema için): bağlantı işaretlemesini kaldırır. */
export function stripLinks(text: string) {
  return text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '$1');
}
