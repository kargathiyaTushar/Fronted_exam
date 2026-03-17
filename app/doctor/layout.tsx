import AuthGuard from '@/components/AuthGuard';

export default function DoctorLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={['Doctor']}>
      <div className="p-6 max-w-7xl mx-auto">
        {children}
      </div>
    </AuthGuard>
  );
}
