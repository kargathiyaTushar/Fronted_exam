import AuthGuard from '@/components/AuthGuard';

export default function ReceptionistLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGuard allowedRoles={['Receptionist']}>
      <div className="p-6 max-w-7xl mx-auto">
        {children}
      </div>
    </AuthGuard>
  );
}
