import { Button } from "@/components/ui/button";
import prisma from "@/lib/prisma";
import Link from "next/link";
import { deleteSnippet } from "@/actions";

export default async function Page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const res = parseInt((await params).id);
  const snippet = await prisma.snippet.findUnique({ where: { id: res } });
  if (!snippet) return <h1>Snippet not found</h1>;
  return (
    <>
      <div className="flex flex-col gap-4">
        <div className="flex items-center justify-between">
          <h1 className="font-bold text-x">{snippet.title}</h1>
          <div className="flex items-center gap-2">
            <Link href={`/snippet/${snippet.id}/edit`}>
              <Button className="cursor-pointer">Edit</Button>
            </Link>
            <form action={deleteSnippet.bind(null, snippet.id)}>
              <Button
                variant="destructive"
                className="cursor-pointer"
                type="submit"
              >
                Delete
              </Button>
            </form>
          </div>
        </div>
        <pre className="bg-gray-200 p-4 rounded">
          <code>{snippet.code}</code>
        </pre>
      </div>
    </>
  );
}
