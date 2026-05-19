"use client";

import { Editor } from "@tinymce/tinymce-react";
const TINY_MCE_KEY_PROD="_API_KEY__"
export default function EditorClient() {
  return (
    <Editor
      apiKey={TINY_MCE_KEY_PROD}
      init={{
        height: 800,
        width:800,
        plugins: "lists link image table code help wordcount",
        toolbar:
          "undo redo | formatselect | bold italic emoticons | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent",
        skin: "oxide-dark",
        content_css: "dark",
      }}
    />
  );
}