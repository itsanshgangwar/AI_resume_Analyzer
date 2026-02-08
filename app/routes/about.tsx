import { useState } from 'react';
import {
    Brain,
    Target,
    Shield,
    Zap,
    ArrowRight,
    Users,
    Award,
    ChevronDown,
    ChevronUp,
    FileText,
    BarChart3,
    Lock,
    Sparkles,
    CheckCircle,
    Rocket,
    Heart,
    Globe
} from 'lucide-react';
import Navbar from "~/components/Navbar";

export default function AboutUsPage() {
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);


    const features = [
        {
            icon: Brain,
            title: "AI-Powered Analysis",
            description: "Advanced machine learning algorithms analyze your resume against industry standards and ATS requirements."
        },
        {
            icon: Target,
            title: "Job Matching",
            description: "Smart matching system compares your resume with specific job descriptions for targeted feedback."
        },
        {
            icon: Shield,
            title: "Privacy First",
            description: "Your data stays secure with browser-based storage using Puter.js. No server uploads, complete privacy."
        },
        {
            icon: Zap,
            title: "Instant Results",
            description: "Get your ATS score and actionable improvement suggestions in seconds, not hours."
        }
    ];

    const stats = [
        { number: "50K+", label: "Resumes Analyzed" },
        { number: "95%", label: "User Satisfaction" },
        { number: "40%", label: "Interview Rate Boost" },
        { number: "24/7", label: "Available Access" }
    ];

    type FAQ = {
        question: string;
        answer: string;
    };

    const faqs: FAQ[] = [
        {
            question: "How does the AI analysis work?",
            answer:
                "Our AI analyzes your resume using natural language processing to evaluate formatting, keywords, skills alignment, and ATS compatibility. It compares your content against thousands of successful resumes and current job market trends.",
        },
        {
            question: "Is my resume data secure?",
            answer:
                "Absolutely! We use Puter.js for browser-based storage, meaning your resume never leaves your device. Everything is processed locally, ensuring complete privacy and security of your personal information.",
        },
        {
            question: "What file formats do you support?",
            answer:
                "We support all major resume formats including PDF, DOC, DOCX, and TXT files. Our system can extract and analyze text from these formats accurately.",
        },
        {
            question: "How accurate are the ATS scores?",
            answer:
                "Our ATS scoring algorithm is based on real ATS system requirements and has been validated against actual hiring outcomes. While no system is 100% perfect, our scores correlate strongly with interview callback rates.",
        },
    ];

    const toggleFaq = (index: number) => {
        setExpandedFaq(expandedFaq === index ? null : index);
    };

    return (
        
            

            <div className=" bg-[url('/images/bg-main.svg')] bg-cover">
               
             
                {/* Hero div */}
                <div className="relative py-20 px-4 overflow-hidden">
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-600/5 to-purple-600/5"></div>
                    <div className="relative max-w-6xl mx-auto text-center">
                        <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-200 to-purple-200 rounded-full px-6 py-3 mb-8">
                            <Sparkles className="w-5 h-5 text-blue-600" />
                            <span className="text-blue-800 font-semibold">AI-Powered Resume Intelligence</span>
                        </div>

                        <h1 className="text-5xl md:text-7xl font-bold mb-6">
                            <span className="text-gradien bg-clip-text text-transparent">
                                About RESUMMIND
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-4xl mx-auto leading-relaxed">
                            Transforming job applications with AI-driven resume analysis that helps you land your dream job faster.
                        </p>

                        <div className="flex flex-wrap justify-center gap-4 mb-12">
                            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-white/20">
                                <div className="flex items-center space-x-2">
                                    <CheckCircle className="w-5 h-5 text-green-500" />
                                    <span className="font-semibold text-gray-700">No Login Required</span>
                                </div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-white/20">
                                <div className="flex items-center space-x-2">
                                    <Lock className="w-5 h-5 text-blue-500" />
                                    <span className="font-semibold text-gray-700">100% Private</span>
                                </div>
                            </div>
                            <div className="bg-white/80 backdrop-blur-sm rounded-full px-6 py-3 shadow-lg border border-white/20">
                                <div className="flex items-center space-x-2">
                                    <Zap className="w-5 h-5 text-yellow-500" />
                                    <span className="font-semibold text-gray-700">Instant Results</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mission div */}
                <div className="py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-2xl border border-white/20">
                            <div className="grid md:grid-cols-2 gap-12 items-center">
                                <div>
                                    <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full px-4 py-2 mb-6">
                                        <Heart className="w-4 h-4 text-purple-600" />
                                        <span className="text-purple-800 font-semibold text-sm">Our Mission</span>
                                    </div>
                                    <h2 className="text-4xl font-bold mb-6 bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                                        Empowering Every Job Seeker
                                    </h2>
                                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                                        We believe that everyone deserves a fair shot at their dream job. That's why we built RESUMIND - to democratize access to professional resume optimization using cutting-edge AI technology.
                                    </p>
                                    <p className="text-lg text-gray-600 leading-relaxed">
                                        Our goal is simple: make resume improvement <strong>quick, accurate, and accessible</strong> for job seekers everywhere, without compromising privacy or requiring expensive consultations.
                                    </p>
                                </div>
                                <div className="relative">
                                    <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-1">
                                        <div className="bg-white rounded-2xl p-8 h-full">
                                            <div className="grid grid-cols-2 gap-4">
                                                {stats.map((stat, index) => (
                                                    <div key={index} className="text-center">
                                                        <div className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent mb-2">
                                                            {stat.number}
                                                        </div>
                                                        <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features div */}
                <div className="py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-16">
                            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full px-4 py-2 mb-6">
                                <Rocket className="w-4 h-4 text-blue-600" />
                                <span className="text-blue-800 font-semibold text-sm">Key Features</span>
                            </div>
                            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Built for Modern Job Seekers
                            </h2>
                            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                Every feature designed with your success and privacy in mind
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {features.map((feature, index) => (
                                <div
                                    key={index}
                                    className="group bg-white/60 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/20 hover:shadow-2xl hover:bg-white/80 transition-all duration-300 hover:-translate-y-2"
                                >
                                    <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                                        <feature.icon className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3 text-gray-800">{feature.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Technology div */}
                <div className="py-10 px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-300 rounded-3xl p-8 md:p-12 text-white">
                            <div className="text-center mb-12">
                                <h2 className="text-4xl md:text-5xl font-bold mb-4">Built with Modern Tech</h2>
                                <p className="text-xl text-blue-100 max-w-3xl mx-auto">
                                    Leveraging cutting-edge technologies for the best user experience
                                </p>
                            </div>

                            <div className="grid md:grid-cols-3 gap-8">
                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                                        <Globe className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">Frontend Stack</h3>
                                    <div className="space-y-2 text-blue-100">
                                        <p>• React & React Router</p>
                                        <p>• Tailwind CSS</p>
                                        <p>• shadcn/ui Components</p>
                                    </div>
                                </div>

                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                                        <Brain className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">AI & Analysis</h3>
                                    <div className="space-y-2 text-blue-100">
                                        <p>• Natural Language Processing</p>
                                        <p>• Machine Learning Models</p>
                                        <p>• ATS Optimization Engine</p>
                                    </div>
                                </div>

                                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                                    <div className="w-12 h-12 bg-white/20 rounded-xl flex items-center justify-center mb-4">
                                        <Lock className="w-6 h-6 text-white" />
                                    </div>
                                    <h3 className="text-xl font-bold mb-3">Privacy & Storage</h3>
                                    <div className="space-y-2 text-blue-100">
                                        <p>• Puter.js Browser Storage</p>
                                        <p>• Local Processing</p>
                                        <p>• Zero Server Uploads</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* FAQ div */}
                <div className="py-16 px-4">
                    <div className="max-w-6xl mx-auto">
                        <div className="text-center mb-12">
                            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                Frequently Asked Questions
                            </h2>
                            <p className="text-xl text-gray-600">Everything you need to know about RESUMIND</p>
                        </div>

                        <div className="space-y-4">
                            {faqs.map((faq, index) => (
                                <div key={index} className="bg-white/80 backdrop-blur-sm rounded-2xl border border-white/20 shadow-lg">
                                    <button
                                        onClick={() => toggleFaq(index)}
                                        className="w-full p-6 text-left flex items-center justify-between hover:bg-white/50 transition-colors duration-200 rounded-2xl"
                                    >
                                        <h3 className="text-lg font-semibold text-gray-800 pr-4">{faq.question}</h3>
                                        {expandedFaq === index ? (
                                            <ChevronUp className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                        ) : (
                                            <ChevronDown className="w-5 h-5 text-gray-500 flex-shrink-0" />
                                        )}
                                    </button>
                                    {expandedFaq === index && (
                                        <div className="px-6 pb-6">
                                            <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA div */}
                <div className="py-10 px-4">
                    <div className="max-w-4xl mx-auto text-center">
                        <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl p-12 text-white">
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-black">Ready to Optimize Your Resume?</h2>
                            <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
                                Join thousands of job seekers who've improved their interview success rate with RESUMIND.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                <a
                                    href="/upload"
                                    className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 via-orange-300 to-pink-300 text-black px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105 transform"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="relative flex items-center space-x-3">
                                        <Zap className="w-5 h-5 group-hover:animate-pulse" />
                                        <span>Analyze My Resume Now</span>
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                                    </div>
                                    <div className="absolute inset-0 rounded-full bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                                </a>
                                <a
                                    href="/upload"
                                    className="group relative overflow-hidden bg-gradient-to-r from-yellow-400 via-orange-300 to-pink-300 text-black px-10 py-5 rounded-full font-bold text-lg shadow-2xl hover:shadow-yellow-500/25 transition-all duration-300 hover:scale-105 transform"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-600 to-pink-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                    <div className="relative flex items-center space-x-3">
                                        <Shield className="w-5 h-5 group-hover:animate-pulse" />
                                        <span>Home</span>
                                        {/* <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" /> */}
                                    </div>
                                    <div className="absolute inset-0 rounded-full bg-white/20 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

    );
}