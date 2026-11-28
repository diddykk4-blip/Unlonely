import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShieldCheck, Heart, Clock, CheckCircle, ArrowRight, MapPin } from 'lucide-react';
import SEO from '../components/SEO';
import { getServiceSchema, getBreadcrumbSchema } from '../utils/structuredData';

const AreaPage = () => {
  const { town } = useParams();
  
  // Format town slug to Title Case (e.g. chelmsford -> Chelmsford)
  const townName = town 
    ? town.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
    : 'Your Area';

  const title = `Companionship for Older Adults in ${townName} | Unlonely`;
  const description = `Friendly, vetted non-medical companionship for older adults, post-surgery recovery, and adults living with disabilities in ${townName}. Book your companion.`;
  const pageUrl = `https://unlonely.uk/areas/${town || 'draft'}`;

  const serviceSchema = getServiceSchema({
    name: `Companionship for Older Adults in ${townName}`,
    description: `Friendly non-medical companion visits, accompanied outings, and chats in ${townName}.`,
    url: pageUrl
  });

  const breadcrumbs = getBreadcrumbSchema([
    { name: 'Home', url: 'https://unlonely.uk' },
    { name: 'Areas', url: 'https://unlonely.uk/services' },
    { name: townName, url: pageUrl }
  ]);

  return (
    <div className="area-page animate-fade-in">
      {/* Draft template is strictly noindexed until launch areas are finalized by user */}
      <SEO 
        title={title}
        description={description}
        pathname={`areas/${town || 'draft'}`}
        noindex={true}
        schema={[serviceSchema, breadcrumbs]}
      />

      {/* Mini Hero Header */}
      <section className="mini-hero">
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', background: 'rgba(255, 107, 74, 0.15)', color: '#FF6B4A', padding: '4px 12px', borderRadius: '9999px', fontSize: '13px', fontWeight: 600, marginBottom: '12px' }}>
            <MapPin size={14} />
            <span>LOCAL COMPANIONSHIP IN {townName.toUpperCase()}</span>
          </div>
          <h1 className="mini-hero-title">
            Companionship for Older Adults in {townName}
          </h1>
          <p className="mini-hero-subtitle">
            Personally matched with a vetted companion near you in {townName} for friendly chats, home visits, and accompanied outings.
          </p>
        </div>
      </section>

      {/* Content Container */}
      <div className="container" style={{ padding: '3.5rem 1rem 5rem' }}>
        <div style={{ maxWidth: '840px', margin: '0 auto' }}>
          
          <div style={{ 
            backgroundColor: '#ffffff', 
            padding: '2.5rem', 
            borderRadius: 'var(--radius-lg)', 
            boxShadow: 'var(--shadow-sm)',
            border: '1px solid var(--border-color)',
            marginBottom: '2.5rem'
          }}>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--brand-slate)', marginBottom: '1rem' }}>
              Trusted, Compassionate Companionship in {townName}
            </h2>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem', marginBottom: '1.5rem' }}>
              Finding the right companionship shouldn't feel complicated or clinical. At Unlonely, we connect older adults and those recovering from surgery in {townName} with kind, vetted local companions who share similar interests and a passion for genuine human connection.
            </p>
            <p style={{ color: 'var(--text-secondary)', lineHeight: 1.7, fontSize: '1.05rem' }}>
              Whether you'd enjoy a quiet cup of tea and a crossword at home, a gentle walk around the local park in {townName}, or accompaniment to the shops, our companions are here to help you feel supported and connected.
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
            <div style={{ padding: '1.5rem', background: '#FFF6F3', borderRadius: '12px', border: '1px solid rgba(255, 107, 74, 0.2)' }}>
              <ShieldCheck size={28} color="#FF6B4A" style={{ marginBottom: '10px' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Enhanced DBS Checked</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>Every companion in {townName} is thoroughly vetted, reference checked, and identity verified.</p>
            </div>
            <div style={{ padding: '1.5rem', background: '#FAF9F5', borderRadius: '12px', border: '1px solid #EAEAEA' }}>
              <Clock size={28} color="#0A0F2C" style={{ marginBottom: '10px' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Flexible &amp; Contract-Free</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>No locking contracts or monthly minimums. Enjoy companionship on your own schedule.</p>
            </div>
            <div style={{ padding: '1.5rem', background: '#FAF9F5', borderRadius: '12px', border: '1px solid #EAEAEA' }}>
              <Heart size={28} color="#FF6B4A" style={{ marginBottom: '10px' }} />
              <h3 style={{ fontSize: '1.2rem', marginBottom: '8px' }}>Non-Clinical &amp; Personal</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem', lineHeight: 1.6 }}>No uniforms, no medical tasks. Genuine friendship, conversation, and shared activities.</p>
            </div>
          </div>

          {/* CTA Box */}
          <div className="text-center" style={{ 
            background: 'linear-gradient(135deg, var(--brand-slate) 0%, #1a2838 100%)', 
            color: '#fff', 
            padding: '2.5rem', 
            borderRadius: 'var(--radius-lg)' 
          }}>
            <h2 style={{ fontSize: '1.7rem', color: '#fff', marginBottom: '0.75rem' }}>
              Ready to meet your companion in {townName}?
            </h2>
            <p style={{ color: '#e2e8f0', marginBottom: '1.5rem', maxWidth: '520px', margin: '0 auto 1.5rem' }}>
              Tell us a little about your interests and preferences, and we will pair you with a compatible local companion.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/find-a-companion" className="btn btn-primary btn-large">
                Find My Companion
              </Link>
              <Link to="/contact" className="btn btn-outline light-outline btn-large">
                Speak to Our Team
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default AreaPage;
