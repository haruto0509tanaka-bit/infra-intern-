"use client";
import { useState } from "react";
import { createClient } from "@/lib/supabase";
import { useRouter } from "next/navigation";

export default function PostJob() {
  const router = useRouter();
  const supabase = createClient();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    description: "",
    skills: "",
    work_type: "remote",
    duration: "",
    hourly_pay: "",
    location: "",
  });

  const handleSubmit = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { alert("ログインしてください"); setLoading(false); return; }

    const { error } = await supabase.from("jobs").insert({
      title: form.title,
      description: form.description,
      skills: form.skills.split(",").map((s) => s.trim()),
      work_type: form.work_type,
      duration: form.duration,
      hourly_pay: parseInt(form.hourly_pay),
      location: form.location,
      company_id: user.id,
    });

    if (error) { alert("エラーが発生しました"); console.error(error); }
    else { alert("求人を掲載しました！"); router.push("/"); }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
          <span className="font-semibold text-lg">InfraCo.</span>
        </div>
        <a href="/" className="text-sm text-gray-500 hover:text-gray-700">← 求人一覧に戻る</a>
      </nav>

      <div className="max-w-xl mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold mb-2">求人を掲載する</h1>
        <p className="text-gray-500 text-sm mb-8">インターン案件を掲載して学生からの応募を受け付けましょう</p>

        <div className="bg-white rounded-xl border p-6 grid gap-5">
          <div>
            <label className="text-sm text-gray-600 mb-1 block">職種名</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="例：クラウドインフラインターン"
              value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">勤務地</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="例：東京・リモート"
              value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">勤務形態</label>
            <select className="w-full border rounded-lg px-3 py-2 text-sm"
              value={form.work_type} onChange={(e) => setForm({ ...form, work_type: e.target.value })}>
              <option value="remote">リモート</option>
              <option value="onsite">出社</option>
              <option value="hybrid">ハイブリッド</option>
            </select>
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">期間</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="例：3〜6ヶ月"
              value={form.duration} onChange={(e) => setForm({ ...form, duration: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">時給（円）</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" type="number" placeholder="例：1500"
              value={form.hourly_pay} onChange={(e) => setForm({ ...form, hourly_pay: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">求めるスキル（カンマ区切り）</label>
            <input className="w-full border rounded-lg px-3 py-2 text-sm" placeholder="例：AWS, Linux, Terraform"
              value={form.skills} onChange={(e) => setForm({ ...form, skills: e.target.value })} />
          </div>
          <div>
            <label className="text-sm text-gray-600 mb-1 block">業務内容</label>
            <textarea className="w-full border rounded-lg px-3 py-2 text-sm min-h-24" placeholder="業務内容を詳しく記述してください..."
              value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          </div>
          <button onClick={handleSubmit} disabled={loading}
            className="w-full bg-emerald-500 text-white py-3 rounded-lg font-medium hover:bg-emerald-600 disabled:opacity-50">
            {loading ? "掲載中..." : "求人を掲載する"}
          </button>
        </div>
      </div>
    </main>
  );
}