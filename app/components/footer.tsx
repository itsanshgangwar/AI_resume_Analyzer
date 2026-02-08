import { 
  FileText, 
  Mail, 
  Shield, 
  Heart, 
  Twitter, 
  Linkedin, 
  Github,
  Sparkles,
  Zap,
  Upload,
  BarChart3,
  Info,
  Settings,
  Users,
  Award,
  Clock,
  Lock,
  ArrowUp
} from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const quickLinks = [
    { name: 'Upload Resume', href: '/upload', icon: Upload },
    { name: 'Analyze Resume', href: '/', icon: BarChart3 },
    { name: 'Templates', href: '/', icon: FileText },
    { name: 'Dashboard', href: '/', icon: Settings }
  ];

  const company = [
    { name: 'About Us', href: '/about', icon: Info },
    { name: 'How It Works', href: '/', icon: Zap },
    { name: 'Success Stories', href: '/', icon: Award },
    { name: 'Contact', href: '/', icon: Mail }
  ];

  const legal = [
    { name: 'Privacy Policy', href: '/', icon: Shield },
    { name: 'Terms of Service', href: '/', icon: FileText },
    { name: 'Cookie Policy', href: '/', icon: Lock },
    { name: 'Data Security', href: '/', icon: Shield }
  ];

  const features = [
    { text: 'AI-Powered Analysis', icon: Sparkles },
    { text: 'ATS Optimization', icon: BarChart3 },
    { text: 'Instant Results', icon: Clock },
    { text: '100% Private & Secure', icon: Lock }
  ];

  return (
    <footer className="relative bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 text-white overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 25px 25px, rgba(255,255,255,0.2) 2px, transparent 0)`,
          backgroundSize: '50px 50px'
        }}></div>
      </div>
      
      {/* Glowing orbs */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>

      <div className="relative">
        {/* Main Footer Content */}
        <div className="max-w-7xl mx-auto px-4 py-8">
          {/* Top Section */}
          <div className="grid lg:grid-cols-5 sm:grid-cols-2 gap-12 mb-12">
            {/* Brand Column */}
            <div className="lg:col-span-2">
              <div className="mb-6">
                <div className="flex items-center space-x-3 mb-4">
                  <div className="relative">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-400 via-purple-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                      <FileText className="w-6 h-6 text-white" />
                    </div>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full">
                      <Sparkles className="w-3 h-3 text-white absolute top-0.5 left-0.5" />
                    </div>
                  </div>
                  <span className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                    RESUMMIND
                  </span>
                </div>
                <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-md">
                  Empowering job seekers with AI-powered resume analysis and optimization. 
                  Transform your resume, transform your career.
                </p>
              </div>

              {/* Key Features */}
              <div className="grid grid-cols-2 gap-3 mb-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-2 text-gray-300 hover:text-white transition-colors duration-200">
                    <feature.icon className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-medium">{feature.text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Quick Links</h3>
              <ul className="space-y-4">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="group flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-200 hover:translate-x-2"
                    >
                      <link.icon className="w-4 h-4 text-blue-400 group-hover:scale-110 transition-transform duration-200" />
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Company</h3>
              <ul className="space-y-4">
                {company.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="group flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-200 hover:translate-x-2"
                    >
                      <link.icon className="w-4 h-4 text-purple-400 group-hover:scale-110 transition-transform duration-200" />
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal */}
            <div>
              <h3 className="text-xl font-bold mb-6 text-white">Legal</h3>
              <ul className="space-y-4 mb-8">
                {legal.map((link, index) => (
                  <li key={index}>
                    <a
                      href={link.href}
                      className="group flex items-center space-x-3 text-gray-300 hover:text-white transition-all duration-200 hover:translate-x-2"
                    >
                      <link.icon className="w-4 h-4 text-green-400 group-hover:scale-110 transition-transform duration-200" />
                      <span>{link.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-white/10 pt-2">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="flex items-center space-x-2 text-gray-400">
                <span>© 2025 RESUMMIND by JATIN. Made with</span>
                <Heart className="w-4 h-4 text-red-400 animate-pulse" />
                <span>for job seekers worldwide.</span>
              </div>

              <div className="flex items-center space-x-6">
                <div className="flex items-center space-x-2 text-gray-400">
                  <Users className="w-4 h-4" />
                  <span className="text-sm">Trusted by professionals globally</span>
                </div>
                
                <button
                  onClick={scrollToTop}
                  className="group w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-110"
                  aria-label="Scroll to top"
                >
                  <ArrowUp className="w-5 h-5 text-gray-300 group-hover:text-white group-hover:-translate-y-1 transition-all duration-200" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}