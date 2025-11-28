import Link from 'next/link';
import {
    LayoutDashboard,
    FileText,
    Tags,
    Users,
    Settings,
    LogOut,
    FolderOpen
} from 'lucide-react';

const Sidebar = () => {
    return (
        <aside className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 overflow-y-auto">
            <div className="p-6">
                <h1 className="text-2xl font-bold text-blue-500">AdminPanel</h1>
            </div>

            <nav className="mt-6 px-4">
                <div className="space-y-2">
                    <Link href="/admin" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <LayoutDashboard size={20} />
                        <span>Dashboard</span>
                    </Link>

                    <div className="pt-4 pb-2">
                        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">Content</p>
                    </div>

                    <Link href="/admin/posts" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <FileText size={20} />
                        <span>Posts</span>
                    </Link>

                    <Link href="/admin/categories" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <FolderOpen size={20} />
                        <span>Categories</span>
                    </Link>

                    <Link href="/admin/tags" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <Tags size={20} />
                        <span>Tags</span>
                    </Link>

                    <Link href="/admin/pages" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <FileText size={20} />
                        <span>Pages</span>
                    </Link>

                    <div className="pt-4 pb-2">
                        <p className="px-4 text-xs font-semibold text-gray-500 uppercase tracking-wider">System</p>
                    </div>

                    <Link href="/admin/users" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <Users size={20} />
                        <span>Users</span>
                    </Link>

                    <Link href="/admin/settings" className="flex items-center gap-3 px-4 py-3 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                        <Settings size={20} />
                        <span>Settings</span>
                    </Link>
                </div>
            </nav>

            <div className="absolute bottom-0 w-full p-4 border-t border-gray-800">
                <button className="flex items-center gap-3 px-4 py-3 w-full text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors">
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
