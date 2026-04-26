'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, FileText, Activity, Map, Mic, Briefcase, BookOpen, User, Settings } from 'lucide-react';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Sidebar() {
  const pathname = usePathname();
  const [userName, setUserName] = useState('Loading...');
  const [userInitials, setUserInitials] = useState('...');
  const [userRole, setUserRole] = useState('Student');

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          setUserName('User');
          setUserInitials('U');
          return;
        }
        const res = await axios.get('http://localhost:5000/api/user/profile', {
          headers: { Authorization: `Bearer ${token}` }
        });
        
        const name = res.data.name || 'User';
        setUserName(name);
        
        const parts = name.split(' ').filter(Boolean);
        let initials = parts[0]?.charAt(0).toUpperCase() || 'U';
        if (parts.length > 1) {
          initials += parts[parts.length - 1].charAt(0).toUpperCase();
        }
        setUserInitials(initials);
        
        setUserRole(res.data.careerGoal || 'Student');
      } catch (err) {
        console.error('Failed to fetch user in sidebar:', err);
        setUserName('User');
        setUserInitials('U');
      }
    };
    
    fetchUser();
  }, []);

  const links = [
    { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    { name: 'Resume Analyzer', href: '/resume-analyzer', icon: FileText },
    { name: 'Skill Gap', href: '/skill-gap', icon: Activity },
    { name: 'Career Roadmap', href: '/career-roadmap', icon: Map },
    { name: 'Interview Trainer', href: '/interview-trainer', icon: Mic },
    { name: 'Jobs', href: '/jobs', icon: Briefcase },
    { name: 'Learning', href: '/learning', icon: BookOpen },
    { name: 'Analytics', href: '/analytics', icon: Activity },
    { name: 'Profile', href: '/profile', icon: User },
    { name: 'Settings', href: '/settings', icon: Settings },
  ];

  return (
    <div className="w-64 bg-[#0f172a] text-gray-300 border-r border-white/10 h-screen flex flex-col fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        <h2 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">VidyaMitra</h2>
      </div>
      <nav className="flex-1 px-4 space-y-1">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = pathname === link.href;
          return (
            <Link 
              key={link.name} 
              href={link.href}
              className={`flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${isActive ? 'bg-blue-600/20 text-blue-400' : 'hover:bg-white/5 hover:text-white'}`}
            >
              <Icon size={20} />
              <span className="font-medium">{link.name}</span>
            </Link>
          );
        })}
      </nav>
      <div className="p-4 border-t border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center text-white font-bold shrink-0">{userInitials}</div>
          <div className="overflow-hidden">
            <p className="text-sm font-medium text-white truncate">{userName}</p>
            <p className="text-xs text-gray-400 truncate">{userRole}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
