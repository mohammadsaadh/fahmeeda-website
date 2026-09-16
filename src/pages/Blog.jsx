import SEO from '../components/SEO';
import Reveal from '../components/Reveal';
import CTASection from '../components/CTASection';
import { BLOG_TOPICS } from '../data/blogTopics';
import { webPageSchema, breadcrumbSchema } from '../data/schema';

export default function Blog() {
  const title = 'SEO, AEO & GEO Insights | Fahmeeda Ather';
  const description =
    'Practical insights on SEO, Answer Engine Optimization, and Generative Engine Optimization for B2B and SaaS businesses.';

  return (
    <>
      <SEO
        title={title}
        description={description}
        path="/blog"
        jsonLd={[
          webPageSchema({ path: '/blog', title, description }),
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Blog', path: '/blog' },
          ]),
        ]}
      />

      <section className="page-hero">
        <span className="eyebrow">Insights</span>
        <h1>The SEO + AEO + GEO Blog</h1>
        <p>Practical insights on search and AI visibility — published as they\u2019re written.</p>
      </section>

      <section className="section">
        <div className="container">
          <div className="blog-grid">
            {BLOG_TOPICS.map((post, i) => (
              <Reveal as="article" className="blog-card" delay={(i % 3) + 1} key={post.title}>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="tag">{post.tag}</span>
                    <span className="blog-date">Coming soon</span>
                  </div>
                  <h3>{post.title}</h3>
                  <p className="blog-excerpt">{post.excerpt}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection
        eyebrow="Have a Question?"
        title="Want This Topic Covered in More Depth?"
        text="If there's a specific SEO, AEO, or GEO question you'd like answered, ask directly on a strategy call."
        secondaryLabel={null}
      />
    </>
  );
}
