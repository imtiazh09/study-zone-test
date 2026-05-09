const Pages = {
  Home: () => `
    <section class="hero fade-in">
      <div class="container">
        <div class="hero-content">
          <h1 style="margin-bottom: 1rem;">Achieve Excellence in <span>O & A Levels</span></h1>
          <p style="margin-bottom: 1.5rem;">Join Study Zone, the premier English Medium Coaching Center in Dhaka. Expert instructors, comprehensive materials, and proven results to guarantee your success.</p>
          <div class="hero-actions">
            <a href="#admission" class="btn btn-primary">Book Free Demo Class</a>
            <a href="#courses" class="btn btn-outline" style="color: white; border-color: white;">Explore Courses</a>
          </div>
        </div>
        <div class="hero-image" style="position: relative; border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-lg); border: 1px solid rgba(255,255,255,0.1);">
          <img src="hero-image.png" alt="Study Zone Students" style="width: 100%; height: auto; display: block;">
        </div>
      </div>
    </section>



    <section class="section" style="background: white; padding-top: 3rem;">
      <div class="container">
        <div class="section-header">
          <h2>Why Choose Study Zone?</h2>
          <p>We provide everything you need to hit your target grades.</p>
        </div>
        <div class="grid-3">
          <div class="card">
            <div class="card-icon"><i class="fa-solid fa-user-tie"></i></div>
            <h3 class="card-title">Expert Instructors</h3>
            <p class="card-text">Learn from certified professionals who have helped thousands of students achieve Band 7.5 and above.</p>
          </div>
          <div class="card">
            <div class="card-icon"><i class="fa-solid fa-book-open"></i></div>
            <h3 class="card-title">Latest Materials</h3>
            <p class="card-text">Get access to premium study resources, updated to reflect the latest IELTS exam patterns.</p>
          </div>
          <div class="card">
            <div class="card-icon"><i class="fa-solid fa-laptop-file"></i></div>
            <h3 class="card-title">Computer Delivered</h3>
            <p class="card-text">Practice on our state-of-the-art lab simulating the real Computer-Delivered IELTS test environment.</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background: var(--surface-hover);">
      <div class="container">
        <div class="section-header">
          <h2>Our Expert Instructors</h2>
          <p>Learn from certified professionals with years of experience.</p>
        </div>
        <div class="slider-container">
          <div class="slider-track" id="teacher-slider">
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor1.jpg" alt="Instructor 1">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor2.jpg" alt="Instructor 2">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor3.jpg" alt="Instructor 3">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor4.jpg" alt="Instructor 4">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor5.jpg" alt="Instructor 5">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor6.jpg" alt="Instructor 6">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor7.jpg" alt="Instructor 7">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor8.jpg" alt="Instructor 8">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor9.jpg" alt="Instructor 9">
            </div>
            <div class="slider-card" style="padding: 0; overflow: hidden;">
              <img src="instructors/instructor10.jpg" alt="Instructor 10">
            </div>
          </div>
          <button class="slider-prev" onclick="moveSlider(-1)"><i class="fa-solid fa-chevron-left"></i></button>
          <button class="slider-next" onclick="moveSlider(1)"><i class="fa-solid fa-chevron-right"></i></button>
          <div class="slider-dots" id="slider-dots">
            <span class="dot active"></span>
            <span class="dot"></span>
            <span class="dot"></span>
          </div>
        </div>
        </div>
        </div>
      </div>
    </section>

    <section class="section" style="background: var(--bg-color);">
      <div class="container">
        <div class="section-header">
          <h2>What Our Students Say</h2>
          <p>Real stories from our successful students who achieved their goals with Study Zone.</p>
        </div>
        <div class="grid-3" style="padding-top: 2rem;">
          <!-- Testimonial 1 -->
          <div class="card" style="text-align: center; padding: 2rem; margin-top: 2rem;">
            <img src="placeholder-male.svg" alt="Sk. Ashraf Ali" style="width: 100px; height: 100px; border-radius: 50%; border: 4px solid white; box-shadow: var(--shadow-md); margin: -4.5rem auto 1rem; display: block; object-fit: cover;">
            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem;">Sk. Ashraf Ali</h3>
            <div style="color: #fbbf24; margin-bottom: 1rem;"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
            <p style="color: var(--text-muted); font-style: italic; line-height: 1.6;">"Friendly Environment; Students will feel at home. Focused faculty; Every Student is assessed individually. Lasting impression; Affordable Quality Education."</p>
          </div>
          
          <!-- Testimonial 2 -->
          <div class="card" style="text-align: center; padding: 2rem; margin-top: 2rem;">
            <img src="placeholder-female.svg" alt="Sumaira" style="width: 100px; height: 100px; border-radius: 50%; border: 4px solid white; box-shadow: var(--shadow-md); margin: -4.5rem auto 1rem; display: block; object-fit: cover;">
            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem;">Sumaira</h3>
            <div style="color: #fbbf24; margin-bottom: 1rem;"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
            <p style="color: var(--text-muted); font-style: italic; line-height: 1.6;">"Quality education with a comfortable atmosphere. Perfect for polishing the bad to the good and the good to the great!"</p>
          </div>

          <!-- Testimonial 3 -->
          <div class="card" style="text-align: center; padding: 2rem; margin-top: 2rem;">
            <img src="placeholder-male.svg" alt="Al-Mahmudur" style="width: 100px; height: 100px; border-radius: 50%; border: 4px solid white; box-shadow: var(--shadow-md); margin: -4.5rem auto 1rem; display: block; object-fit: cover;">
            <h3 style="margin-bottom: 0.5rem; font-size: 1.25rem;">Al-Mahmudur</h3>
            <div style="color: #fbbf24; margin-bottom: 1rem;"><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i><i class="fa-solid fa-star"></i></div>
            <p style="color: var(--text-muted); font-style: italic; line-height: 1.6;">"Study zone is surely the best O levels and A levels English medium coaching in Dhaka Bangladesh. Each of their faculties provide exemplary knowledge that helped me greatly to improve and score better grades."</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section" style="background: white;">
      <div class="container">
        <div class="section-header">
          <h2>Campus Highlights & Success Stories</h2>
          <p>Take a glimpse into our vibrant learning environment and outstanding student achievements.</p>
        </div>
        <div class="grid-3">
          <div class="gallery-item" style="overflow: hidden; border-radius: var(--radius-lg); box-shadow: var(--shadow-md); transition: transform 0.3s ease;">
            <img src="drive_images/gallery1.jpg" alt="Study Zone Highlight 1" style="width: 100%; height: 250px; object-fit: cover; display: block; cursor: pointer;" onmouseover="this.parentElement.style.transform='scale(1.05)'" onmouseout="this.parentElement.style.transform='scale(1)'">
          </div>
          <div class="gallery-item" style="overflow: hidden; border-radius: var(--radius-lg); box-shadow: var(--shadow-md); transition: transform 0.3s ease;">
            <img src="drive_images/gallery2.jpg" alt="Study Zone Highlight 2" style="width: 100%; height: 250px; object-fit: cover; display: block; cursor: pointer;" onmouseover="this.parentElement.style.transform='scale(1.05)'" onmouseout="this.parentElement.style.transform='scale(1)'">
          </div>
          <div class="gallery-item" style="overflow: hidden; border-radius: var(--radius-lg); box-shadow: var(--shadow-md); transition: transform 0.3s ease;">
            <img src="drive_images/gallery3.jpg" alt="Study Zone Highlight 3" style="width: 100%; height: 250px; object-fit: cover; display: block; cursor: pointer;" onmouseover="this.parentElement.style.transform='scale(1.05)'" onmouseout="this.parentElement.style.transform='scale(1)'">
          </div>
        </div>
      </div>
    </section>
  `,

  Courses: () => `
    <section class="section fade-in" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <h2>Our Courses</h2>
          <p>Tailored programs to meet your specific needs, whether for studying abroad or immigration.</p>
        </div>
        
        <div class="grid-2" id="public-courses-container">
          <!-- Populated by JS -->
        </div>
      </div>
    </section>
  `,

  Batches: () => `
    <section class="section fade-in" style="padding-top: 2rem; background: white; min-height: 70vh;">
      <div class="container">

        <div class="section-header">
          <h2>Upcoming Batches</h2>
          <p>Find a schedule that fits your routine. Limited seats available per batch.</p>
        </div>
        
        <div class="table-responsive">
          <div class="mobile-scroll-hint"><i class="fa-solid fa-arrows-left-right"></i> Swipe to see full schedule</div>
          <table class="table">
            <thead>
              <tr>
                <th>Batch Name</th>
                <th>Course Type</th>
                <th>Schedule</th>
                <th>Start Date</th>
                <th>Seats Available</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody id="batch-table-body">
              <tr><td colspan="6" style="text-align:center;">Loading batches...</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  `,

  Admission: () => `
    <section class="section fade-in" style="padding-top: 2rem; min-height: 80vh;">
      <div class="container">
        <div style="margin-bottom: 3rem;">
          <img src="admission-banner.png" alt="Admission Open Banner" style="width: 100%; height: auto; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg); display: block;">
        </div>
        <div class="section-header">
          <h2>Admission Form</h2>
          <p>Take the first step towards your dream. Fill out the form below to reserve your seat.</p>
        </div>
        
        <div class="card" style="max-width: 600px; margin: 0 auto; box-shadow: var(--shadow-lg);">
          <form id="admission-form" onsubmit="submitAdmission(event)">
            <div class="form-group">
              <label class="form-label">Full Name</label>
              <input type="text" class="form-control" id="name" required placeholder="John Doe">
            </div>
            
            <div class="grid-2" style="gap: 1rem; margin-bottom: 0;">
              <div class="form-group">
                <label class="form-label">Phone Number</label>
                <input type="tel" class="form-control" id="phone" required placeholder="01XXX-XXXXXX">
              </div>
              <div class="form-group">
                <label class="form-label">Email Address</label>
                <input type="email" class="form-control" id="email" required placeholder="john@example.com">
              </div>
            </div>

            <div class="form-group">
              <label class="form-label">Select Course</label>
              <select class="form-control" id="course" required>
                <option value="">Choose a course</option>
                <option value="Academic IELTS">Academic IELTS</option>
                <option value="General Training">General Training</option>
                <option value="Spoken English">Spoken English</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Preferred Batch (Optional)</label>
              <select class="form-control" id="batch">
                <option value="">Select a batch</option>
                <option value="Morning-A">Morning Batch A</option>
                <option value="Evening-B">Evening Batch B</option>
                <option value="Weekend-C">Weekend Batch C</option>
              </select>
            </div>

            <div class="form-group">
              <label class="form-label">Message / Query</label>
              <textarea class="form-control" id="message" placeholder="Any specific requirements?"></textarea>
            </div>

            <button type="submit" class="btn btn-primary btn-block" style="font-size: 1.125rem;">Submit Application</button>
          </form>
        </div>
      </div>
      
      <!-- Success Modal -->
      <div id="success-modal" class="modal-overlay">
        <div class="modal-content">
          <div class="modal-icon"><i class="fa-solid fa-circle-check"></i></div>
          <h3>Submission Successful!</h3>
          <p>Thank you for choosing Study Zone. Your application has been received, and our dedicated team will contact you shortly to guide you through the next steps.</p>
          <button type="button" class="btn btn-primary" onclick="closeModal()">Great, thanks!</button>
        </div>
      </div>
    </section>
  `,

  Results: () => `
    <section class="section fade-in" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <h2>Success Stories</h2>
          <p>Join our wall of fame. See what our successful students have achieved.</p>
        </div>

        <div class="grid-3" id="results-container">
          <!-- Populated by JS -->
        </div>
      </div>
    </section>
  `,

  About: () => `
    <section class="section fade-in" style="padding-top: 2rem; background: white;">
      <div class="container">
        <div class="grid-2" style="align-items: center; gap: 4rem;">
          <div>
            <img src="about-image.jpg" alt="About Us" style="width: 100%; border-radius: var(--radius-lg); box-shadow: var(--shadow-lg);">
          </div>
          <div>
            <h2 style="font-size: 2.5rem; margin-bottom: 1.5rem; color: var(--primary);">Empowering Students for Success</h2>
            <p style="font-size: 1.125rem; color: var(--text-muted); margin-bottom: 1.5rem;">Study Zone started with a simple vision: to provide high-quality, result-oriented O & A Level education that builds a strong foundation for your future.</p>
            <p style="font-size: 1.125rem; color: var(--text-muted); margin-bottom: 2rem;">We pride ourselves on our personalized approach, identifying each student's weaknesses and turning them into strengths. Our experienced faculty ensures you get the best learning environment possible.</p>
            
            <div class="grid-2" style="gap: 1.5rem;">
              <div class="card" style="padding: 1.5rem;">
                <h4 style="font-size: 2rem; color: var(--primary);">98%</h4>
                <p style="color: var(--text-muted); margin: 0;">Success Rate</p>
              </div>
              <div class="card" style="padding: 1.5rem;">
                <h4 style="font-size: 2rem; color: var(--primary);">50+</h4>
                <p style="color: var(--text-muted); margin: 0;">Partner Universities</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `,

  Contact: () => `
    <section class="section fade-in" style="padding-top: 2rem;">
      <div class="container">
        <div class="section-header">
          <h2>Contact Us</h2>
          <p>Have questions? We're here to help. Reach out to us via phone, email, or visit our campus.</p>
        </div>

        <div class="grid-2" style="gap: 3rem;">
          <div class="card" style="padding: 2.5rem;">
            <h3 style="margin-bottom: 2rem; font-size: 1.5rem;">Get in Touch</h3>
            
            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: flex-start;">
              <div style="width: 40px; height: 40px; background: var(--primary-glow); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fa-solid fa-location-dot"></i>
              </div>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Our Location</h4>
                <p style="color: var(--text-muted); margin: 0;">House # 4, 5 Chandi Charan Bosh St,<br>Dhaka 1203, Bangladesh</p>
              </div>
            </div>

            <div style="display: flex; gap: 1rem; margin-bottom: 1.5rem; align-items: flex-start;">
              <div style="width: 40px; height: 40px; background: var(--primary-glow); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fa-solid fa-phone"></i>
              </div>
              <div>
                <h4 style="margin-bottom: 0.25rem;">Phone</h4>
                <p style="color: var(--text-muted); margin: 0;">+880 1707-768289</p>
              </div>
            </div>

            <div style="display: flex; gap: 1rem; margin-bottom: 2rem; align-items: flex-start;">
              <div style="width: 40px; height: 40px; background: var(--primary-glow); color: var(--primary); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">
                <i class="fa-brands fa-whatsapp"></i>
              </div>
              <div>
                <h4 style="margin-bottom: 0.25rem;">WhatsApp</h4>
                <p style="color: var(--text-muted); margin: 0;">+880 1707-768289 (24/7 Support)</p>
              </div>
            </div>

            <a href="https://wa.me/8801707768289" target="_blank" class="btn btn-secondary btn-block">Chat on WhatsApp</a>
          </div>

          <div style="border-radius: var(--radius-lg); overflow: hidden; box-shadow: var(--shadow-lg); height: 100%; min-height: 400px;">
            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.7915509787265!2d90.41725541543118!3d23.719114795893122!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b85a3c20ba55%3A0xc68d4073359d9198!2sChandi%20Charan%20Bosh%20St%2C%20Dhaka!5e0!3m2!1sen!2sbd!4v1625000000000!5m2!1sen!2sbd" width="100%" height="100%" style="border:0;" allowfullscreen="" loading="lazy"></iframe>
          </div>
        </div>
      </div>
    </section>
  `
};

