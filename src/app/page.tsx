import Image from "next/image";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import prisma from "@/lib/prisma";

export default async function Home() {
  const res = await prisma.snippet.findMany();
  return (
   <>
     <h1 className="font-bold text-2xl">Home</h1>
     <div className="flex items-center justify-between container mx-auto">
      <h1 className="font-bold">Snippet</h1>
      <Link href={"/snippet/new"}><Button className="cursor-pointer">New</Button></Link>
     </div>
     {
      res.map((snippet) => {
        return (
          <div key={snippet.id} className="flex items-center justify-between container mx-auto my-4 bg-gray-200 rounded">
            <h1 className="font-bold p-2">{snippet.title}</h1>
            <Link href={`/snippet/${snippet.id}`}><Button variant="link" className="cursor-pointer">View</Button></Link>
          </div>
        )
      })
     }
   </>
  );
}
