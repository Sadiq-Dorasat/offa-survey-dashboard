'use client'


interface HeaderProps {
  onLogout: () => void
}

export default function Header({ onLogout }: HeaderProps) {
  return (
    <header className="bg-white shadow-sm border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-4">
              <img 
                src="/offa-logo.svg" 
                alt="OFFA Logo" 
                className="h-8 w-auto"
              />
              <div className="hidden sm:block text-gray-400">×</div>
              <img 
                src="/muslim-census-logo.svg" 
                alt="Muslim Census Logo" 
                className="h-6 w-auto"
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={onLogout}
              className="text-sm text-gray-600 hover:text-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 rounded px-3 py-1"
            >
              Log out
            </button>
          </div>
        </div>
      </div>
    </header>
  )
}
