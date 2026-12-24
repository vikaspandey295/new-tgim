const headerHost = document.querySelector('[data-site-header]');
const footerHost = document.querySelector('[data-site-footer]');

const slugify = (value) => value.toLowerCase()
  .replace(/&/g, 'and')
  .replace(/[^a-z0-9]+/g, '-')
  .replace(/^-|-$/g, '');

const serviceColumns = [
  {
    title: 'Digital Marketing',
    icon: 'bi-megaphone',
    href: 'services.html#marketing',
    links: [
      'Search Engine Optimization (SEO)', 'Local SEO', 'Technical SEO', 'On-Page SEO', 'Off-Page SEO',
      'E-commerce SEO', 'Enterprise SEO', 'International SEO', 'Google Ads / PPC Advertising',
      'Social Media Marketing', 'Social Media Management', 'Social Media Advertising', 'Email Marketing',
      'Performance Marketing', 'Conversion Rate Optimization (CRO)', 'Online Reputation Management (ORM)',
      'Marketing Automation', 'Digital Marketing Strategy', 'Analytics & Reporting'
    ]
  },
  {
    title: 'AI Marketing',
    icon: 'bi-stars',
    href: 'services.html#ai',
    links: [
      'AI SEO', 'Answer Engine Optimization (AEO)', 'Generative Engine Optimization (GEO)',
      'AI-Powered Content Optimization', 'AI Search Optimization', 'AI Keyword Research',
      'AI Content Generation', 'AI Marketing Automation', 'AI-Powered Competitor Analysis',
      'AI-Powered SEO Audits', 'AI Chatbot Development', 'AI Marketing Analytics',
      'LLM Visibility Optimization'
    ]
  },
  {
    title: 'Web Services',
    icon: 'bi-window-stack',
    href: 'services.html#technology',
    links: [
      'Website Design', 'Website Development', 'Custom Web Application Development',
      'WordPress Web Design', 'WordPress Development', 'WordPress Customization',
      'PHP Full Stack Development', 'Laravel Development', 'MERN Stack Development',
      'Python Full Stack Development', 'React.js Development', 'E-commerce Website Development',
      'Responsive Website Development', 'Website Maintenance & Support', 'UI/UX Design'
    ]
  },
  {
    title: 'Content Writing',
    icon: 'bi-pencil-square',
    href: 'services.html#marketing',
    links: [
      'Website Content Writing', 'SEO Content Writing', 'Blog Writing', 'Article Writing',
      'Content Marketing', 'Content Strategy', 'Social Media Content Writing', 'Ad Copywriting',
      'Google Ads Copywriting', 'Landing Page Copywriting', 'Email Copywriting',
      'Product Description Writing', 'Technical Content Writing', 'Brand Storytelling'
    ]
  }
];

const industries = [
  ['Healthcare & Medical', 'healthcare-and-medical'],
  ['Real Estate', 'real-estate'],
  ['Education & E-learning', 'education-and-e-learning'],
  ['E-commerce & Retail', 'e-commerce-and-retail'],
  ['IT & Software Companies', 'it-and-software-companies'],
  ['SaaS Companies', 'saas-companies'],
  ['Finance & Banking', 'finance-and-banking'],
  ['Manufacturing', 'manufacturing'],
  ['Hospitality & Hotels', 'hospitality-and-hotels'],
  ['Travel & Tourism', 'travel-and-tourism'],
  ['Legal Services', 'legal-services'],
  ['Automotive', 'automotive'],
  ['Restaurants & Food Businesses', 'restaurants-and-food-businesses'],
  ['Professional Services', 'professional-services']
];

const industryColumns = [
  {
    title: 'SEO Services by Industry',
    icon: 'bi-graph-up-arrow',
    viewAll: 'View All Industry SEO Solutions',
    href: 'industries.html#seo-solutions',
    links: industries.map(([label, slug]) => ({
      label: `SEO for ${label}`,
      href: `industries.html#seo-${slug}`
    }))
  },
  {
    title: 'Website Solutions by Industry',
    icon: 'bi-window',
    viewAll: 'View All Industry Website Solutions',
    href: 'industries.html#website-solutions',
    links: industries.map(([label, slug]) => ({
      label: `Website Design for ${label}`,
      href: `industries.html#website-${slug}`
    }))
  }
];

