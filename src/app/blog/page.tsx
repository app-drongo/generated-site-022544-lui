import PageHeaderBlog from '../../components/PageHeaderBlog';
import Blog from '../../components/Blog';
import Sidebar from '../../components/Sidebar';

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <section id="page-header" className="scroll-mt-16">
        <PageHeaderBlog />
      </section>
      <section id="blog" className="scroll-mt-16">
        <Blog />
      </section>
      <section id="sidebar" className="scroll-mt-16">
        <Sidebar />
      </section>
    </main>
  );
}