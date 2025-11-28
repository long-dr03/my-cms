'use server';

import dbConnect from '@/lib/db';
import { User } from '@/models';
import { revalidatePath } from 'next/cache';

export async function getUsers() {
    await dbConnect();
    const users = await User.find().sort({ createdAt: -1 }).lean();
    return users.map((user: any) => ({
        ...user,
        _id: user._id.toString(),
        createdAt: user.createdAt?.toISOString(),
        updatedAt: user.updatedAt?.toISOString(),
    }));
}

export async function createUser(formData: FormData) {
    await dbConnect();

    const name = formData.get('name') as string;
    const email = formData.get('email') as string;
    const role = formData.get('role') as string;

    // Note: Password handling is omitted for simplicity as requested, 
    // but in a real app, we would hash it here.
    await User.create({
        name,
        email,
        role,
    });

    revalidatePath('/admin/users');
}

export async function deleteUser(id: string) {
    await dbConnect();
    await User.findByIdAndDelete(id);
    revalidatePath('/admin/users');
}
