import { useState } from 'react';
import { User, Shield, Users, Bell } from 'lucide-react';
import { Card } from '../../components/ui/Card';
import { Button } from '../../components/ui/Button';
import { Badge } from '../../components/ui/Badge';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setRole } from '../../features/auth/authSlice';
import type { Role } from '../../types';

const roles: Role[] = ['viewer', 'developer', 'approver', 'admin'];

export default function SettingsPage() {
  const dispatch = useAppDispatch();
  const user = useAppSelector((s) => s.auth.user);
  const [activeTab, setActiveTab] = useState<'profile' | 'org' | 'team' | 'notifications'>('profile');

  return (
    <div className="p-6 max-w-3xl space-y-4 animate-fade-in">
      {/* Tabs */}
      <div className="flex gap-1 bg-gray-900 border border-gray-800 rounded-lg p-1 w-fit">
        {[
          { id: 'profile', label: 'Profile', icon: User },
          { id: 'org', label: 'Organization', icon: Shield },
          { id: 'team', label: 'Team', icon: Users },
          { id: 'notifications', label: 'Notifications', icon: Bell },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setActiveTab(id as typeof activeTab)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm transition-colors ${activeTab === id ? 'bg-gray-700 text-gray-100' : 'text-gray-500 hover:text-gray-300'}`}
          >
            <Icon size={13} /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'profile' && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-200 mb-4 flex items-center gap-2"><User size={14} /> Profile</h3>
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-brand-700 flex items-center justify-center text-xl font-semibold text-white">
                {user?.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <p className="text-sm font-medium text-gray-200">{user?.name}</p>
                <p className="text-xs text-gray-500">{user?.email}</p>
                <Badge variant={user?.role === 'admin' ? 'success' : 'default'} className="mt-1">{user?.role}</Badge>
              </div>
            </div>
            <div className="border-t border-gray-800 pt-4">
              <p className="text-xs font-medium text-gray-400 mb-2">Demo: Switch Role</p>
              <div className="flex gap-2 flex-wrap">
                {roles.map((r) => (
                  <Button
                    key={r}
                    size="sm"
                    variant={user?.role === r ? 'primary' : 'ghost'}
                    onClick={() => dispatch(setRole(r))}
                  >
                    {r}
                  </Button>
                ))}
              </div>
              <p className="text-xs text-gray-600 mt-2">Switching roles changes which actions are available throughout the app.</p>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'org' && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-200 mb-4 flex items-center gap-2"><Shield size={14} /> Organization</h3>
          <div className="space-y-3 text-sm">
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-500">Organization</span>
              <span className="text-gray-300">Acme Corp</span>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-500">Plan</span>
              <Badge variant="success">Enterprise</Badge>
            </div>
            <div className="flex justify-between py-2 border-b border-gray-800">
              <span className="text-gray-500">Org ID</span>
              <span className="text-gray-500 font-mono">org_acme_corp</span>
            </div>
            <div className="flex justify-between py-2">
              <span className="text-gray-500">Approval required for</span>
              <span className="text-gray-300">Production deployments</span>
            </div>
          </div>
        </Card>
      )}

      {activeTab === 'team' && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-200 mb-4 flex items-center gap-2"><Users size={14} /> Team Members</h3>
          <div className="space-y-3">
            {[
              { name: 'Alex Kim', email: 'alex.kim@acme.io', role: 'admin' as Role },
              { name: 'Sam Lee', email: 'sam.lee@acme.io', role: 'developer' as Role },
              { name: 'Jordan Park', email: 'jordan.park@acme.io', role: 'approver' as Role },
            ].map((member) => (
              <div key={member.email} className="flex items-center gap-3 py-2 border-b border-gray-800 last:border-0">
                <div className="w-8 h-8 rounded-full bg-brand-800 flex items-center justify-center text-xs font-medium text-white">
                  {member.name.split(' ').map((n) => n[0]).join('')}
                </div>
                <div className="flex-1">
                  <p className="text-sm text-gray-200">{member.name}</p>
                  <p className="text-xs text-gray-500">{member.email}</p>
                </div>
                <Badge variant={member.role === 'admin' ? 'success' : 'default'}>{member.role}</Badge>
              </div>
            ))}
          </div>
        </Card>
      )}

      {activeTab === 'notifications' && (
        <Card>
          <h3 className="text-sm font-semibold text-gray-200 mb-4 flex items-center gap-2"><Bell size={14} /> Notification Preferences</h3>
          <div className="space-y-3 text-sm">
            {['Run failures', 'Deployment approvals', 'Eval regressions', 'Audit alerts'].map((item) => (
              <div key={item} className="flex items-center justify-between py-2 border-b border-gray-800 last:border-0">
                <span className="text-gray-300">{item}</span>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" defaultChecked className="sr-only peer" />
                  <div className="w-9 h-5 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-600"></div>
                </label>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
