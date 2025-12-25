import { serverAuth } from '@/lib/server-auth';
import { redirect } from 'next/navigation';
import TaskList from '@/components/TaskList';
import Link from 'next/link';
import { cookies } from 'next/headers';

// Server action for signing out
async function signOut() {
  'use server';

  // Delete the access token cookie
  const cookieStore = await cookies();
  cookieStore.delete('access_token');

  // Redirect to home page after sign out
  redirect('/');
}

export default async function TasksPage() {
  // For server components, we can't access localStorage, so we'll render the page
  // and let the client components handle authentication
  // The TaskList component will handle authentication on the client side
  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-black to-gray-950" />
        
        {/* Grid pattern */}
        <div 
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `linear-gradient(to right, #8b5cf6 1px, transparent 1px),
                             linear-gradient(to bottom, #8b5cf6 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }}
        />
        
        {/* Animated orbs */}
        <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-3xl animate-orb-1" />
        <div className="absolute bottom-1/3 right-1/4 w-[600px] h-[600px] bg-pink-600/10 rounded-full blur-3xl animate-orb-2" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-violet-600/5 rounded-full blur-3xl animate-orb-3" />
      </div>

      <div className="relative min-h-screen">
        <header className="bg-gray-900/70 backdrop-blur-2xl border-b border-gray-800/30 sticky top-0 z-10">
          <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex justify-between items-center">
            <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
             TasK FLow
            </h1>
            <nav className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-xl rounded-full p-1 border border-gray-700/50">
              <Link
                href="/"
                className="text-gray-300 hover:text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-gray-700/50"
              >
                Home
              </Link>
              <Link
                href="/tasks"
                className="text-white px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-purple-600 to-pink-600 shadow-lg shadow-purple-500/20"
              >
                My Tasks
              </Link>
              <form action={signOut} className="inline">
                <button
                  type="submit"
                  className="text-gray-300 hover:text-white px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 hover:bg-gray-700/50"
                >
                  Sign out
                </button>
              </form>
            </nav>
          </div>
        </header>

        <main className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-12 text-center px-4">
            <h2 className="text-4xl md:text-5xl font-black mb-6">
              <span className="block bg-gradient-to-r from-white via-gray-200 to-white bg-clip-text text-transparent">
                Your Tasks
              </span>
              <span className="block bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400 bg-clip-text text-transparent text-xl md:text-2xl mt-3">
                Manage your productivity
              </span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Stay organized and boost your productivity with our intuitive task management system
            </p>
          </div>

          <div className="flex justify-center mb-8">
            <Link
              href="/tasks/new"
              className="group relative py-3 px-6 rounded-full text-base font-semibold text-white overflow-hidden transition-all duration-500 transform hover:scale-[1.02] active:scale-[0.98] shadow-lg shadow-purple-500/30"
            >
              {/* Button background */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-violet-600 to-pink-600 rounded-full" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-700 via-violet-700 to-pink-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-full" />
              
              {/* Button content */}
              <span className="relative flex items-center justify-center">
                <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
                Add New Task
              </span>
              
              {/* Button glow */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-600 to-pink-600 blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-300" />
            </Link>
          </div>

          <div className="max-w-4xl mx-auto">
            <TaskList />
          </div>
        </main>

        <footer className="bg-gray-900/70 backdrop-blur-2xl border-t border-gray-800/30 mt-12">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-center md:text-left text-sm text-gray-500">
                © {new Date().getFullYear()} TaskFlow. All rights reserved.
              </p>
              <div className="flex space-x-6">
                <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-300 text-sm">
                  Privacy Policy
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-300 text-sm">
                  Terms of Service
                </a>
                <a href="#" className="text-gray-500 hover:text-gray-300 transition-colors duration-300 text-sm">
                  Contact
                </a>
              </div>
            </div>
          </div>
        </footer>
      </div>


    </div>
  );
}