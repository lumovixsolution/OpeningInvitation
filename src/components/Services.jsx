const services = [
  {
    icon: '🌐',
    title: 'Web Development',
    description: 'Modern, responsive websites built with cutting-edge technologies.',
  },
  {
    icon: '📱',
    title: 'Mobile Apps',
    description: 'Native and cross-platform mobile applications for iOS & Android.',
  },
  {
    icon: '🎨',
    title: 'Creative Portfolios',
    description: 'Stunning portfolio designs that showcase your unique talent.',
  },
  {
    icon: '🎓',
    title: 'Assignment Support',
    description: 'Expert guidance and solutions for academic projects.',
  },
  {
    icon: '🎊',
    title: 'Creative E-invitation',
    description: 'Beautiful digital invitations for every special occasion.',
  },
]

export default function Services() {
  return (
    <section className="section">
      <p className="section-subtitle">What We Offer</p>
      <h2 className="section-title">Our Services</h2>
      <p style={{ fontSize: '0.85rem', color: 'var(--color-text-medium)', marginBottom: '24px', maxWidth: '320px', margin: '0 auto 24px' }}>
        Innovative digital solutions crafted with passion and precision
      </p>

      <div className="service-grid">
        {services.map((service) => (
          <div key={service.title} className="service-card">
            <span className="service-icon" role="img" aria-label={service.title}>
              {service.icon}
            </span>
            <div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