const createMegaColumn = ({ title, icon, links, href, viewAll }) => `
  <details class="mega-column">
    <summary class="mega-heading">
      <span class="mega-heading-icon"><i class="bi ${icon}" aria-hidden="true"></i></span>
      <span>${title}</span>
      <i class="bi bi-chevron-down mega-heading-chevron" aria-hidden="true"></i>
    </summary>
    <div class="mega-links">
      ${links.map((item) => {
        const label = typeof item === 'string' ? item : item.label;
        const linkHref = typeof item === 'string' ? href : item.href;
        return `<a class="mega-link" href="${linkHref}"><span>${label}</span></a>`;
      }).join('')}
    </div>
    <a class="mega-view-all" href="${href}">${viewAll || 'View All Services'} <span aria-hidden="true">→</span></a>
  </details>`;

const createMegaMenu = (name, columns, columnClass) => `
  <div class="mega-panel" id="${name}MegaPanel" data-menu="${name}" role="region" aria-label="${name} navigation" aria-labelledby="${name}MegaTrigger" aria-hidden="true">
    <div class="mega-panel-inner mega-grid ${columnClass}">
      ${columns.map(createMegaColumn).join('')}
    </div>
  </div>`;

if (headerHost) {
  headerHost.classList.add('site-header-host');
  headerHost.innerHTML = `
    <nav class="site-nav navbar navbar-expand-xl" aria-label="Main navigation">
      <div class="container">
        <a class="navbar-brand" href="index.html" aria-label="The Golden Ink Media home">
          <img class="header-logo" src="assets/images/golden-ink-logo.svg" alt="The Golden Ink Media">
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#siteNavigation" aria-controls="siteNavigation" aria-expanded="false" aria-label="Toggle navigation">
          <span class="navbar-toggler-icon"></span>
        </button>
        <div class="collapse navbar-collapse" id="siteNavigation">
          <ul class="navbar-nav ms-auto align-items-lg-center">
            <li class="nav-item"><a class="nav-link" href="index.html">Home</a></li>
            <li class="nav-item"><a class="nav-link" href="about.html">About Us</a></li>
            <li class="nav-item mega-nav-item" data-mega-item="services">
              <button class="nav-link mega-trigger" id="servicesMegaTrigger" type="button" aria-expanded="false" aria-controls="servicesMegaPanel">
                Services <i class="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
              ${createMegaMenu('services', serviceColumns, 'mega-grid-four')}
            </li>
            <li class="nav-item mega-nav-item" data-mega-item="industries">
              <button class="nav-link mega-trigger" id="industriesMegaTrigger" type="button" aria-expanded="false" aria-controls="industriesMegaPanel">
                Industries <i class="bi bi-chevron-down" aria-hidden="true"></i>
              </button>
              ${createMegaMenu('industries', industryColumns, 'mega-grid-two')}
            </li>
            <li class="nav-item"><a class="nav-link" href="portfolio.html">Portfolio</a></li>
            <li class="nav-item"><a class="nav-link" href="blog.html">Blog</a></li>
            <li class="nav-item"><a class="nav-link" href="contact.html">Contact Us</a></li>
          </ul>
          <a class="btn btn-primary nav-cta ms-lg-3" href="contact.html">Let's Talk <span aria-hidden="true">↗</span></a>
        </div>
      </div>
    </nav>`;
  headerHost.insertAdjacentHTML('afterend', '<div class="site-header-spacer" aria-hidden="true"></div>');
}

