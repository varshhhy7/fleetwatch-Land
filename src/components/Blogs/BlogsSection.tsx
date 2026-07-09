import { ArrowRight } from 'lucide-react';
import SectionHeader from '../shared/SectionHeader';
import ScrollReveal from '../shared/ScrollReveal';
import './BlogsSection.css';

export default function BlogsSection() {
  const blogs = [
    {
      title: 'Why real-time tracking matters in bulk cargo logistics',
      excerpt: 'Discover how live visibility changes the game for port-to-yard operations and reduces cargo leakage.',
      category: 'Industry Insights'
    },
    {
      title: 'How geofencing reduces route deviation',
      excerpt: 'Learn how automated corridor monitoring secures high-value shipments against unauthorized stops.',
      category: 'Product Guide'
    },
    {
      title: 'Moving from manual reports to live intelligence',
      excerpt: 'The transition from 12-hour shift reports to instant decision-making in logistics workflows.',
      category: 'Best Practices'
    }
  ];

  return (
    <section id="blogs" className="section blogs-section">
      <div className="container">
        <ScrollReveal>
          <SectionHeader
            label="Resources"
            title="Insights from the cargo operations floor."
            subtitle="Learn about modern logistics challenges and how real-time technology is solving them."
          />
        </ScrollReveal>

        <div className="blogs-grid">
          {blogs.map((blog, index) => (
            <ScrollReveal 
              key={index} 
              variant="up" 
              delay={0.1 * index}
            >
              <div className="blog-card card">
                <div className="blog-image-placeholder">
                  <div className="coming-soon-badge">Coming Soon</div>
                </div>
                <div className="blog-content">
                  <span className="blog-category">{blog.category}</span>
                  <h3 className="blog-title">{blog.title}</h3>
                  <p className="blog-excerpt">{blog.excerpt}</p>
                  <div className="blog-link">
                    Read article <ArrowRight size={16} />
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
