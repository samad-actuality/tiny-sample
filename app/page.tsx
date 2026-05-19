"use client";

import dynamic from "next/dynamic";

const EditorClient = dynamic(() => import("./TinyEditor"), {
  ssr: false,
});

export default function Page() {
  return (
    <main>
      <EditorClient />
    </main>
  );
}