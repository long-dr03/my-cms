'use server';

import dbConnect from '@/lib/db';
import { Tag } from '@/models';
import { revalidatePath } from 'next/cache';

export async function getTags() {
    await dbConnect();
    const tags = await Tag.find().sort({ name: 1 }).lean();
    return tags.map((tag: any) => ({
        ...tag,
        _id: tag._id.toString(),
        createdAt: tag.createdAt?.toISOString(),
        updatedAt: tag.updatedAt?.toISOString(),
    }));
}

export async function createTag(formData: FormData) {
    await dbConnect();

    const name = formData.get('name') as string;
    const slug = formData.get('slug') as string;

    await Tag.create({
        name,
        slug,
    });

    revalidatePath('/admin/tags');
}

export async function deleteTag(id: string) {
    await dbConnect();
    await Tag.findByIdAndDelete(id);
    revalidatePath('/admin/tags');
}
