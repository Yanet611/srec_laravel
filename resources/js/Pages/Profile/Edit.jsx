import AppLayout from '@/Layouts/AppLayout';
import { Head } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';
import { Key, Shield, User } from 'lucide-react';

export default function Edit({ mustVerifyEmail, status }) {
    return (
        <AppLayout title="Mon Profil">
            <Head title="Profil" />

            <div className="page-header">
                <div>
                    <h2 className="page-title flex items-center gap-2">
                        <User size={20} className="text-srec-400" /> Mon Profil
                    </h2>
                    <p className="page-subtitle">Gérez vos informations personnelles et vos paramètres de sécurité</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-3 gap-6 max-w-6xl">
  {/* Personal Info */}
  <div className="card-glass p-6">
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.08]">
      <div className="w-10 h-10 rounded-xl bg-blue-600/10 text-blue-400 flex items-center justify-center">
        <User size={20} />
      </div>
      <h3 className="text-lg font-semibold text-slate-100">Informations Personnelles</h3>
    </div>
    <UpdateProfileInformationForm mustVerifyEmail={mustVerifyEmail} status={status} className="max-w-xl" />
  </div>

  {/* Security */}
  <div className="card-glass p-6">
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.08]">
      <div className="w-10 h-10 rounded-xl bg-purple-600/10 text-purple-400 flex items-center justify-center">
        <Key size={20} />
      </div>
      <h3 className="text-lg font-semibold text-slate-100">Sécurité du compte</h3>
    </div>
    <UpdatePasswordForm className="max-w-xl" />
  </div>

  {/* Danger Zone */}
  <div className="card-glass p-6 border-red-500/20">
    <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/[0.08]">
      <div className="w-10 h-10 rounded-xl bg-red-600/10 text-red-400 flex items-center justify-center">
        <Shield size={20} />
      </div>
      <h3 className="text-lg font-semibold text-slate-100">Zone Dangereuse</h3>
    </div>
    <DeleteUserForm className="max-w-xl" />
  </div>
</div>
        </AppLayout>
    );
}
