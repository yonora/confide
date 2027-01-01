"use client";

import { useEffect, useRef, useState } from "react";

export default function ReadMore({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [cut, setCut] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (el) setCut(el.scrollHeight > el.clientHeight + 2);
  }, [html]);

  return (
    <>
      <div
        ref={ref}
        className="line-clamp-4 overflow-hidden text-sm"
        dangerouslySetInnerHTML={{ __html: html }}
      />
      {cut && (
        <span className="mt-1 inline-block text-sm font-medium text-accent">
          Read more →
        </span>
      )}
    </>
  );
}