// Global Submit Handler for Admission
window.submitAdmission = async function(e) {
  e.preventDefault();
  
  const submitBtn = e.target.querySelector('button[type="submit"]');
  const originalBtnText = submitBtn.innerText;
  submitBtn.innerText = 'Submitting...';
  submitBtn.disabled = true;

  // Extract values
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const email = document.getElementById('email').value;
  const course = document.getElementById('course').value;
  const batch = document.getElementById('batch').value;
  const message = document.getElementById('message').value;
  const created_at = new Date().toISOString();

  try {
    // 1. Save to Supabase
    const { error } = await supabase
      .from('admissions')
      .insert([{ name, phone, email, course, batch, message, created_at }]);

    if (error) throw error;

    // 2. Backup to localStorage
    let admissions = JSON.parse(localStorage.getItem('admissions') || '[]');
    admissions.push({ name, phone, email, course, batch, message, created_at });
    localStorage.setItem('admissions', JSON.stringify(admissions));

    // Show Success Modal
    document.getElementById('success-modal').classList.add('active');
    document.getElementById('admission-form').reset();
  } catch (error) {
    console.error('Error submitting application:', error);
    alert('There was an error submitting your application. Please try again or contact us directly.');
  } finally {
    submitBtn.innerText = originalBtnText;
    submitBtn.disabled = false;
  }
};

