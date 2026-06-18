"use client";

import { Editor } from "@tinymce/tinymce-react";

const TINY_MCE_KEY_PROD="e1hjb7jbpbna0ihmdg4o03hvtfx6h3sykuzclhdg3lul5oj9"

export default function EditorClient() {
  return (
    <Editor
      apiKey={TINY_MCE_KEY_PROD}
      init={{
        height: 800,
        width:800,
        plugins: "lists link image table code help wordcount powerpaste",
        toolbar:
          "undo redo | formatselect | bold italic emoticons | alignleft aligncenter alignright alignjustify | bullist numlist outdent indent | pastetext",
        powerpaste_word_import: "clean",
        powerpaste_html_import: "clean",
        powerpaste_allow_local_images: true,
        skin: "oxide",
        content_css: "default",
      }}
    />
  );
}