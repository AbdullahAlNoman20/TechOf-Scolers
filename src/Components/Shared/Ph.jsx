import { useState } from "react";
import { Image as Im, Play } from "lucide-react";
import { useImages, pick } from "../hooks/useImages";
// Unsplash photo (public/data/images.json) first, then /public/images/<src>, then a flat box.
export default function Ph({ src, alt = "", className = "", video=false,hd=false}){
  const m = useImages(),
    [bad, setBad] = useState([]);
  const p = pick(m, src),
    url=m&&[hd?p?.url?.replace(/&w=\d+&h=\d+/,'&w=1600&h=700'):p?.url, `/images/${src}`].find((u) => u && !bad.includes(u));
  if (!m) return <div className={`animate-pulse bg-[#DCE8F7] ${className}`} />;
  if (url)
    return (
      <img
        src={url}
        alt={alt || (url === p?.url ? p.alt : "")}
        loading="lazy"
        decoding="async"
        onError={() => setBad((b) => [...b, url])}
        className={`min-w-0 max-w-full object-cover ${className}`}
      />
    );
  return (
    <div
      className={`grid place-items-center overflow-hidden bg-[#DCE8F7] text-brand ${className}`}
    >
      {video ? <Play size={22} /> : <Im size={20} />}
    </div>
  );
}
export function Avatar({ u, size = 48 }) {
  const m = useImages(),
    [bad, setBad] = useState([]);
  const src = `instructors/${u.id}.jpg`,
    url =
      m &&
      [pick(m, src)?.url, `/images/${src}`].find((x) => x && !bad.includes(x));
  return url ? (
    <img
      src={url}
      alt={u.name}
      loading="lazy"
      onError={() => setBad((b) => [...b, url])}
      className="shrink-0 rounded-full object-cover"
      style={{ width: size, height: size }}
    />
  ) : (
    <span
      className="grid shrink-0 place-items-center rounded-full font-bold text-white"
      style={{ width: size, height: size, background: u.color || "#0B3A7A" }}
    >
      {u.name?.[0]}
    </span>
  );
}
