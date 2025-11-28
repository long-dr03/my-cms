```
import Sidebar from '@/components/admin/Sidebar';
import Header from '@/components/admin/Header';
import { auth } from '@/auth';
import { redirect } from 'next/navigation';

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  const userRole = (session?.user as any)?.role;

  if (userRole !== 'admin' && userRole !== 'editor') {
    // If not admin or editor, redirect to home or show unauthorized
    // For now, redirect to home
    redirect('/');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <Header />
      <main className="pl-64 pt-16 min-h-screen">
        <div className="p-8">
          {children}
        </div>
      </main>
    </div>
  );
}
```
