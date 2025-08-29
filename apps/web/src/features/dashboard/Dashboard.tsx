import { Button, Card, CardContent, CardHeader, CardTitle } from "@repo/ui";
import { trpc } from "../../lib/trpc/client";
import { useAuth } from "../../hooks/useAuth";
import { PostCard } from "../../components/PostCard";

export function Dashboard() {
  const { user, logout } = useAuth();

  const { data: posts, isLoading } = trpc.post.getAll.useQuery({ published: true });
  const { data: users } = trpc.user.getAll.useQuery();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-600">Welcome, {user?.name}</span>
              <Button variant="outline" onClick={logout}>
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader>
                <CardTitle>Total Posts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{posts?.length || 0}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Total Users</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{users?.length || 0}</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Published Posts</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-3xl font-bold">{posts?.filter((p: any) => p.published).length || 0}</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Recent Posts</h2>

            {isLoading ? (
              <div className="text-center py-8">
                <p>Loading posts...</p>
              </div>
            ) : posts && posts.length > 0 ? (
              <div className="grid gap-4">
                {posts.map((post: any) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            ) : (
              <Card>
                <CardContent className="text-center py-8">
                  <p className="text-gray-500">No posts found</p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
