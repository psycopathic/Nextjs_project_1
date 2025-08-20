// "use client"
import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import prisma from '@/lib/prisma';
import { redirect } from 'next/navigation';

const createSnippetPage = () => {
    const createSnippetHandler = async(formData: FormData) =>{
        "use server"
        const title = formData.get('title') as string;
        const code = formData.get('code') as string;

        const snippet = await prisma.snippet.create({
            data: {
                title,
                code 
            }
        })

        console.log(snippet);
        redirect("/")
    }

  return (
    <form action={createSnippetHandler}>
        <div>
            <Label>Title</Label>
            <Input type="text" name="title" id="title"/>
        </div>
        <div>
            <Label>Code</Label>
            <Textarea name="code" id="code"></Textarea>
        </div>
        <Button type='submit' className="cursor-pointer w-full m-1">New</Button>
    </form>
  )
}

export default createSnippetPage

























