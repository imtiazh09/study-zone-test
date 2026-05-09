const AdminPages = {
  Layout: (content) => `
    <div class="admin-layout fade-in">
      <aside class="admin-sidebar">
        <a href="#/" class="logo" style="margin-bottom: 2rem; display: block; text-decoration: none;">
          <img src="logo.jpg" alt="Logo" style="width: 40px; height: 40px; border-radius: 50%; display: inline-block; vertical-align: middle; margin-right: 0.5rem;">
          Study Zone Admin
        </a>
        <nav class="admin-nav" id="admin-nav">
          <a href="#/admin/dashboard" class="nav-link" data-path="/admin/dashboard"><i class="fa-solid fa-chart-pie"></i> Dashboard</a>
          <a href="#/admin/admissions" class="nav-link" data-path="/admin/admissions"><i class="fa-solid fa-users"></i> Admissions</a>
          <a href="#/admin/courses" class="nav-link" data-path="/admin/courses"><i class="fa-solid fa-book"></i> Courses</a>
          <a href="#/admin/batches" class="nav-link" data-path="/admin/batches"><i class="fa-solid fa-calendar-days"></i> Batches</a>
          <a href="#/admin/settings" class="nav-link" data-path="/admin/settings"><i class="fa-solid fa-gear"></i> Settings</a>
          <a href="#/" style="margin-top: auto; border-top: 1px solid rgba(255,255,255,0.1);"><i class="fa-solid fa-arrow-right-from-bracket"></i> Logout</a>
        </nav>
      </aside>
      <main class="admin-main">
        ${content}
      </main>
    </div>
  `,

  Login: () => `
    <div style="min-height: 100vh; display: flex; align-items: center; justify-content: center; background: var(--bg-color); padding: 1rem;">
      <div class="card fade-in" style="width: 100%; max-width: 400px; padding: 3rem 2rem;">
        <div style="text-align: center; margin-bottom: 2rem;">
          <a href="#/" class="logo" style="justify-content: center;">
            <img src="logo.jpg" alt="Logo" style="width: 50px; height: 50px; border-radius: 50%; margin-right: 0.5rem;">
            Study Zone Admin
          </a>
        </div>
        <form id="admin-login-form" onsubmit="handleAdminLogin(event)">
          <div class="form-group">
            <label class="form-label">Email Address</label>
            <input type="email" id="admin-email" class="form-control" placeholder="admin@example.com" required>
          </div>
          <div class="form-group">
            <label class="form-label">Password</label>
            <input type="password" id="admin-password" class="form-control" placeholder="••••••••" required>
          </div>
          <button type="submit" id="login-btn" class="btn btn-primary btn-block">Sign In</button>
          <div id="login-error" style="color: #dc2626; margin-top: 1rem; text-align: center; font-size: 0.875rem; display: none;"></div>
        </form>
      </div>
    </div>
  `,

  Dashboard: () => `
    <div class="admin-header">
      <h2>Dashboard Overview</h2>
      <div>Welcome, <strong>Admin</strong></div>
    </div>
    
    <div class="grid-3" style="margin-bottom: 2rem;">
      <div class="card" style="padding: 1.5rem; display: flex; flex-direction: row; align-items: center; justify-content: space-between;">
        <div>
          <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Total Leads</p>
          <h3 id="stat-leads" style="font-size: 1.75rem;">0</h3>
        </div>
        <div style="width: 50px; height: 50px; border-radius: 50%; background: var(--primary-glow); color: var(--primary); display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="fa-solid fa-users"></i>
        </div>
      </div>
      <div class="card" style="padding: 1.5rem; display: flex; flex-direction: row; align-items: center; justify-content: space-between;">
        <div>
          <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Active Batches</p>
          <h3 id="stat-batches" style="font-size: 1.75rem;">0</h3>
        </div>
        <div style="width: 50px; height: 50px; border-radius: 50%; background: #dcfce7; color: #16a34a; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="fa-solid fa-calendar-check"></i>
        </div>
      </div>
      <div class="card" style="padding: 1.5rem; display: flex; flex-direction: row; align-items: center; justify-content: space-between;">
        <div>
          <p style="color: var(--text-muted); margin-bottom: 0.5rem;">Total Courses</p>
          <h3 id="stat-courses" style="font-size: 1.75rem;">0</h3>
        </div>
        <div style="width: 50px; height: 50px; border-radius: 50%; background: #fef9c3; color: #ca8a04; display: flex; align-items: center; justify-content: center; font-size: 1.5rem;">
          <i class="fa-solid fa-book-open"></i>
        </div>
      </div>
    </div>

    <div class="card">
      <h3 style="margin-bottom: 1.5rem;">Recent Admissions</h3>
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Course</th>
              <th>Phone</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody id="dashboard-recent-leads">
            <!-- Populated by JS -->
          </tbody>
        </table>
      </div>
    </div>
  `,

  Admissions: () => `
    <div class="admin-header">
      <h2>Admission Leads</h2>
      <button class="btn btn-outline" onclick="window.renderAdminAdmissions()"><i class="fa-solid fa-rotate-right"></i> Refresh</button>
    </div>
    
    <div class="card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Batch</th>
              <th>Message</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody id="admin-admissions-table">
            <!-- Populated by JS -->
          </tbody>
        </table>
      </div>
      
      <!-- Message View Modal -->
      <div id="message-modal" class="modal-overlay">
        <div class="modal-content" style="text-align: left; max-width: 500px;">
          <h3 style="margin-bottom: 1rem;">Student Message</h3>
          <div id="message-content" style="background: #f8fafc; padding: 1.5rem; border-radius: var(--radius-md); line-height: 1.6; color: var(--text-main); margin-bottom: 1.5rem; min-height: 100px;"></div>
          <button type="button" class="btn btn-primary btn-block" onclick="document.getElementById('message-modal').classList.remove('active')">Close Message</button>
        </div>
      </div>
    </div>
  `,

  Courses: () => `
    <div class="admin-header">
      <h2>Manage Courses</h2>
      <button class="btn btn-primary" onclick="document.getElementById('add-course-modal').classList.add('active')">
        <i class="fa-solid fa-plus"></i> Add New Course
      </button>
    </div>
    
    <div class="card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Course Title</th>
              <th>Price</th>
              <th>Features</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="admin-courses-table">
            <!-- Populated by JS -->
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Course Modal -->
    <div id="add-course-modal" class="modal-overlay">
      <div class="modal-content" style="text-align: left; max-width: 500px; padding: 2rem;">
        <h3 style="margin-bottom: 1rem;">Add New Course</h3>
        <form id="add-course-form" onsubmit="handleCourseAdd(event)">
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label">Course Title</label>
            <input type="text" id="course-title" class="form-control" placeholder="e.g. Academic IELTS" required>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label">Price (BDT)</label>
            <input type="text" id="course-price" class="form-control" placeholder="e.g. 12,000" required>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label">Brief Description</label>
            <textarea id="course-desc" class="form-control" style="height: 80px;" placeholder="Short description for the card header..." required></textarea>
          </div>
          <div class="form-group" style="margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <label class="form-label" style="margin: 0;">Features (One per line OR comma separated)</label>
              <button type="button" class="btn btn-outline" style="padding: 2px 8px; font-weight: bold; font-size: 0.8rem;" onclick="applyBold('course-features')" title="Make selected text bold">B</button>
            </div>
            <textarea id="course-features" class="form-control" style="height: 100px;" placeholder="24 Classes&#10;10 **Mock Tests**&#10;Speaking Club" required></textarea>
            <small style="color: var(--text-muted); font-size: 0.75rem; display: block; margin-top: 0.25rem;">Use **text** to make it **bold**.</small>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button type="submit" id="course-submit-btn" class="btn btn-primary" style="flex: 2;">Create Course</button>
            <button type="button" class="btn btn-outline" onclick="document.getElementById('add-course-modal').classList.remove('active')" style="flex: 1;">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Edit Course Modal -->
    <div id="edit-course-modal" class="modal-overlay">
      <div class="modal-content" style="text-align: left; max-width: 500px; padding: 2rem;">
        <h3 style="margin-bottom: 1rem;">Edit Course</h3>
        <form id="edit-course-form" onsubmit="handleCourseUpdate(event)">
          <input type="hidden" id="edit-course-id">
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label">Course Title</label>
            <input type="text" id="edit-course-title" class="form-control" required>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label">Price (BDT)</label>
            <input type="text" id="edit-course-price" class="form-control" required>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label">Brief Description</label>
            <textarea id="edit-course-desc" class="form-control" style="height: 80px;" required></textarea>
          </div>
          <div class="form-group" style="margin-bottom: 1.5rem;">
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
              <label class="form-label" style="margin: 0;">Features (One per line OR comma separated)</label>
              <button type="button" class="btn btn-outline" style="padding: 2px 8px; font-weight: bold; font-size: 0.8rem;" onclick="applyBold('edit-course-features')" title="Make selected text bold">B</button>
            </div>
            <textarea id="edit-course-features" class="form-control" style="height: 100px;" placeholder="24 Classes&#10;10 **Mock Tests**&#10;Speaking Club" required></textarea>
            <small style="color: var(--text-muted); font-size: 0.75rem; display: block; margin-top: 0.25rem;">Use **text** to make it **bold**.</small>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button type="submit" id="edit-course-submit-btn" class="btn btn-primary" style="flex: 2;">Update Course</button>
            <button type="button" class="btn btn-outline" onclick="document.getElementById('edit-course-modal').classList.remove('active')" style="flex: 1;">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `,

  Batches: () => `
    <div class="admin-header">
      <h2>Manage Batches</h2>
      <button class="btn btn-primary" onclick="document.getElementById('add-batch-modal').classList.add('active')">
        <i class="fa-solid fa-plus"></i> Add New Batch
      </button>
    </div>
    
    <div class="card">
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Batch Name</th>
              <th>Type</th>
              <th>Schedule</th>
              <th>Start Date</th>
              <th>Seats</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="admin-batches-table">
            <!-- Populated by JS -->
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Batch Modal -->
    <div id="add-batch-modal" class="modal-overlay">
      <div class="modal-content" style="text-align: left; max-width: 450px; padding: 2rem;">
        <h3 style="margin-bottom: 1rem; font-size: 1.5rem;">Add New Batch</h3>
        <form id="add-batch-form" onsubmit="handleBatchAdd(event)">
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Batch Name</label>
            <input type="text" id="batch-name" class="form-control" style="padding: 0.5rem;" required placeholder="e.g. Morning-A">
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Course Type</label>
            <select id="batch-type" class="form-control" style="padding: 0.5rem;" required>
              <option value="Academic">Academic</option>
              <option value="General">General</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Schedule (Time)</label>
            <input type="text" id="batch-time" class="form-control" style="padding: 0.5rem;" required placeholder="e.g. 10:00 AM - 12:00 PM">
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Start Date</label>
            <input type="text" id="batch-date" class="form-control" style="padding: 0.5rem;" required placeholder="e.g. 15 May, 2026">
          </div>
          <div class="form-group" style="margin-bottom: 1.5rem;">
            <label class="form-label" style="font-size: 0.875rem;">Available Seats</label>
            <input type="number" id="batch-seats" class="form-control" style="padding: 0.5rem;" required placeholder="e.g. 15">
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button type="submit" id="batch-submit-btn" class="btn btn-primary" style="flex: 2; padding: 0.6rem;">Create Batch</button>
            <button type="button" class="btn btn-outline" onclick="document.getElementById('add-batch-modal').classList.remove('active')" style="flex: 1; padding: 0.6rem;">Cancel</button>
          </div>
        </form>
      </div>
    </div>

    <!-- Edit Batch Modal -->
    <div id="edit-batch-modal" class="modal-overlay">
      <div class="modal-content" style="text-align: left; max-width: 450px; padding: 2rem;">
        <h3 style="margin-bottom: 1rem; font-size: 1.5rem;">Edit Batch</h3>
        <form id="edit-batch-form" onsubmit="handleBatchUpdate(event)">
          <input type="hidden" id="edit-batch-id">
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Batch Name</label>
            <input type="text" id="edit-batch-name" class="form-control" style="padding: 0.5rem;" required>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Course Type</label>
            <select id="edit-batch-type" class="form-control" style="padding: 0.5rem;" required>
              <option value="Academic">Academic</option>
              <option value="General">General</option>
            </select>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Schedule (Time)</label>
            <input type="text" id="edit-batch-time" class="form-control" style="padding: 0.5rem;" required>
          </div>
          <div class="form-group" style="margin-bottom: 0.75rem;">
            <label class="form-label" style="font-size: 0.875rem;">Start Date</label>
            <input type="text" id="edit-batch-date" class="form-control" style="padding: 0.5rem;" required>
          </div>
          <div class="form-group" style="margin-bottom: 1.5rem;">
            <label class="form-label" style="font-size: 0.875rem;">Available Seats</label>
            <input type="number" id="edit-batch-seats" class="form-control" style="padding: 0.5rem;" required>
          </div>
          <div style="display: flex; gap: 0.75rem;">
            <button type="submit" id="edit-batch-submit-btn" class="btn btn-primary" style="flex: 2; padding: 0.6rem;">Update Batch</button>
            <button type="button" class="btn btn-outline" onclick="document.getElementById('edit-batch-modal').classList.remove('active')" style="flex: 1; padding: 0.6rem;">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `,

  Results: () => `
    <div class="admin-header">
      <h2>Manage Results</h2>
      <button class="btn btn-primary" onclick="document.getElementById('add-result-modal').classList.add('active')">
        <i class="fa-solid fa-plus"></i> Add New Result
      </button>
    </div>
    
    <div class="card" style="margin-bottom: 2rem;">
      <h3>Existing Results</h3>
      <div class="table-responsive">
        <table class="table">
          <thead>
            <tr>
              <th>Student Name</th>
              <th>Score</th>
              <th>Image URL</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="admin-results-table">
            <!-- Populated by JS -->
          </tbody>
        </table>
      </div>
    </div>

    <!-- Add Result Modal -->
    <div id="add-result-modal" class="modal-overlay">
      <div class="modal-content" style="text-align: left;">
        <h3 style="margin-bottom: 1.5rem;">Upload Student Result</h3>
        <form id="add-result-form" onsubmit="handleResultUpload(event)">
          <div class="form-group">
            <label class="form-label">Student Name</label>
            <input type="text" id="res-name" class="form-control" required placeholder="e.g. Sarah Ahmed">
          </div>
          <div class="form-group">
            <label class="form-label">IELTS Score / Band</label>
            <input type="text" id="res-score" class="form-control" required placeholder="e.g. 8.5">
          </div>
          <div style="display: flex; gap: 1rem; margin-top: 2rem;">
            <button type="submit" id="res-submit-btn" class="btn btn-primary" style="flex: 1;">Upload Result</button>
            <button type="button" class="btn btn-outline" onclick="document.getElementById('add-result-modal').classList.remove('active')" style="flex: 1;">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  `,

  Settings: () => `
    <div class="admin-header">
      <h2>Account Settings</h2>
      <p style="color: var(--text-muted);">Manage your administrator account security.</p>
    </div>
    
    <div class="card" style="max-width: 500px;">
      <h3 style="margin-bottom: 1.5rem; font-size: 1.25rem;"><i class="fa-solid fa-lock" style="margin-right: 0.5rem; color: var(--primary);"></i> Change Password</h3>
      <form id="change-password-form" onsubmit="handlePasswordChange(event)">
        <div class="form-group">
          <label class="form-label">Current Password</label>
          <input type="password" id="current-password" class="form-control" placeholder="Enter current password" required>
        </div>
        <hr style="margin: 2rem 0; border: 0; border-top: 1px solid #e2e8f0;">
        <div class="form-group">
          <label class="form-label">New Password</label>
          <input type="password" id="new-password" class="form-control" placeholder="Minimum 6 characters" required minlength="6">
        </div>
        <div class="form-group">
          <label class="form-label">Confirm New Password</label>
          <input type="password" id="confirm-password" class="form-control" placeholder="Repeat new password" required minlength="6">
        </div>
        <div style="margin-top: 2rem;">
          <button type="submit" id="password-submit-btn" class="btn btn-primary btn-block">Update Password</button>
        </div>
      </form>
    </div>
  `
};

