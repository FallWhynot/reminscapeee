import { notFound } from "next/navigation";
import { getPosts, getPopularPosts, getVisitCount } from "@/lib/data";
import { CATEGORIES, type Category } from "@/lib/types";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";

export const revalidate = 0;

export default async function CategoryPage({ params }: { params: { category: string } }) {
  const category = decodeURIComponent(params.category) as Category;
  if (!CATEGORIES.includes(category)) notFound();

  const [posts, popularPosts, visitCount] = await Promise.all([
    getPosts(category),
    getPopularPosts(),
    getVisitCount()
  ]);
  const countFor = (id: string) => popularPosts.find((p) => p.id === id)?.comments?.[0]?.count ?? 0;

  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-7">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-11 pb-20 items-start">
        <div>
          <div className="pt-11 pb-7">
            <h1 className="font-serif font-semibold text-[2.15rem] tracking-tight mb-1.5">{category}</h1>
            <p className="text-text-secondary text-[.98rem] m-0">
              {posts.length > 0 ? `${posts.length} artikel diterbitkan` : "Belum ada artikel pada kategori ini."}
            </p>
          </div>
          {posts.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} commentCount={countFor(post.id)} />
              ))}
            </div>
          )}
        </div>
        <Sidebar visitCount={visitCount} popularPosts={popularPosts} />
      </div>
    </div>
  );
}
