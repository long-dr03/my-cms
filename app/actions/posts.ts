'use server';

import dbConnect from '@/lib/db';
import { Post } from '@/models';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function getPosts() {
    await dbConnect();
    const posts = await Post.find().sort({ createdAt: -1 }).lean();
    // Convert ObjectId to string for client component serialization
    return posts.map((post: any) => ({
        ...post,
        _id: post._id.toString(),
        author: post.author?.toString(),
        categories: post.categories?.map((c: any) => c.toString()),
        tags: post.tags?.map((t: any) => t.toString()),
        createdAt: post.createdAt?.toISOString(),
        updatedAt: post.updatedAt?.toISOString(),
        publishedAt: post.publishedAt?.toISOString(),
    }));
}

export async function getPost(id: string) {
    await dbConnect();
    const post = await Post.findById(id).lean();
    if (!post) return null;
    return {
        ...post,
        _id: post._id.toString(),
        author: post.author?.toString(),
        categories: post.categories?.map((c: any) => c.toString()),
        tags: post.tags?.map((t: any) => t.toString()),
        createdAt: post.createdAt?.toISOString(),
        updatedAt: post.updatedAt?.toISOString(),
        publishedAt: post.publishedAt?.toISOString(),
    };
}

export async function createPost(formData: FormData) {
    await dbConnect();

    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const content = formData.get('content') as string;
    const excerpt = formData.get('excerpt') as string;
    const status = formData.get('status') as string;

    await Post.create({
        title,
        slug,
        content,
        excerpt,
        status,
        publishedAt: status === 'published' ? new Date() : null,
    });

    revalidatePath('/admin/posts');
    redirect('/admin/posts');
}

export async function updatePost(id: string, formData: FormData) {
    await dbConnect();

    const title = formData.get('title') as string;
    const slug = formData.get('slug') as string;
    const content = formData.get('content') as string;
    const excerpt = formData.get('excerpt') as string;
    const status = formData.get('status') as string;

    await Post.findByIdAndUpdate(id, {
        title,
        slug,
        content,
        excerpt,
        status,
        publishedAt: status === 'published' ? new Date() : null,
    });

    revalidatePath('/admin/posts');
    redirect('/admin/posts');
}

export async function deletePost(id: string) {
    await dbConnect();
    await Post.findByIdAndDelete(id);
    revalidatePath('/admin/posts');
}
