import { getPosts, getPopularPosts, getVisitCount } from "@/lib/data";
import EmptyState from "@/components/EmptyState";
import FeaturedCard from "@/components/FeaturedCard";
import PostCard from "@/components/PostCard";
import Sidebar from "@/components/Sidebar";

export const revalidate = 0;

export default async function HomePage() {
  const [posts, popularPosts, visitCount] = await Promise.all([
    getPosts(),
    getPopularPosts(),
    getVisitCount()
  ]);

  if (posts.length === 0) {
    return (
      <div className="max-w-[1180px] mx-auto px-5 md:px-7">
        <EmptyState />
      </div>
    );
  }

  const [featured, ...rest] = posts;
  const countFor = (id: string) => popularPosts.find((p) => p.id === id)?.comments?.[0]?.count ?? 0;

  return (
    <div className="max-w-[1180px] mx-auto px-5 md:px-7">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_320px] gap-11 pb-20 items-start">
        <div>
          <FeaturedCard post={featured} commentCount={countFor(featured.id)} />
          {rest.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {rest.map((post) => (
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