if (footerHost) {
  footerHost.innerHTML = `
    <footer class="site-footer">
      <div class="container">
        <div class="row g-5">
          <div class="col-lg-4">
            <a class="navbar-brand" href="index.html">
              <img class="footer-logo" src="assets/images/golden-ink-logo.svg" alt="The Golden Ink Media">
            </a>
            <p class="footer-brand mt-3">We turn bold ideas into meaningful digital experiences and measurable business growth.</p>
            <a class="social-link" href="https://www.linkedin.com/" aria-label="LinkedIn">in</a>
            <a class="social-link" href="https://www.instagram.com/" aria-label="Instagram">ig</a>
            <a class="social-link" href="https://www.facebook.com/" aria-label="Facebook">f</a>
          </div>
          <div class="col-6 col-lg-2">
            <h2 class="footer-title">Explore</h2>
            <ul class="footer-links">
              <li><a href="about.html">About us</a></li><li><a href="services.html">Services</a></li>
              <li><a href="industries.html">Industries</a></li>
              <li><a href="portfolio.html">Our work</a></li><li><a href="blog.html">Insights</a></li><li><a href="contact.html">Contact</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h2 class="footer-title">What we do</h2>
            <ul class="footer-links">
              <li><a href="services.html#marketing">Digital marketing</a></li><li><a href="services.html#marketing">SEO & content</a></li>
              <li><a href="services.html#technology">Web development</a></li><li><a href="services.html#technology">Product design</a></li><li><a href="services.html#ai">AI solutions</a></li>
            </ul>
          </div>
          <div class="col-lg-4">
            <h2 class="footer-title">Get good ideas in your inbox</h2>
            <p>Occasional notes on better marketing, smarter technology, and what’s next.</p>
            <form class="newsletter-form" data-newsletter novalidate>
              <label class="visually-hidden" for="newsletterEmail">Email address</label>
              <input class="form-control" id="newsletterEmail" name="email" type="email" placeholder="Your email address" required>
              <button class="btn btn-primary" type="submit" aria-label="Subscribe to newsletter">Join</button>
            </form>
            <p class="small mt-2 mb-0">Opens your email app to send the sign-up request.</p>
            <p class="small mt-2 mb-0 d-none" data-form-status role="status"></p>
            <div class="small mt-3"><a href="mailto:hello@goldeninkmedia.com">hello@goldeninkmedia.com</a><br>+1 (415) 555-0184</div>
          </div>
        </div>
        <div class="footer-bottom d-flex flex-column flex-md-row justify-content-between gap-2">
          <span>© <span data-year></span> The Golden Ink Media. All rights reserved.</span>
          <span><a href="contact.html#privacy">Privacy Policy</a> &nbsp;·&nbsp; <a href="contact.html#terms">Terms &amp; Conditions</a></span>
        </div>
      </div>
    </footer>`;
}

const megaMenuItems = document.querySelectorAll('[data-mega-item]');
const desktopNavigation = window.matchMedia('(min-width: 1200px)');

const closeMegaMenu = (item, returnFocus) => {
    if (!item) return;
    item.classList.remove('is-open');
    item.querySelector('.mega-trigger').setAttribute('aria-expanded', 'false');
    item.querySelector('.mega-panel').setAttribute('aria-hidden', 'true');
    if (returnFocus) item.querySelector('.mega-trigger').focus();
};

const openMegaMenu = (item, source) => {
    megaMenuItems.forEach((otherItem) => {
      if (otherItem !== item) closeMegaMenu(otherItem, false);
    });
    item.classList.add('is-open');
    item.dataset.openedBy = source;
    item.querySelector('.mega-trigger').setAttribute('aria-expanded', 'true');
    item.querySelector('.mega-panel').setAttribute('aria-hidden', 'false');
};

const syncMegaAccordions = () => {
    megaMenuItems.forEach((item) => {
      item.querySelectorAll('.mega-column').forEach((column) => {
        column.open = desktopNavigation.matches;
        column.querySelector('summary').tabIndex = desktopNavigation.matches ? -1 : 0;
      });
    });
};

syncMegaAccordions();
if (desktopNavigation.addEventListener) desktopNavigation.addEventListener('change', syncMegaAccordions);
else desktopNavigation.addListener(syncMegaAccordions);

megaMenuItems.forEach((item) => {
    const trigger = item.querySelector('.mega-trigger');
    trigger.addEventListener('click', () => {
      if (item.classList.contains('is-open') && item.dataset.openedBy === 'click') {
        closeMegaMenu(item, false);
      } else {
        openMegaMenu(item, 'click');
      }
    });
    item.addEventListener('mouseenter', () => {
      if (desktopNavigation.matches && !item.classList.contains('is-open')) openMegaMenu(item, 'hover');
    });
    item.addEventListener('mouseleave', (event) => {
      if (desktopNavigation.matches && !item.contains(event.relatedTarget)) closeMegaMenu(item, false);
    });
    item.addEventListener('focusin', () => {
      if (desktopNavigation.matches && !item.classList.contains('is-open')) openMegaMenu(item, 'focus');
    });
    item.addEventListener('focusout', (event) => {
      if (desktopNavigation.matches && !item.contains(event.relatedTarget)) closeMegaMenu(item, false);
    });
    item.querySelectorAll('.mega-column').forEach((column) => {
      column.querySelector('summary').addEventListener('keydown', (event) => {
        if (desktopNavigation.matches && (event.key === 'Enter' || event.key === ' ')) event.preventDefault();
      });
      column.addEventListener('toggle', () => {
        if (!desktopNavigation.matches && column.open) {
          item.querySelectorAll('.mega-column').forEach((otherColumn) => {
            if (otherColumn !== column) otherColumn.open = false;
          });
        }
      });
    });
    item.querySelectorAll('.mega-link, .mega-view-all').forEach((link) => {
      link.addEventListener('click', () => closeMegaMenu(item, false));
    });
});

