import { useEffect, useState } from 'react';
import { useAuth } from '../hooks/useAuth';
import * as authService from '../services/authService';

const Dashboard = () => {
  const { user, setUser } = useAuth();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const load = async () => {
      setLoading(true);
      try {
        const { data } = await authService.getProfile();
        setUser(data);
      } catch (err) {
        // ignore
      } finally {
        setLoading(false);
      }
    };
    if (!user) load();
  }, []);

  return (
    <div className="max-w-3xl mx-auto py-12">
      <h2 className="text-2xl font-semibold mb-4">Dashboard</h2>
      {loading ? (
        <p>Loading...</p>
      ) : (
        <div className="bg-white p-6 rounded shadow">
          <p className="mb-2">Name: {user?.name}</p>
          <p className="mb-2">Email: {user?.email}</p>
          <p>Verified: {user?.isEmailVerified ? 'Yes' : 'No'}</p>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
import { CalendarDays, CheckCircle2, Users } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { formatDisplayDate } from '../utils/formatDate';

const stats = [
  { label: 'Active Users', value: '1,248', icon: Users },
  { label: 'Completed Tasks', value: '328', icon: CheckCircle2 },
  { label: 'Last Updated', value: formatDisplayDate(new Date(), 'PP'), icon: CalendarDays },
];

const Dashboard = () => {
  const { user } = useAuth();

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <p className="text-sm font-medium text-slate-500">Dashboard</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-950">
          Welcome, {user?.name || 'User'}
        </h1>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <article key={stat.label} className="rounded-md border border-slate-200 bg-white p-5 shadow-soft">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500">{stat.label}</p>
                <Icon className="h-5 w-5 text-brand-700" />
              </div>
              <p className="mt-4 text-2xl font-bold text-slate-950">{stat.value}</p>
            </article>
          );
        })}
      </div>

      <div className="mt-8 rounded-md border border-slate-200 bg-white p-6 shadow-soft">
        <h2 className="text-lg font-semibold text-slate-950">API Layer Ready</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Connect dashboard widgets to dashboardService and use useApi for loading and error
          states when your backend endpoints are available.
        </p>
      </div>
    </section>
  );
};

export default Dashboard;
