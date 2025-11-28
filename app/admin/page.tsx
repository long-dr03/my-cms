import { FileText, Users, Tags, Eye } from 'lucide-react';
import dbConnect from '@/lib/db';
import { Post, User, Category, Page } from '@/models';

async function getStats() {
    await dbConnect();
    const postCount = await Post.countDocuments();
    const userCount = await User.countDocuments();
    const categoryCount = await Category.countDocuments();
    const pageCount = await Page.countDocuments();

    return {
        postCount,
        userCount,
        categoryCount,
        pageCount
    };
}

export default async function AdminDashboard() {
    const stats = await getStats();

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Posts</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.postCount}</p>
                        </div>
                        <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center text-blue-600">
                            <FileText size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Users</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.userCount}</p>
                        </div>
                        <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-600">
                            <Users size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Categories</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.categoryCount}</p>
                        </div>
                        <div className="w-12 h-12 bg-purple-50 rounded-lg flex items-center justify-center text-purple-600">
                            <Tags size={24} />
                        </div>
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm font-medium text-gray-500">Total Pages</p>
                            <p className="text-2xl font-bold text-gray-900 mt-1">{stats.pageCount}</p>
                        </div>
                        <div className="w-12 h-12 bg-orange-50 rounded-lg flex items-center justify-center text-orange-600">
                            <Eye size={24} />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
