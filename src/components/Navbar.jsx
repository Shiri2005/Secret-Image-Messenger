// src/components/Navbar.jsx
const Navbar = ({ activeTab, setActiveTab }) => {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b border-cyberGreen/30 bg-black/70 backdrop-blur-md shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center pb-15 space-x-3">
            <div className="text-2xl">🕶</div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-cyberGreen to-cyberPurple bg-clip-text text-transparent">
                Secret Image Messenger
              </h1>
              <p className="text-xs text-cyberGreen/60">Encrypt. Embed. Evade.</p>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex space-x-1 bg-black/60 p-2  rounded-lg border border-cyberGreen/30 mb-15 ml-5">
            <button
              onClick={() => setActiveTab('encode')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                activeTab === 'encode'
                  ? 'bg-cyberGreen text-black neon-glow shadow-md'
                  : 'text-cyberGreen hover:text-cyberGreen/80 hover:bg-cyberGreen/10'
              }`}
            >
              ENCODE
            </button>
            <button
              onClick={() => setActiveTab('decode')}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-all duration-300 ${
                activeTab === 'decode'
                  ? 'bg-cyberGreen text-black neon-glow shadow-md'
                  : 'text-cyberGreen hover:text-cyberGreen/80 hover:bg-cyberGreen/10'
              }`}
            >
              DECODE
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
