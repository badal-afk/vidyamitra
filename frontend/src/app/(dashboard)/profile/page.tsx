'use client';
import { useState, useEffect } from 'react';
import axios from 'axios';

export default function Profile() {
  const [profile, setProfile] = useState({
    name: 'Loading...',
    email: '',
    location: '',
    education: '',
    careerGoal: '',
    skills: [] as string[]
  });
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  
  // Temporary edit state
  const [editForm, setEditForm] = useState(profile);
  const [newSkill, setNewSkill] = useState('');

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      if (!token) return;
      const res = await axios.get('http://localhost:5000/api/user/profile', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
      setEditForm(res.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const saveProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('http://localhost:5000/api/user/profile', editForm, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
      setIsEditing(false);
    } catch (err) {
      console.error(err);
      alert('Failed to save profile');
    }
  };

  const addSkill = () => {
    if (newSkill && !editForm.skills?.includes(newSkill)) {
      setEditForm({ ...editForm, skills: [...(editForm.skills || []), newSkill] });
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setEditForm({ ...editForm, skills: editForm.skills?.filter(s => s !== skillToRemove) });
  };

  if (loading) return <div className="p-8">Loading profile...</div>;

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold mb-2">User Profile</h1>
        <p className="text-gray-400">Manage your personal information and career settings.</p>
      </div>

      <div className="bg-[#1e293b] p-8 rounded-2xl border border-white/10 mb-8 flex flex-col md:flex-row gap-8 items-start relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/4"></div>
        <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-5xl font-bold text-white shadow-xl shadow-blue-500/20 shrink-0 relative z-10">
          {profile.name ? profile.name.charAt(0).toUpperCase() : 'U'}
        </div>
        <div className="flex-1 relative z-10 w-full">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-3xl font-extrabold text-white mb-1">{profile.name}</h2>
              <p className="text-blue-400 font-medium">{profile.careerGoal || 'Aspiring Professional'}</p>
            </div>
            {isEditing ? (
              <button onClick={saveProfile} className="px-6 py-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-sm font-bold transition-all shadow-lg hover:shadow-blue-500/25">Save Profile</button>
            ) : (
              <button onClick={() => setIsEditing(true)} className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium transition-colors">Edit Profile</button>
            )}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div>
              <p className="text-xs text-gray-500 mb-1">Email</p>
              {isEditing ? 
                <input type="text" value={editForm.email} onChange={e => setEditForm({...editForm, email: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded px-3 py-1 text-sm text-white focus:outline-none" /> : 
                <p className="text-gray-200">{profile.email}</p>
              }
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Location</p>
               {isEditing ? 
                <input type="text" value={editForm.location || ''} onChange={e => setEditForm({...editForm, location: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded px-3 py-1 text-sm text-white focus:outline-none" /> : 
                <p className="text-gray-200">{profile.location || 'Not specified'}</p>
              }
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Education</p>
               {isEditing ? 
                <input type="text" value={editForm.education || ''} onChange={e => setEditForm({...editForm, education: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded px-3 py-1 text-sm text-white focus:outline-none" /> : 
                <p className="text-gray-200">{profile.education || 'Not specified'}</p>
              }
            </div>
            <div>
              <p className="text-xs text-gray-500 mb-1">Target Role</p>
               {isEditing ? 
                <input type="text" value={editForm.careerGoal || ''} onChange={e => setEditForm({...editForm, careerGoal: e.target.value})} className="w-full bg-black/30 border border-white/10 rounded px-3 py-1 text-sm text-white focus:outline-none" /> : 
                <p className="text-gray-200">{profile.careerGoal || 'Not specified'}</p>
              }
            </div>
          </div>
        </div>
      </div>

      <div className="bg-[#1e293b] p-8 rounded-2xl border border-white/10">
        <h3 className="text-xl font-bold mb-6">Current Skills</h3>
        <div className="flex flex-wrap gap-3">
          {(isEditing ? editForm.skills : profile.skills)?.map(s => (
            <span key={s} className="px-4 py-2 bg-[#0f172a] rounded-full text-sm font-medium border border-white/10 flex items-center gap-2">
              {s}
              {isEditing && <button onClick={() => removeSkill(s)} className="text-gray-500 hover:text-red-400">×</button>}
            </span>
          ))}
          
          {isEditing && (
             <div className="flex items-center gap-2">
                <input 
                  type="text" 
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                  placeholder="New skill..."
                  className="px-4 py-2 bg-[#0f172a] rounded-full text-sm border border-white/10 focus:outline-none focus:border-blue-500 text-white"
                />
                <button onClick={addSkill} className="px-3 py-1 bg-blue-600/20 text-blue-400 rounded-full text-sm font-bold border border-blue-500/30 hover:bg-blue-600/30 transition-colors">
                  Add
                </button>
             </div>
          )}
          {!isEditing && (!profile.skills || profile.skills.length === 0) && (
              <p className="text-sm text-gray-500">No skills added yet. Click Edit Profile to add some.</p>
          )}
        </div>
      </div>
    </div>
  );
}
