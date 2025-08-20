"use client";

import { Snippet } from "@/generated/prisma";
import Editor from "@monaco-editor/react";
import { useState } from "react";
import { Button } from "./ui/button";
import { saveSnippet } from "@/actions";

export default function EditSnippetForm({ snippet }: { snippet: Snippet }) {
  const [code, setCode] = useState(snippet.code);
  const handleForm = async (formData: FormData) => {
    await saveSnippet(snippet.id, formData.get("code") as string);
  };
  return (
    <div>
      <form
        action={handleForm}
        className="flex items-center justify-between my-2"
      >
        <h1 className="font-bold text-xl">Your Code Editor</h1>
        <Button type="submit">Save</Button>
        {/* hidden input to submit code */}
        <input type="hidden" name="code" value={code} />
      </form>

      <Editor
        height="40vh"
        defaultLanguage="javascript"
        value={code}
        onChange={(val) => setCode(val || "")}
        theme="vs-dark"
      />
    </div>
  );
}
