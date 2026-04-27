import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function PoetryBlog() {
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const addPost = () => {
    if (!title.trim() || !content.trim()) return;

    const newPost = {
      id: Date.now(),
      title,
      content,
      date: new Date().toLocaleString(),
    };

    setPosts([newPost, ...posts]);
    setTitle("");
    setContent("");
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-center">
          কবিতার জগৎ (Poetry Blog)
        </h1>

        {/* Create Post */}
        <Card className="mb-6">
          <CardContent className="p-4 space-y-3">
            <Input
              placeholder="শিরোনাম লিখুন..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <Textarea
              placeholder="আপনার কবিতা/লেখা লিখুন..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={5}
            />
            <Button onClick={addPost} className="w-full">
              পোস্ট করুন
            </Button>
          </CardContent>
        </Card>

        {/* Posts */}
        <div className="space-y-4">
          {posts.length === 0 ? (
            <p className="text-center text-gray-500">
              এখনো কোনো লেখা নেই...
            </p>
          ) : (
            posts.map((post) => (
              <Card key={post.id}>
                <CardContent className="p-4">
                  <h2 className="text-xl font-semibold mb-1">
                    {post.title}
                  </h2>
                  <p className="text-sm text-gray-500 mb-2">
                    {post.date}
                  </p>
                  <p className="whitespace-pre-wrap">
                    {post.content}
                  </p>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
