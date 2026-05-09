// Supabase Configuration
const SB_URL = 'https://ozpapolbjnvirbeeyjyj.supabase.co';
const SB_KEY = 'sb_publishable_4w19er7CnxRzZV8c4uKvNw_q3RZaShI';

// Initialize the client on the window object
// We don't use 'const supabase' here because it's already defined by the CDN script
if (window.supabase && window.supabase.createClient) {
  window.supabase = window.supabase.createClient(SB_URL, SB_KEY);
}

// Simple Hash Router
const routes = {
  '/': Pages.Home,
  '/courses': Pages.Courses,
  '/batches': Pages.Batches,
  '/admission': Pages.Admission,
  '/about': Pages.About,
  '/contact': Pages.Contact,
  
  // Admin Routes
  '/admin': AdminPages.Login,
  '/admin/dashboard': () => AdminPages.Layout(AdminPages.Dashboard()),
  '/admin/admissions': () => AdminPages.Layout(AdminPages.Admissions()),
  '/admin/courses': () => AdminPages.Layout(AdminPages.Courses()),
  '/admin/batches': () => AdminPages.Layout(AdminPages.Batches()),
  '/admin/settings': () => AdminPages.Layout(AdminPages.Settings())
};

function router() {
  // Get current hash or default to '/'
  let path = window.location.hash.slice(1) || '/';
  
  // Strip query params for routing
  const routePath = path.split('?')[0];
  
  const appDiv = document.getElementById('app');
  
  // Check if admin route
  const isAdminRoute = routePath.startsWith('/admin');
  
  let html = '';
  
  if (isAdminRoute) {
    // Render Admin Page without standard Navbar/Footer
    const pageContent = routes[routePath] ? routes[routePath]() : '<h2>404 Admin Page Not Found</h2>';
    html = pageContent;
    appDiv.innerHTML = html;
    
    // Update Active Link (Admin)
    document.querySelectorAll('.admin-nav a').forEach(link => {
      link.classList.remove('active');
      if(link.getAttribute('data-path') === routePath) {
        link.classList.add('active');
      }
    });
    window.scrollTo(0, 0);
    if (routePath === '/admin/dashboard') window.renderAdminDashboard();
    if (routePath === '/admin/admissions') window.renderAdminAdmissions();
    if (routePath === '/admin/courses') window.renderAdminCourses();
    if (routePath === '/admin/batches') window.renderAdminBatches();
    if (routePath === '/admin/settings') {
      // Any settings specific init if needed
    }
  } else {
    // Check if public HTML is already rendered to avoid re-rendering
    if (!document.getElementById('public-main')) {
      html = `
        ${Components.Navbar()}
        <main id="public-main">
          ${Pages.Home()}
          <div id="courses">${Pages.Courses()}</div>
          <div id="batches">${Pages.Batches()}</div>
          <div id="admission">${Pages.Admission()}</div>
          <div id="about">${Pages.About()}</div>
          <div id="contact">${Pages.Contact()}</div>
        </main>
        ${Components.WhatsApp()}
        ${Components.Footer()}
      `;
      appDiv.innerHTML = html;
      
      // Initialize Data
      window.renderPublicCourses();
      window.renderBatches();
    }
    
    // Update Active Link (Public)
    document.querySelectorAll('.nav-links a').forEach(link => {
      link.classList.remove('active');
      if(link.getAttribute('href') === '#' + routePath) {
        link.classList.add('active');
      }
    });
    // Close mobile menu if open
    const navLinks = document.getElementById('nav-links');
    if(navLinks) navLinks.classList.remove('active');

    // Scroll to section
    const targetId = routePath.slice(1);
    if (targetId) {
      const el = document.getElementById(targetId);
      if (el) {
        // Scroll considering sticky navbar
        const yOffset = -80; 
        const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
        window.scrollTo({top: y, behavior: 'smooth'});
      }
    } else {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }

    // Handle Query Params for Admission form
    if (routePath === '/admission') {
      const params = new URLSearchParams(window.location.hash.split('?')[1]);
      const course = params.get('course');
      const batch = params.get('batch');
      
      if (course) {
        const select = document.getElementById('course');
        if(course === 'academic') select.value = 'Academic IELTS';
        if(course === 'general') select.value = 'General Training';
      }
      
      if (batch) {
        const select = document.getElementById('batch');
        let exists = false;
        for(let i = 0; i < select.options.length; i++){
          if(select.options[i].value === batch) exists = true;
        }
        if(!exists) {
          const option = document.createElement('option');
          option.value = batch;
          option.text = batch;
          select.add(option);
        }
        select.value = batch;
      }
    }
  }
}

// Listen to hash change
window.addEventListener('hashchange', router);

// Handle initial load
window.addEventListener('load', () => {
  // Initialize mock data if empty
  if(!localStorage.getItem('admissions')) localStorage.setItem('admissions', '[]');
  
  router();

  // Scroll-spy: update active nav link based on visible section
  const sections = ['courses', 'batches', 'admission', 'about', 'contact'];
  
  function updateActiveNav() {
    const navLinks = document.querySelectorAll('.nav-links a');
    let currentSection = '';

    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        const rect = el.getBoundingClientRect();
        if (rect.top <= 120 && rect.bottom >= 120) {
          currentSection = id;
        }
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (currentSection && href === '#/' + currentSection) {
        link.classList.add('active');
      } else if (!currentSection && (href === '#/' || href === '#')) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
});

// Global Notification System
window.showToast = function(message) {
  const toast = document.getElementById("toast");
  const msgSpan = document.getElementById("toast-message");
  
  if (!toast || !msgSpan) return;
  
  msgSpan.innerText = message;
  toast.classList.add("active");
  
  setTimeout(() => {
    toast.classList.remove("active");
  }, 4000);
};