document.addEventListener('pointerdown', (event) => {
    if (!event.target.closest('.mega-nav-item')) {
      megaMenuItems.forEach((item) => closeMegaMenu(item, false));
    }
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
      megaMenuItems.forEach((item) => {
        if (item.classList.contains('is-open')) closeMegaMenu(item, true);
      });
    }
});

const navigationCollapse = document.querySelector('#siteNavigation');
if (navigationCollapse) {
    navigationCollapse.addEventListener('click', (event) => {
      const link = event.target.closest('a');
      if (!link) return;
      megaMenuItems.forEach((item) => closeMegaMenu(item, false));
      if (!desktopNavigation.matches && window.bootstrap && window.bootstrap.Collapse) {
        window.bootstrap.Collapse.getOrCreateInstance(navigationCollapse).hide();
      }
    });
}

window.addEventListener('scroll', () => {
    if (headerHost) headerHost.classList.toggle('is-scrolled', window.scrollY > 8);
}, { passive: true });

const currentPage = window.location.pathname.split('/').pop() || 'index.html';
const activePage = currentPage === 'blog-post.html' ? 'blog.html'
  : currentPage === 'case-study.html' ? 'portfolio.html'
  : currentPage;
document.querySelectorAll('.navbar-nav .nav-link').forEach((link) => {
    const isActiveMenu = (activePage === 'services.html' && link.closest('[data-mega-item="services"]'))
      || (activePage === 'industries.html' && link.closest('[data-mega-item="industries"]'));
    if (link.getAttribute('href') === activePage || isActiveMenu) {
    link.classList.add('active');
    link.setAttribute('aria-current', 'page');
  }
});
document.querySelectorAll('[data-year]').forEach((node) => { node.textContent = new Date().getFullYear(); });

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 })
  : null;
document.querySelectorAll('.reveal').forEach((element) => {
  if (revealObserver) revealObserver.observe(element);
  else element.classList.add('is-visible');
});

document.querySelectorAll('[data-filter-group]').forEach((group) => {
  const buttons = group.querySelectorAll('[data-filter]');
  const cards = document.querySelectorAll(group.dataset.filterGroup);
  buttons.forEach((button) => button.addEventListener('click', () => {
    buttons.forEach((item) => item.classList.remove('active'));
    button.classList.add('active');
    const category = button.dataset.filter;
    cards.forEach((card) => {
      const match = category === 'all' || card.dataset.category.split(' ').includes(category);
      card.classList.toggle('d-none', !match);
    });
  }));
});

const blogSearch = document.querySelector('[data-blog-search]');
if (blogSearch) {
  blogSearch.addEventListener('input', () => {
    const term = blogSearch.value.trim().toLowerCase();
    document.querySelectorAll('[data-blog-card]').forEach((card) => {
      card.classList.toggle('d-none', !card.textContent.toLowerCase().includes(term));
    });
  });
}

document.querySelectorAll('[data-newsletter]').forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;
    const input = form.querySelector('input[type="email"]');
    const status = form.querySelector('[data-form-status]');
    status.textContent = 'Your email app is opening so you can send your subscription request.';
    status.classList.remove('d-none');
    const subject = encodeURIComponent('Newsletter subscription request');
    const body = encodeURIComponent(`Please subscribe ${input.value} to The Golden Ink Media newsletter.`);
    window.location.href = `mailto:hello@goldeninkmedia.com?subject=${subject}&body=${body}`;
  });
});

const contactForm = document.querySelector('[data-contact-form]');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;
    const status = contactForm.querySelector('[data-form-status]');
    status.textContent = 'Thanks for reaching out. Your email app will open so you can send your enquiry.';
    status.classList.remove('d-none');
    const data = new FormData(contactForm);
    const subject = encodeURIComponent(`Project enquiry from ${data.get('name')}`);
    const body = encodeURIComponent(
      `Name: ${data.get('name')}\nEmail: ${data.get('email')}\nPhone: ${data.get('phone') || 'Not provided'}\nCompany: ${data.get('company') || 'Not provided'}\nService: ${data.get('service') || 'Not specified'}\nBudget: ${data.get('budget') || 'Not specified'}\n\n${data.get('message')}`
    );
    window.location.href = `mailto:hello@goldeninkmedia.com?subject=${subject}&body=${body}`;
  });
}
