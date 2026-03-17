import AuthGuard from '@/components/AuthGuard';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={['Admin']}>
      <div className="p-6 max-w-7xl mx-auto">
        {children}
      </div>
    </AuthGuard>
  );
}