window.closeModal = function() {
  document.getElementById('success-modal').classList.remove('active');
};

// Data Rendering Functions
window.renderBatches = async function() {
  const tbody = document.getElementById('batch-table-body');
  if(!tbody) return;

  try {
    const { data: batches, error } = await supabase
      .from('batches')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) throw error;

    if (batches.length === 0) {
      tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">New batches starting soon! Contact us for details.</td></tr>';
      return;
    }

    tbody.innerHTML = batches.map(b => `
      <tr>
        <td style="font-weight:600;">${b.name}</td>
        <td><span class="badge ${b.type === 'Academic' ? 'badge-primary' : 'badge-success'}">${b.type}</span></td>
        <td>${b.time}</td>
        <td>${b.date}</td>
        <td>${b.seats > 3 ? `<span style="color:#16a34a">${b.seats} left</span>` : `<span style="color:#dc2626">${b.seats} left (Hurry!)</span>`}</td>
        <td><a href="#/admission?batch=${b.name}" class="btn btn-primary" style="padding: 0.5rem 1rem; font-size: 0.875rem;">Reserve Seat</a></td>
      </tr>
    `).join('');
  } catch (error) {
    console.error('Error rendering public batches:', error);
  }
};

window.renderResults = function() {
  const container = document.getElementById('results-container');
  if(!container) return;

  const mockResults = JSON.parse(localStorage.getItem('results')) || [
    { name: 'Sarah Ahmed', score: 8.0, text: 'The mock tests were incredibly helpful. I felt completely prepared for the real exam.' },
    { name: 'Rahim Uddin', score: 7.5, text: 'Excellent instructors who pinpointed my weaknesses in speaking and helped me improve.' },
    { name: 'Nusrat Jahan', score: 8.5, text: 'Got my desired score on the first attempt! The writing feedback was essential.' }
  ];

  container.innerHTML = mockResults.map(r => `
    <div class="card" style="text-align: center; padding: 2rem 1.5rem;">
      <img src="silhouette.svg" alt="${r.name}" style="width: 80px; height: 80px; border-radius: 50%; object-fit: cover; margin: 0 auto 1rem; display: block; border: 3px solid var(--primary-light); background: #f3f4f6;">
      <h3 style="margin-bottom: 0.5rem;">${r.name}</h3>
      <div style="background: var(--primary-glow); color: var(--primary-dark); display: inline-block; padding: 0.25rem 1rem; border-radius: var(--radius-full); font-weight: 700; margin-bottom: 1rem;">Band ${r.score}</div>
      <p style="color: var(--text-muted); font-style: italic;">"${r.text}"</p>
    </div>
  `).join('');
};

