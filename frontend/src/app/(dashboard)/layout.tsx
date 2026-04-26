import Sidebar from '@/components/Sidebar';
import Chatbot from '@/components/Chatbot';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="min-h-screen bg-[#020617] text-white flex">
      <Sidebar />
      <main className="flex-1 ml-64 p-8 overflow-y-auto w-full relative">
        {children}
        <Chatbot />
      </main>
    </div>
  )
}

