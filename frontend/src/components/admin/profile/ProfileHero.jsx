import { ShieldCheck } from 'lucide-react';

const ProfileHero = ({ profile, initials }) => {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-100 shadow-md">
      <div className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 p-6 text-white sm:p-7">
        <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-blue-400/20 blur-2xl" />
        <div className="absolute -bottom-16 left-10 h-36 w-36 rounded-full bg-indigo-300/20 blur-2xl" />

        <div className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            {profile?.profileImage ? (
              <img
                src={profile.profileImage}
                alt="Admin avatar"
                className="h-24 w-24 rounded-full border-4 border-white/40 object-cover shadow-lg"
              />
            ) : (
              <div className="grid h-24 w-24 place-items-center rounded-full border-4 border-white/40 bg-white/20 text-3xl font-bold">
                {initials}
              </div>
            )}
            <div>
              <h1 className="text-2xl font-bold sm:text-3xl">{profile?.name}</h1>
              <p className="mt-1 text-sm text-blue-100">{profile?.email}</p>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-1 rounded-full bg-white/20 px-3 py-1.5 text-sm font-medium backdrop-blur-sm">
            <ShieldCheck className="h-4 w-4" /> {profile?.role || 'Admin'}
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProfileHero;