// Slider Logic
let currentSlideIndex = 0;
window.moveSlider = function(direction) {
  const track = document.getElementById('teacher-slider');
  if(!track) return;
  const cards = track.querySelectorAll('.slider-card');
  const totalCards = cards.length;
  // Calculate cards per view based on window width
  const isMobile = window.innerWidth <= 768;
  const cardsPerView = isMobile ? 1 : 3;
  
  const maxIndex = totalCards - cardsPerView;
  
  currentSlideIndex += direction;
  
  if(currentSlideIndex < 0) currentSlideIndex = 0;
  if(currentSlideIndex > maxIndex) currentSlideIndex = maxIndex;
  
  const cardWidth = cards[0].offsetWidth;
  // gap is 2rem (32px), calculate exact move
  const gap = 32;
  const moveAmount = currentSlideIndex * (cardWidth + gap);
  
  track.style.transform = `translateX(-${moveAmount}px)`;
  
  // Update dots
  const dots = document.querySelectorAll('#slider-dots .dot');
  dots.forEach((dot, index) => {
    dot.classList.toggle('active', index === currentSlideIndex);
  });
};

// Reset slider on window resize to avoid broken layouts
window.addEventListener('resize', () => {
  const track = document.getElementById('teacher-slider');
  if(track) {
    currentSlideIndex = 0;
    track.style.transform = 'translateX(0)';
  }
});

