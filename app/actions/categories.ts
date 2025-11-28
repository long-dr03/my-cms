'use server';

import dbConnect from '@/lib/db';
import { Category } from '@/models';
import { revalidatePath } from 'next/cache';

export async function getCategories() {
    await dbConnect();
    const categories = await Category.find().sort({ name: 1 }).lean();
    return categories.map((cat: any) => ({
        ...cat,
        _id: cat._id.toString(),
        createdAt: cat.createdAt?.toISOString(),
        updatedAt: cat.updatedAt?.toISOString(),
    }));
}

export async function createCategory(formData: FormData) {
    await dbConnect();

    const name = formData.get('name') as string;
    const slug = formData.get('slug') as string;
    const description = formData.get('description') as string;

    await Category.create({
        name,
        slug,
        description,
    });

    revalidatePath('/admin/categories');
}

export async function deleteCategory(id: string) {
    await dbConnect();
    await Category.findByIdAndDelete(id);
    revalidatePath('/admin/categories');
}
