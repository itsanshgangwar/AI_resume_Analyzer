import type { Route } from "./+types/home";
import Navbar from "~/components/Navbar";
import Footer from "~/components/footer"
import ResumeCard from "~/components/ResumeCard";
import {usePuterStore} from "~/lib/puter";
import {Link, useNavigate} from "react-router";
import {useEffect, useState} from "react";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Resumind" },
    { name: "description", content: "Smart feedback for your dream job!" },
  ];
}

export default function Home() {
  const { auth, kv } = usePuterStore();
  const navigate = useNavigate();
  const [resumes, setResumes] = useState<Resume[]>([]);
  const [loadingResumes, setLoadingResumes] = useState(false);

  useEffect(() => {
    if(!auth.isAuthenticated) navigate('/auth?next=/');
  }, [auth.isAuthenticated])

  useEffect(() => {
    const loadResumes = async () => {
      setLoadingResumes(true);

      const resumes = (await kv.list('resume:*', true)) as KVItem[];

      const parsedResumes = resumes?.map((resume) => (
          JSON.parse(resume.value) as Resume
      ))

      setResumes(parsedResumes || []);
      setLoadingResumes(false);
    }

    loadResumes()
  }, []);

  return <main className="bg-[url('/images/bg-main.svg')] bg-cover">
    <Navbar />

    <section className="flex flex-col justify-center items-center mt-2 mb-6">
      <div className="page-heading py-0">
        <h1 className=" mt-[0px]">Track Your Applications & Resume Ratings</h1>
        {!loadingResumes && resumes?.length === 0 ? (
            <div className="flex flex-col justify-between items-center gap-4">
              <h2>No resumes found. Upload your first resume to get feedback.</h2>
            <Link to="/upload" className="primary-button  w-fit text-xl font-semibold">
              Upload Resume
            </Link>
            </div>
        ): (
          <h2>Review your submissions and check AI-powered feedback.</h2>
        )}
      </div>
   
          {/* Stats Section */}
          <div className="border-t border-white/10 pt-8 mb-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent mb-2">50K+</div>
                <div className="text-gray-400 text-sm">Resumes Analyzed</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent mb-2">95%</div>
                <div className="text-gray-400 text-sm">User Satisfaction</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">40%</div>
                <div className="text-gray-400 text-sm">Interview Rate Boost</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">24/7</div>
                <div className="text-gray-400 text-sm">Available Access</div>
              </div>
            </div>

          </div>
      {loadingResumes && (
          <div className="flex flex-col items-center justify-center">
            <img src="/images/resume-scan-2.gif" className="w-[200px]" />
          </div>
      )}

      {!loadingResumes && resumes.length > 0 && (
        <div className="resumes-section">
          {resumes.map((resume) => (
              <ResumeCard key={resume.id} resume={resume} />
          ))}
        </div>
      )}

      {!loadingResumes && resumes?.length === 0 && (
          <div className="mt-4">
            <img src="/images/cards.png" className="w-[1050px]" />
            
          </div>
      )}
      
    </section>
    <Footer/>
  </main>
}
