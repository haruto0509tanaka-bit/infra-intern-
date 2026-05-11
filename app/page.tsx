"use client";
import { useEffect, useState } from "react";
import { createClient } from "@/lib/supabase";

type Job = {
  id: string;
  title: string;
  description: string;
  skills: string[];
  work_type: string;
  duration: string;
  hourly_pay: number;
  location: string;
};

export default function Home() {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [user, setUser] = useState<any>(null);
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    supabase.from("jobs").select("*").then(({ data }) => setJobs(data || []));
  }, []);

  const handleLogin = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: window.location.origin },
    });
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="font-semibold text-lg">InfraCo.</span>
        </div>
        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">{user.email}</span>
              <button onClick={handleLogout} className="text-sm px-4 py-2 border rounded-lg hover:bg-gray-50">ログアウト</button>
            </div>
          ) : (
            <button onClick={handleLogin} className="text-sm px-4 py-2 bg-emerald-500 text-white rounded-lg hover:bg-emerald-600">Googleでログイン</button>
          )}
        </div>
      </nav>
      <div className="text-center py-16 px-4">
        <h1 className="text-4xl font-bold mb-4">インフラ系インターンを<br />探す・募集する</h1>
        <p className="text-gray-500 mb-8">サーバー・ネットワーク・クラウドに関わるインターン案件を一覧できます</p>
      </div>
      <div className="max-w-4xl mx-auto px-4 pb-16">
        <h2 className="text-xl font-semibold mb-6">求人一覧 ({jobs.length}件)</h2>
        {jobs.length === 0 ? (
          <div className="text-center py-16 text-gray-400 bg-white rounded-xl border">
            <p>まだ求人がありません</p>
          </div>
        ) : (
          <div className="grid gap-4">
            {jobs.map((job) => (
              <div key={job.id} className="bg-white rounded-xl border p-6 hover:border-emerald-300 transition-colors">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h3 className="font-semibold text-lg">{job.title}</h3>
                    <p className="text-gray-500 text-sm">{job.location}</p>
                  </div>
                  <span className="text-emerald-600 font-medium">¥{job.hourly_pay?.toLocaleString()}/h</span>
                </div>
                <p className="text-gray-600 text-sm mb-4">{job.description}</p>
                <div className="flex flex-wrap gap-2">
                  {job.skills?.map((skill) => (
                    <span key={skill} className="text-xs px-3 py-1 bg-gray-100 rounded-full text-gray-600">{skill}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}