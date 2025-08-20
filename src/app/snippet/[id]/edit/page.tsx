// "use client";
import EditSnippetForm from "@/components/EditSnippetForm";
import prisma from "@/lib/prisma";

export default async function editPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const res = parseInt((await params).id);
  const snippet = await prisma.snippet.findUnique({ where: { id: res } });
  if (!snippet) return <h1>Snippet not found</h1>;
  return (
    <>
      <EditSnippetForm snippet={snippet} />
    </>
  );
}
