import AuthGuard from '@/components/AuthGuard';

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={['Patient']}>
      <div className="p-6 max-w-7xl mx-auto">
        {children}
      </div>
    </AuthGuard>
  );
}
