import LoginForm from "@/components/LoginForm";

export const metadata = { title: "Masuk Admin — reminscape" };

export default function AdminLoginPage() {
  return (
    <div className="max-w-[400px] mx-auto px-5 pt-20 pb-24">
      <div className="text-center mb-8">
        <div className="w-11 h-11 rounded-full bg-accent/10 text-accent flex items-center justify-center text-lg mx-auto mb-4">
          ✦
        </div>
        <h1 className="font-serif font-semibold text-2xl mb-1.5">Masuk sebagai Admin</h1>
        <p className="text-text-secondary text-[.9rem]">Khusus untuk penulis reminscape.</p>
      </div>
      <div className="border border-border rounded-lg bg-card p-6">
        <LoginForm />
      </div>
    </div>
  );
}
