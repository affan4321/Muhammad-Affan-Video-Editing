export default function Footer() {
  return (
    <footer className="bg-brand-dark text-white py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col items-center justify-center space-y-6">
          {/* Logo Icon */}
          <div className="w-16 h-16">
            <img 
              src="/latestFace.svg" 
              alt="Muhammad Affan Logo" 
              className="w-full h-full rounded-lg"
            />
          </div>

          {/* Copyright */}
          <p className="text-gray-400 text-center">
            © {new Date().getFullYear()} Muhammad Affan. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6">
            <a
              href="mailto:affan4321@gmail.com"
              className="text-gray-400 hover:text-brand-green transition-colors"
            >
              <svg className="w-6 h-6" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
