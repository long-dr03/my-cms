'use server';

import dbConnect from '@/lib/db';
import { Page } from '@/models';
import { revalidatePath } from 'next/cache';

export async function getPages() {
    await dbConnect();
    const pages = await Page.find().sort({ title: 1 }).lean();
    return pages.map((page: any) => ({
        ...page,
        _id: page._id.toString(),
        createdAt: page.createdAt?.toISOString(),
        updatedAt: page.updatedAt?.toISOString(),
    }));
}

export async function createPage(formData: FormData) {
    await dbConnect();

    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const content = formData.get('content') as string;
    const status = formData.get('status') as string;

    await Page.create({
        title,
        slug,
        content,
        status,
    });

    revalidatePath('/admin/pages');
}

export async function deletePage(id: string) {
    await dbConnect();
    await Page.findByIdAndDelete(id);
    revalidatePath('/admin/pages');
}