window.renderAdminDashboard = async function() {
  const tbody = document.getElementById('dashboard-recent-leads');
  if(!tbody) return;

  tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">Fetching live data...</td></tr>';

  try {
    // Fetch Admissions for stats and table
    const { data: leads, error: leadsError } = await supabase
      .from('admissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (leadsError) throw leadsError;
    
    // Fetch Batches for stats
    const { data: batches, error: batchesError } = await supabase
      .from('batches')
      .select('id');
    
    if (batchesError) throw batchesError;

    // Fetch Courses for stats
    const { data: courses, error: coursesError } = await supabase
      .from('courses')
      .select('id');
    
    if (coursesError) throw coursesError;

    // Update Stats
    if(document.getElementById('stat-leads')) document.getElementById('stat-leads').textContent = leads.length;
    if(document.getElementById('stat-batches')) document.getElementById('stat-batches').textContent = batches.length;
    if(document.getElementById('stat-courses')) document.getElementById('stat-courses').textContent = courses.length;

    const recentLeads = leads.slice(0, 5);
    if(recentLeads.length === 0) {
      tbody.innerHTML = '<tr><td colspan="4" style="text-align:center;">No admissions found in database.</td></tr>';
    } else {
      tbody.innerHTML = recentLeads.map(l => `
        <tr>
          <td><strong>${l.name}</strong></td>
          <td><span class="badge badge-primary">${l.course}</span></td>
          <td>${l.phone}</td>
          <td>${new Date(l.created_at).toLocaleDateString()}</td>
        </tr>
      `).join('');
    }
  } catch (error) {
    console.error('Error fetching dashboard data:', error);
    tbody.innerHTML = '<tr><td colspan="4" style="text-align:center; color:red;">Error loading data.</td></tr>';
  }
};

window.renderAdminAdmissions = async function() {
  const tbody = document.getElementById('admin-admissions-table');
  if(!tbody) return;

  tbody.innerHTML = '<tr><td colspan="6" style="text-align:center;">Loading database records...</td></tr>';

  try {
    const { data: leads, error } = await supabase
      .from('admissions')
      .select('*')
      .order('created_at', { ascending: false });

    if (error) throw error;
    
    if(leads.length === 0) {
      tbody.innerHTML = '<tr><td colspan="7" style="text-align:center;">No admissions found in database.</td></tr>';
    } else {
      tbody.innerHTML = leads.map(l => `
        <tr>
          <td><strong>${l.name}</strong></td>
          <td>${l.email}</td>
          <td>${l.phone}</td>
          <td><span class="badge badge-primary">${l.course}</span></td>
          <td>${l.batch || '-'}</td>
          <td>
            ${l.message ? 
              `<button class="btn btn-outline" style="padding: 0.25rem 0.5rem; font-size: 0.75rem;" onclick="viewLeadMessage('${l.message.replace(/'/g, "\\'")}')">View Message</button>` : 
              '<span style="color: var(--text-muted);">None</span>'}
          </td>
          <td>${new Date(l.created_at).toLocaleDateString()}</td>
        </tr>
      `).join('');
    }
  } catch (error) {
    console.error('Error fetching admissions:', error);
    tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; color:red;">Error loading data from Supabase.</td></tr>';
  }
};

window.handleAdminLogin = async function(e) {
  e.preventDefault();
  const email = document.getElementById("admin-email").value;
  const password = document.getElementById("admin-password").value;
  const loginBtn = document.getElementById("login-btn");
  const errorDiv = document.getElementById("login-error");

  loginBtn.innerText = "Authenticating...";
  loginBtn.disabled = true;
  errorDiv.style.display = "none";

  try {
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) throw error;

    // Login successful
    window.location.hash = "#/admin/dashboard";
  } catch (error) {
    console.error("Login error:", error);
    errorDiv.innerText = error.message || "Invalid login credentials";
    errorDiv.style.display = "block";
  } finally {
    loginBtn.innerText = "Sign In";
    loginBtn.disabled = false;
  }
};

window.handleResultUpload = async function(e) {
  e.preventDefault();
  const name = document.getElementById("res-name").value;
  const score = document.getElementById("res-score").value;
  const submitBtn = document.getElementById("res-submit-btn");

  submitBtn.innerText = "Saving...";
  submitBtn.disabled = true;

  try {
    // Use a default professional placeholder since we removed the upload field
    const imageUrl = "silhouette.svg";

    // Save to results table
    const { error: dbError } = await supabase
      .from("results")
      .insert([{ name, score, image_url: imageUrl, created_at: new Date().toISOString() }]);

    if (dbError) throw dbError;

    // Success
    showToast("Result added successfully!");
    document.getElementById("add-result-modal").classList.remove("active");
    document.getElementById("add-result-form").reset();
    window.renderAdminResults();
    if(window.renderResults) window.renderResults(); // Refresh public gallery
  } catch (error) {
    console.error("Save error:", error);
    alert("Error saving result: " + error.message);
  } finally {
    submitBtn.innerText = "Upload Result";
    submitBtn.disabled = false;
  }
};

window.renderAdminResults = async function() {
  const tbody = document.getElementById("admin-results-table");
  if(!tbody) return;

  tbody.innerHTML = "<tr><td colspan=\"4\" style=\"text-align:center;\">Loading results...</td></tr>";

  try {
    const { data: results, error } = await supabase
      .from("results")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    
    if(results.length === 0) {
      tbody.innerHTML = "<tr><td colspan=\"5\" style=\"text-align:center;\">No results found in database.</td></tr>";
    } else {
      tbody.innerHTML = results.map(r => `
        <tr>
          <td><strong>${r.name}</strong></td>
          <td><span class="badge badge-success">Band ${r.score}</span></td>
          <td><span style="font-size: 0.8rem; color: var(--text-muted);">${r.image_url}</span></td>
          <td>${new Date(r.created_at).toLocaleDateString()}</td>
          <td>
            <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: #dc2626; border-color: #dc2626;" onclick="deleteResult(${r.id})"><i class="fa-solid fa-trash"></i></button>
          </td>
        </tr>
      `).join("");
    }
  } catch (error) {
    console.error("Error fetching results:", error);
    tbody.innerHTML = "<tr><td colspan=\"4\" style=\"text-align:center; color:red;\">Error loading data.</td></tr>";
  }
};

window.handleBatchAdd = async function(e) {
  e.preventDefault();
  const name = document.getElementById("batch-name").value;
  const type = document.getElementById("batch-type").value;
  const time = document.getElementById("batch-time").value;
  const date = document.getElementById("batch-date").value;
  const seats = document.getElementById("batch-seats").value;
  const submitBtn = document.getElementById("batch-submit-btn");

  submitBtn.innerText = "Creating...";
  submitBtn.disabled = true;

  try {
    const { error } = await supabase
      .from("batches")
      .insert([{ name, type, time, date, seats: parseInt(seats), created_at: new Date().toISOString() }]);

    if (error) throw error;

    // Success Actions
    document.getElementById("add-batch-modal").classList.remove("active");
    document.getElementById("add-batch-form").reset();
    showToast("Batch created successfully!");
    window.renderAdminBatches();
  } catch (error) {
    console.error("Batch error:", error);
    alert("Error creating batch: " + error.message);
  } finally {
    submitBtn.innerText = "Create Batch";
    submitBtn.disabled = false;
  }
};

window.renderAdminBatches = async function() {
  const tbody = document.getElementById("admin-batches-table");
  if(!tbody) return;

  tbody.innerHTML = "<tr><td colspan=\"6\" style=\"text-align:center;\">Loading batches...</td></tr>";

  try {
    const { data: batches, error } = await supabase
      .from("batches")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    
    if(batches.length === 0) {
      tbody.innerHTML = "<tr><td colspan=\"6\" style=\"text-align:center;\">No batches found. Add your first batch!</td></tr>";
    } else {
      tbody.innerHTML = batches.map(b => `
        <tr>
          <td><strong>${b.name}</strong></td>
          <td><span class="badge ${b.type === "Academic" ? "badge-primary" : "badge-success"}">${b.type}</span></td>
          <td>${b.time}</td>
          <td>${b.date}</td>
          <td>${b.seats}</td>
          <td>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: var(--primary); border-color: var(--primary);" onclick="openEditBatchModal(${JSON.stringify(b).replace(/"/g, '&quot;')})"><i class="fa-solid fa-pen-to-square"></i></button>
              <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: #dc2626; border-color: #dc2626;" onclick="deleteBatch(${b.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join("");
    }
  } catch (error) {
    console.error("Error fetching batches:", error);
    tbody.innerHTML = "<tr><td colspan=\"6\" style=\"text-align:center; color:red;\">Error loading data.</td></tr>";
  }
};

window.deleteBatch = async function(id) {
  if(!confirm("Are you sure you want to delete this batch?")) return;
  
  try {
    const { error } = await supabase.from("batches").delete().eq("id", id);
    if (error) throw error;
    window.renderAdminBatches();
  } catch (error) {
    alert("Error deleting batch: " + error.message);
  }
};
window.viewLeadMessage = function(msg) {
  const modal = document.getElementById("message-modal");
  const content = document.getElementById("message-content");
  if(!modal || !content) return;
  
  content.innerText = msg;
  modal.classList.add("active");
};

window.handleCourseAdd = async function(e) {
  e.preventDefault();
  const title = document.getElementById("course-title").value;
  const price = document.getElementById("course-price").value;
  const description = document.getElementById("course-desc").value;
  const features = document.getElementById("course-features").value;
  const submitBtn = document.getElementById("course-submit-btn");

  submitBtn.innerText = "Creating...";
  submitBtn.disabled = true;

  try {
    const { error } = await supabase
      .from("courses")
      .insert([{ 
        title, 
        price, 
        description, 
        features, 
        created_at: new Date().toISOString() 
      }]);

    if (error) throw error;

    document.getElementById("add-course-modal").classList.remove("active");
    document.getElementById("add-course-form").reset();
    showToast("Course created successfully!");
    window.renderAdminCourses();
  } catch (error) {
    console.error("Course error:", error);
    alert("Error creating course: " + error.message);
  } finally {
    submitBtn.innerText = "Create Course";
    submitBtn.disabled = false;
  }
};

window.renderAdminCourses = async function() {
  const tbody = document.getElementById("admin-courses-table");
  if(!tbody) return;

  tbody.innerHTML = "<tr><td colspan=\"4\" style=\"text-align:center;\">Loading courses...</td></tr>";

  try {
    const { data: courses, error } = await supabase
      .from("courses")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;
    
    if(courses.length === 0) {
      tbody.innerHTML = "<tr><td colspan=\"4\" style=\"text-align:center;\">No courses found. Add your first course!</td></tr>";
    } else {
      tbody.innerHTML = courses.map(c => `
        <tr>
          <td><strong>${c.title}</strong></td>
          <td>BDT ${c.price}</td>
          <td><div style="max-width: 300px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${c.features}</div></td>
          <td>
            <div style="display: flex; gap: 0.5rem;">
              <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: var(--primary); border-color: var(--primary);" onclick="openEditCourseModal(${JSON.stringify(c).replace(/"/g, '&quot;')})"><i class="fa-solid fa-pen-to-square"></i></button>
              <button class="btn btn-outline" style="padding: 0.25rem 0.5rem; color: #dc2626; border-color: #dc2626;" onclick="deleteCourse(${c.id})"><i class="fa-solid fa-trash"></i></button>
            </div>
          </td>
        </tr>
      `).join("");
    }
  } catch (error) {
    console.error("Error fetching courses:", error);
    tbody.innerHTML = "<tr><td colspan=\"4\" style=\"text-align:center; color:red;\">Error loading data.</td></tr>";
  }
};

window.deleteCourse = async function(id) {
  if(!confirm("Are you sure you want to delete this course?")) return;
  
  try {
    const { error } = await supabase.from("courses").delete().eq("id", id);
    if (error) throw error;
    window.renderAdminCourses();
  } catch (error) {
    alert("Error deleting course: " + error.message);
  }
};

window.openEditCourseModal = function(course) {
  document.getElementById("edit-course-id").value = course.id;
  document.getElementById("edit-course-title").value = course.title;
  document.getElementById("edit-course-price").value = course.price;
  document.getElementById("edit-course-desc").value = course.description;
  document.getElementById("edit-course-features").value = course.features;
  document.getElementById("edit-course-modal").classList.add("active");
};

window.handleCourseUpdate = async function(e) {
  e.preventDefault();
  const id = document.getElementById("edit-course-id").value;
  const title = document.getElementById("edit-course-title").value;
  const price = document.getElementById("edit-course-price").value;
  const description = document.getElementById("edit-course-desc").value;
  const features = document.getElementById("edit-course-features").value;
  const submitBtn = document.getElementById("edit-course-submit-btn");

  submitBtn.innerText = "Updating...";
  submitBtn.disabled = true;

  try {
    const { error } = await supabase
      .from("courses")
      .update({ title, price, description, features })
      .eq("id", id);

    if (error) throw error;

    document.getElementById("edit-course-modal").classList.remove("active");
    showToast("Course updated successfully!");
    window.renderAdminCourses();
    window.renderPublicCourses(); // Update public view too
  } catch (error) {
    alert("Error updating course: " + error.message);
  } finally {
    submitBtn.innerText = "Update Course";
    submitBtn.disabled = false;
  }
};

window.applyBold = function(textareaId) {
  const textarea = document.getElementById(textareaId);
  if (!textarea) return;

  const start = textarea.selectionStart;
  const end = textarea.selectionEnd;
  const text = textarea.value;

  if (start === end) {
    // If no selection, just insert empty bold tags at cursor
    textarea.value = text.slice(0, start) + "****" + text.slice(end);
    textarea.setSelectionRange(start + 2, start + 2);
  } else {
    // Wrap selection
    const selectedText = text.slice(start, end);
    textarea.value = text.slice(0, start) + `**${selectedText}**` + text.slice(end);
    textarea.setSelectionRange(start, end + 4);
  }
  textarea.focus();
};

window.openEditBatchModal = function(batch) {
  document.getElementById("edit-batch-id").value = batch.id;
  document.getElementById("edit-batch-name").value = batch.name;
  document.getElementById("edit-batch-type").value = batch.type;
  document.getElementById("edit-batch-time").value = batch.time;
  document.getElementById("edit-batch-date").value = batch.date;
  document.getElementById("edit-batch-seats").value = batch.seats;
  document.getElementById("edit-batch-modal").classList.add("active");
};

window.handleBatchUpdate = async function(e) {
  e.preventDefault();
  const id = document.getElementById("edit-batch-id").value;
  const name = document.getElementById("edit-batch-name").value;
  const type = document.getElementById("edit-batch-type").value;
  const time = document.getElementById("edit-batch-time").value;
  const date = document.getElementById("edit-batch-date").value;
  const seats = document.getElementById("edit-batch-seats").value;
  const submitBtn = document.getElementById("edit-batch-submit-btn");

  submitBtn.innerText = "Updating...";
  submitBtn.disabled = true;

  try {
    const { error } = await supabase
      .from("batches")
      .update({ name, type, time, date, seats: parseInt(seats) })
      .eq("id", id);

    if (error) throw error;

    document.getElementById("edit-batch-modal").classList.remove("active");
    showToast("Batch updated successfully!");
    window.renderAdminBatches();
    if(window.renderBatches) window.renderBatches(); // Update public view if on homepage
  } catch (error) {
    alert("Error updating batch: " + error.message);
  } finally {
    submitBtn.innerText = "Update Batch";
    submitBtn.disabled = false;
  }
};

window.deleteResult = async function(id) {
  if(!confirm("Are you sure you want to delete this result?")) return;
  
  try {
    const { error } = await supabase.from("results").delete().eq("id", id);
    if (error) throw error;
    showToast("Result deleted!");
    window.renderAdminResults();
    if(window.renderResults) window.renderResults();
  } catch (error) {
    alert("Error deleting result: " + error.message);
  }
};

window.handlePasswordChange = async function(e) {
  e.preventDefault();
  const currentPassword = document.getElementById("current-password").value;
  const newPassword = document.getElementById("new-password").value;
  const confirmPassword = document.getElementById("confirm-password").value;
  const submitBtn = document.getElementById("password-submit-btn");

  if (newPassword !== confirmPassword) {
    alert("New passwords do not match!");
    return;
  }

  submitBtn.innerText = "Verifying & Updating...";
  submitBtn.disabled = true;

  try {
    // 1. Verify current password by attempting a re-login
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error("No active session found.");

    const { error: signInError } = await supabase.auth.signInWithPassword({
      email: user.email,
      password: currentPassword
    });

    if (signInError) throw new Error("Current password is incorrect.");

    // 2. Update to new password
    const { error: updateError } = await supabase.auth.updateUser({
      password: newPassword
    });

    if (updateError) throw updateError;

    // Success
    showToast("Password updated successfully!");
    document.getElementById("change-password-form").reset();
  } catch (error) {
    console.error("Password update error:", error);
    alert(error.message || "Failed to update password.");
  } finally {
    submitBtn.innerText = "Update Password";
    submitBtn.disabled = false;
  }
};
