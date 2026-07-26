import { Smile, Users, Headphones, Megaphone, Bell, Settings } from 'lucide-react'
import Avatar from '../components/Avatar'
import StatCard from '../components/StatCard'
import RevenueChart from '../components/RevenueChart'
import RecentActivity from '../components/RecentActivity'
import { useAuth } from '../context/AuthContext'

const stats = [
  {
    icon: Smile,
    iconBg: '#f2e9fb',
    iconColor: '#9333ea',
    label: 'Happy Clients',
    value: '65K',
    barColor: '#9333ea',
    barTrack: '#f2e9fb',
    percent: 65,
  },
  {
    icon: Users,
    iconBg: '#e2f6ea',
    iconColor: '#16a34a',
    label: 'New Customers',
    value: '10K',
    barColor: '#16a34a',
    barTrack: '#e2f6ea',
    percent: 45,
  },
  {
    icon: Headphones,
    iconBg: '#e4e9ff',
    iconColor: '#4f46e5',
    label: 'New Deals',
    value: '755',
    barColor: '#4f46e5',
    barTrack: '#e4e9ff',
    percent: 55,
  },
  {
    icon: Megaphone,
    iconBg: '#feead9',
    iconColor: '#f97316',
    label: 'Campaign Leads',
    value: '34K',
    barColor: '#f97316',
    barTrack: '#feead9',
    percent: 70,
  },
]

function Dashboard() {
  const { user } = useAuth()
  const firstName = (user?.name || 'Aiden').split(' ')[0]

  return (
    <main className="px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-slate-800">Welcome back, {firstName}</h1>
          <p className="text-sm text-slate-400">
            Dashboard <span className="text-slate-300">/</span>{' '}
            <span className="font-medium text-indigo-600">Overview</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-100 hover:bg-slate-50">
            <Bell size={18} />
          </button>
          <button className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 ring-1 ring-slate-100 hover:bg-slate-50">
            <Settings size={18} />
          </button>
          <div className="flex items-center gap-2.5 pl-1">
            <Avatar name={user?.name || 'Aiden Hudson'} size={40} />
          </div>
        </div>
      </div>

      <div className="mb-6 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <RevenueChart />
        <RecentActivity />
      </div>
    </main>
  )
}

export default Dashboard
