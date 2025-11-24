import React, { useEffect, useState } from 'react';
import { Calendar, Clock, ArrowLeft } from 'lucide-react';
import { getBlogById } from '../api';
import { Button } from '../components/common/Button';

interface BlogDetailProps {
  id?: string | null;
  onNavigate?: (page: string, id?: string) => void;
}

export function BlogDetailPage({ id, onNavigate }: BlogDetailProps) {
  const [post, setPost] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    getBlogById(id)
      .then((p) => setPost(p))
      .catch((e) => setError(String(e)))
      .finally(() => setLoading(false));
  }, [id]);

  return (
    <div className="bg-[#F5F6F7] min-h-screen">
      <div className="container-custom py-8">
        <div className="mb-6">
          <Button variant="ghost" onClick={() => onNavigate?.('blog')}>
            <ArrowLeft className="w-4 h-4" /> Trở về
          </Button>
        </div>

        {loading && <div>Đang tải...</div>}
        {error && <div className="text-red-500">{error}</div>}

        {post && (
          <article className="bg-white rounded-xl p-8 shadow-sm">
            <div className="mb-4">
              <span className="text-sm text-[#0A9E4B] font-medium">{post.category}</span>
              <h1 className="mt-2 mb-4">{post.title}</h1>
              <div className="flex items-center gap-4 text-sm text-[#9a9a9a]">
                <span>{post.author}</span>
                <span className="flex items-center gap-1"><Calendar className="w-4 h-4" /> {post.date}</span>
                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {post.readTime}</span>
              </div>
            </div>

            {post.image && (
              <div className="mb-6">
                <img src={post.image} alt={post.title} className="w-full rounded-lg object-cover" />
              </div>
            )}

            <div className="prose max-w-none" dangerouslySetInnerHTML={{ __html: post.content || '' }} />
          </article>
        )}
      </div>
    </div>
  );
}

export default BlogDetailPage;