window.renderPublicCourses = async function() {
  const container = document.getElementById("public-courses-container");
  if(!container) return;

  try {
    const { data: courses, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: true });

    if (error) throw error;

    if(courses.length === 0) {
      container.innerHTML = "<p>No courses available at the moment. Please check back later.</p>";
      return;
    }

    container.innerHTML = courses.map((c, index) => {
      // Alternate colors for a professional look
      const isEven = index % 2 === 0;
      const headerStyle = isEven ? "" : "style=\"background: linear-gradient(135deg, var(--secondary) 0%, #047857 100%);\"";
      const btnClass = isEven ? "btn-primary" : "btn-secondary";
      
      // Split by comma OR newline, trim, and remove empty items
      const featuresArray = c.features.split(/,|\n/).map(f => f.trim()).filter(f => f !== "");
      
      const featuresList = featuresArray.map(f => {
        // Support simple bolding with **text**
        const formattedFeature = f.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
        return `<li><i class="fa-solid fa-check"></i> ${formattedFeature}</li>`;
      }).join("");

      return `
        <div class="card course-card">
          <div class="course-header" ${headerStyle}>
            <h3>${c.title}</h3>
            <div class="course-price">BDT ${c.price} <span>/course</span></div>
          </div>
          <div class="course-body">
            <p style="margin-bottom: 1rem; color: var(--text-muted); font-size: 0.875rem; line-height: 1.5;">${c.description}</p>
            <ul class="course-features">
              ${featuresList}
            </ul>
            <a href="#/admission?course=${encodeURIComponent(c.title)}" class="btn ${btnClass} btn-block" style="padding: 0.75rem;">Enroll Now</a>
          </div>
        </div>
      `;
    }).join("");
  } catch (error) {
    console.error("Error rendering public courses:", error);
  }
};
