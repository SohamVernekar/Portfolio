import { useState, useEffect, useRef } from 'react';
import {
  Terminal,
  ArrowRight,
  Send,
  CheckCircle2,
  Sparkles,
  Menu,
  X,
  ExternalLink,
  Lock,
  Unlock,
  Fingerprint,
  Check,
  RefreshCw,
  AlertCircle,
  Briefcase,
  Award,
  Download,
  User,
  Code,
  Calendar,
  ChevronLeft,
  ChevronRight,
  BookOpen
} from 'lucide-react';
import './App.css';
import profilePic from './assets/profile.jpeg';
import certCyberSecurity from './assets/certificates/cybersecurity_vasant_joshi.jpg';
import certLenovoInternship from './assets/certificates/lenovo_internship.jpg';
import certMiceIt from './assets/certificates/mice_it.jpeg';
import certSimplilearnKali from './assets/certificates/simplilearn_kali_linux.jpg';
import certResponsiveWebDesign from './assets/certificates/Responsive_web_design.png';
import resumePDF from './assets/Soham_Vernekar_Resume.pdf';
import portraitDemo from './assets/portrait_demo.png';
import scenicDemo from './assets/scenic_demo.png';


// Custom inline SVG icons for brands not present in recent lucide-react releases
const Github = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
  </svg>
);

const Linkedin = ({ size = 20, ...props }) => (
  <svg
    viewBox="0 0 24 24"
    width={size}
    height={size}
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

// Project definitions with added detailed information for Case Studies
const projectList = [
  {
    id: 'gamingstats',
    title: 'Gaming Stats Overlay',
    subtitle: 'High-Performance In-Game Telemetry Utility',
    description:
      'A lightweight, zero-stutter telemetry overlay for Windows. Queries Win32, PDH, DXGI, and NVML APIs directly from a C++ background thread to display real-time FPS, CPU, and GPU stats in a customized cyberpunk Flutter dashboard.',
    duration: '5 Days (Concept to Release)',
    role: 'Lead Systems Developer',
    challenge: 'Retrieving hardware metrics quickly without causing game lag or high CPU usage, which often occurs when launching heavy external processes.',
    solution: 'Created a background C++ thread that reads sensors and updates a shared telemetry cache, which the Flutter UI reads thread-safely via native channel calls.',
    features: [
      'Direct native sensor queries (Win32 GetSystemTimes, WMI, NVML, DXGI)',
      'Asynchronous background C++ telemetry worker thread',
      'Thread-safe telemetry cache with Flutter MethodChannel bridging',
      'Ghost Mode click-through overlay lock and persistent drag coordinates'
    ],
    stack: ['C++', 'Flutter', 'Win32 API', 'DXGI', 'NVML'],
    githubLink: 'https://github.com/SohamVernekar/Gaming_stats',
    snippet: `// Background C++ Telemetry Worker Loop
void StatsWorkerThread() {
  InitializeNvml();
  while (thread_running) {
    StatsData current;
    current.cpu_usage = CalculateCpuUsage();
    if (nvmlLoaded) QueryNvml(current);
    else QueryDxgiVram(current);
    
    // Thread-safe state update
    {
      std::lock_guard<std::mutex> lock(stats_mutex);
      latest_stats = current;
    }
    Sleep(1000);
  }
  CleanupNvml();
}`
  },
  {
    id: 'applock',
    title: 'Windows Hello Vault',
    subtitle: 'Native Desktop Process Shield & Overlay',
    description:
      'A system-level utility for Windows that intercepts unauthorized desktop application launches, minimizing them immediately and prompting for identity verification using Windows Hello biometrics.',
    duration: '3 Days (Concept to Prototype)',
    role: 'C++ & Systems Engineer',
    challenge: 'Checking active foreground applications and minimizing them using native Windows APIs before the user can interact with the locked window.',
    solution: 'Built a background watcher that checks the active window using Windows APIs (GetForegroundWindow), resolves the process path, and minimizes blocked applications instantly using window control hooks (ShowWindowAsync).',
    features: [
      'Biometric authentication via Windows Hello API enclaves',
      'Native Win32 process tracking and handle resolution',
      'Asynchronous window state control (SW_MINIMIZE, SW_RESTORE)',
      'Automatic locking on dashboard blur, minimization, or lock state'
    ],
    stack: ['Flutter', 'Dart FFI', 'Win32 API', 'Windows Hello'],
    githubLink: 'https://github.com/SohamVernekar/applock_windows',
    snippet: `// Native Win32 Process Hook & Minimization
void minimizeWindow(int hwnd) {
  ShowWindowAsync(hwnd, SW_MINIMIZE);
}

String? _queryProcessPath(int processId) {
  final processHandle = OpenProcess(
    PROCESS_QUERY_LIMITED_INFORMATION,
    FALSE,
    processId,
  );
  if (processHandle == 0) return null;
  
  // Query full executable path via Win32 API
  final pathBuffer = calloc<Uint16>(MAX_PATH * 4).cast<Utf16>();
  final sizePointer = calloc<Uint32>()..value = MAX_PATH * 4;
  try {
    final result = QueryFullProcessImageName(processHandle, 0, pathBuffer, sizePointer);
    return result != 0 ? pathBuffer.toDartString(length: sizePointer.value) : null;
  } finally {
    calloc.free(pathBuffer);
    calloc.free(sizePointer);
    CloseHandle(processHandle);
  }
}`
  },
  {
    id: 'busbooking',
    title: 'Cross-Platform Bus Booking App',
    subtitle: 'Stunning Ticket Reservation Ecosystem',
    description:
      'A high-performance Flutter mobile application designed with a deep-space glassmorphism visual aesthetic, featuring a 4x2 seat selection deck map, custom filter sorting drawer, and direct Cloud Firestore sync.',
    duration: '4 Days (Concept to Build)',
    role: 'Mobile Architect',
    challenge: 'Preventing duplicate seat bookings when multiple users reserve the same seat simultaneously, especially over unstable mobile networks.',
    solution: 'Used Firestore database transactions to check and reserve seats on the server side, combined with instant UI updates on the client side that revert if the booking fails.',
    features: [
      'Interactive 4x2 Seat Map with upper/lower deck layout selection',
      'Simulated payment gateways checking and writing ticket enclaves',
      'Cloud Firestore real-time snapshots with offline document local caching',
      'Material 3 responsive deep-space design with Glassmorphism accents'
    ],
    stack: ['Flutter', 'Firebase', 'Node.js'],
    githubLink: 'https://github.com/SohamVernekar/bus-booking-app',
    snippet: `// Firestore Booking Transaction Write
static final _bookings = FirebaseFirestore.instance.collection('bookings');

static Future<void> createBooking(Booking booking) async {
  await FirebaseFirestore.instance.runTransaction((transaction) async {
    final seatDoc = FirebaseFirestore.instance
        .collection('trips')
        .doc(booking.tripId)
        .collection('seats')
        .doc(booking.seatId);
    
    final snapshot = await transaction.get(seatDoc);
    if (snapshot.exists && snapshot.data()?['status'] == 'occupied') {
      throw Exception('Seat already booked!');
    }
    
    transaction.set(seatDoc, {'status': 'occupied', 'userId': booking.uid});
    transaction.set(_bookings.doc(), booking.toMap());
  });
}`
  },
  {
    id: 'aurascale',
    title: 'AuraScale AI',
    subtitle: 'AI-Powered Image Upscaler & Face Restoration',
    description:
      'A premium, high-performance web workspace designed to restore blurry portraits and upscale texture details in real-time. Interfaces directly with CodeFormer and Real-ESRGAN models on Hugging Face.',
    duration: '6 Days (Concept to Release)',
    role: 'Lead AI Integration Engineer',
    challenge: 'Handling large, high-resolution image payloads that exceed Hugging Face GPU memory boundaries and managing strict inference rate limits.',
    solution: 'Implemented client-side canvas downscaling to dynamically resize uploads below 3.5 megapixels, combined with a backend failover cluster that automatically rotates between alternative Gradio Space mirrors if a node is asleep or rate-limited.',
    features: [
      'Interactive Comparison Canvas with real-time before/after split slider',
      'Fidelity-controlled Face Restoration via CodeFormer enclaves',
      'Super-Resolution background texturing using Real-ESRGAN',
      'Smart browser-side canvas downscaling bounds check (< 3.5 MP)',
      'Failover backend cluster with Gradio mirror rotators',
      'Download proxy server bypassing browser CORS restrictions'
    ],
    stack: ['React', 'Node.js', 'Express', 'Tailwind CSS', 'Gradio Client', 'Hugging Face'],
    githubLink: 'https://github.com/SohamVernekar/Aura-Scale-image-upscaler',
    snippet: `// Hugging Face failover loop executing AI space prediction
for (const space of spaces) {
  try {
    console.log(\`Connecting to Hugging Face space: \${space.name}...\`);
    const hfClient = await Client.connect(space.name, connectOptions);
    activeSpace = space.name;
    const params = space.buildParams(imageBlob, true, backgroundEnhance, faceUpsample, upscaleFactor, fidelity);
    
    // Dispatched request with a 20-second connection race deadline
    result = await Promise.race([
      hfClient.predict(space.endpoint, params),
      new Promise((_, reject) => setTimeout(() => reject(new Error("Timeout")), 20000))
    ]);
    console.log(\`Processing successful on space: \${space.name}\`);
    break;
  } catch (err) {
    console.warn(\`Space \${space.name} failed, trying next failover mirror...\`, err.message);
  }
}`
  }
];

const skillsData = [
  { name: 'React / Next.js', category: 'frontend', level: 'Expert', desc: 'Component architecture, state sync, dynamic hooks' },
  { name: 'Node.js & Express', category: 'backend', level: 'Advanced', desc: 'REST APIs, concurrent processes, automation pipelines' },
  { name: 'Flutter & Dart', category: 'mobile', level: 'Advanced', desc: 'Cross-platform layout, local caching, fluid micro-interactions' },
  { name: 'Firebase Systems', category: 'backend', level: 'Advanced', desc: 'Realtime database, transaction triggers, Auth hooks' },
  { name: 'Windows API (C++)', category: 'systems', level: 'Intermediate', desc: 'Local system event loops, C++ secure bridge' },
  { name: 'NoSQL / SQL Datastores', category: 'backend', level: 'Advanced', desc: 'Optimized schema design, transaction blocks' },
  { name: 'UI / UX Styling System', category: 'frontend', level: 'Advanced', desc: 'Glassmorphism grids, responsive CSS styling, animations' },
  { name: 'Concurrency Control Loops', category: 'systems', level: 'Expert', desc: 'Optimistic UI locks, server validation loops' },
  { name: 'AI Inference Pipelines', category: 'backend', level: 'Advanced', desc: 'Gradio Client, Hugging Face spaces, local downscaling' }
];

const servicesData = [
  {
    icon: <Code size={24} />,
    title: 'Full-Stack Engineering',
    desc: 'Building responsive web and desktop ecosystems with polished architectures, robust APIs, and performant server runtimes.'
  },
  {
    icon: <Sparkles size={24} />,
    title: 'System & Concurrency Architecture',
    desc: 'Designing safe concurrency locks, state synchronizers, and validation logic layers for real-time applications.'
  },
  {
    icon: <Fingerprint size={24} />,
    title: 'Security & Biometric API Bridging',
    desc: 'Integrating native authentication APIs (like Windows Hello/TPM) and establishing secure local-to-cloud interfaces.'
  },
  {
    icon: <BookOpen size={24} />,
    title: 'Rapid MVP Development',
    desc: 'Translating concepts into structured, production-ready codebases with high velocity and zero technical debt.'
  }
];

const certificationsList = [
  {
    title: '30 Hours Certificate Course in Cyber Security',
    issuer: 'Vasant Joshi College of Arts and Commerce',
    date: '2025 - 2026',
    image: certCyberSecurity,
    description: 'Attended and successfully completed the Cyber Security course organized by the Department of Computer Application.'
  },
  {
    title: '60+ Hours Web Development Internship',
    issuer: 'Lenovo LEAP: NextGen Scholar Program',
    date: '2026',
    image: certLenovoInternship,
    description: 'Web Development internship implemented by BharatCares in collaboration with Lenovo and the Government of Goa.'
  },
  {
    title: 'Legacy Responsive Web Design V8',
    issuer: 'freeCodeCamp',
    date: '2025',
    image: certResponsiveWebDesign,
    description: 'Developer Certification representing approximately 300 hours of coursework covering HTML, CSS, visual design, and accessibility.'
  },
  {
    title: 'Certificate in Information Technology',
    issuer: 'Manipal Institute of Computer Education (MICE)',
    date: '2023',
    image: certMiceIt,
    description: 'Successfully completed the IT course covering Basics of IT, MS Office, HTML, MS Access, Internet and Tally ERP 9.'
  },
  {
    title: 'Introduction to Kali Linux Basics',
    issuer: 'Simplilearn SkillUp',
    date: '2026',
    image: certSimplilearnKali,
    description: 'Acquired fundamental knowledge of the Kali Linux environment, basic command line utilities, and security concepts.'
  }
];

const timelineData = [];

const githubStatsMock = {
  repos: 15,
  stars: 42,
  contributions: 948,
  languages: [
    { name: 'JavaScript / React', percent: 48, color: '#f7df1e' },
    { name: 'Dart / Flutter', percent: 26, color: '#02569b' },
    { name: 'C++ / Windows API', percent: 17, color: '#f34b7d' },
    { name: 'CSS & Markup', percent: 9, color: '#563d7c' }
  ]
};

const getCertExtension = (url) => {
  if (!url) return 'jpg';
  const match = url.match(/\.([a-zA-Z0-9]+)(?:[?#]|$)/);
  if (match) return match[1];
  const dataMatch = url.match(/^data:image\/([a-zA-Z0-9+]+);/);
  if (dataMatch) return dataMatch[1];
  return 'jpg';
};

export default function App() {
  const [activeTab, setActiveTab] = useState('all');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [terminalLines, setTerminalLines] = useState([]);
  const [selectedProjectId, setSelectedProjectId] = useState(null);
  const [selectedCert, setSelectedCert] = useState(null);
  const terminalEndRef = useRef(null);

  // Terminal Typing Log Simulation
  useEffect(() => {
    const logs = [
      { text: '$ system_init --load-profile=soham', type: 'input' },
      { text: 'Loading profile...', type: 'sys' },
      { text: 'Profile: Soham Vernekar (Developer & Architect)', type: 'info' },
      { text: 'Resolving skills ecosystem dependencies...', type: 'sys' },
      { text: '✔ Core engine initialized with React 19.2 & Vite', type: 'success' },
      { text: '✔ Gaming Stats native telemetry engine active [0% CPU]', type: 'success' },
      { text: '✔ Biometric local credential bridge active [SHA-256]', type: 'success' },
      { text: '✔ Bus allocation state-concurrency handler synced', type: 'success' },
      { text: '$ npm run deploy:production', type: 'input' },
      { text: 'Bundling project assets... Done (0.84s)', type: 'sys' },
      { text: 'Uploading build to Edge CDN...', type: 'sys' },
      { text: '✔ Deployment successful. Portfolios running in 4 regions.', type: 'success' },
      { text: 'Active session: soham-vernekar.dev v1.2.0', type: 'info' }
    ];

    let currentLine = 0;
    const interval = setInterval(() => {
      if (currentLine < logs.length) {
        const nextLine = logs[currentLine];
        setTerminalLines(prev => [...prev, nextLine]);
        currentLine++;
      } else {
        clearInterval(interval);
      }
    }, 900);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [terminalLines]);

  // Contact Form State
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [formErrors, setFormErrors] = useState({});
  const [formSubmitting, setFormSubmitting] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormState(prev => ({ ...prev, [name]: value }));
    if (formErrors[name] || formErrors.submit) {
      setFormErrors(prev => ({ ...prev, [name]: '', submit: '' }));
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formState.name.trim()) errors.name = 'Please provide your name';
    if (!formState.email.trim()) {
      errors.email = 'Please provide your email';
    } else if (!/\S+@\S+\.\S+/.test(formState.email)) {
      errors.email = 'Email address is invalid';
    }
    if (!formState.message.trim()) errors.message = 'Message cannot be empty';
    return errors;
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setFormSubmitting(true);
    
    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey || accessKey === 'your_key_here' || accessKey.trim() === '') {
      setFormErrors({ submit: 'Web3Forms Access Key is missing in your .env file.' });
      setFormSubmitting(false);
      return;
    }

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: formState.name,
          email: formState.email,
          message: formState.message,
          subject: `Portfolio Contact from ${formState.name}`,
          from_name: 'Soham Vernekar Portfolio'
        })
      });

      const result = await response.json();
      if (result.success) {
        setFormSubmitted(true);
        setFormState({ name: '', email: '', message: '' });
        setTimeout(() => setFormSubmitted(false), 5000);
      } else {
        setFormErrors({ submit: result.message || 'Form submission failed.' });
      }
    } catch (error) {
      setFormErrors({ submit: 'A network error occurred. Please try again.' });
    } finally {
      setFormSubmitting(false);
    }
  };

  // Filter skills
  const filteredSkills = activeTab === 'all'
    ? skillsData
    : skillsData.filter(skill => skill.category === activeTab);

  // PROJECT DETAILS CASE STUDY SUBPAGE
  if (selectedProjectId) {
    const project = projectList.find(p => p.id === selectedProjectId);
    return (
      <div className="app-shell subpage-view">
        <header className="navbar">
          <div className="nav-container">
            <button className="back-link-btn" onClick={() => setSelectedProjectId(null)}>
              <ChevronLeft size={16} /> Back to Overview
            </button>
            <span className="subpage-nav-title">{project.title} Case Study</span>
          </div>
        </header>

        <section className="section project-detail-hero">
          <span className="project-detail-badge">{project.duration}</span>
          <h1 className="project-detail-title">{project.title}</h1>
          <p className="project-detail-subtitle">{project.subtitle}</p>
          <div className="project-meta-strip">
            <div className="meta-item">
              <span className="meta-label">Role</span>
              <span className="meta-val">{project.role}</span>
            </div>
            <div className="meta-item">
              <span className="meta-label">Core Stack</span>
              <span className="meta-val">{project.stack.join(', ')}</span>
            </div>
          </div>
        </section>

        <section className="section project-detail-content section-alt">
          <div className="project-detail-grid">
            <div className="project-case-details">
              <div className="case-block">
                <h3><AlertCircle size={18} className="case-icon text-red" /> The Engineering Challenge</h3>
                <p>{project.challenge}</p>
              </div>

              <div className="case-block">
                <h3><CheckCircle2 size={18} className="case-icon text-green" /> The Solution</h3>
                <p>{project.solution}</p>
              </div>

              <div className="case-block">
                <h3>Key Features</h3>
                <ul className="case-features-list">
                  {project.features.map((feature, idx) => (
                    <li key={idx}><Check size={14} className="feature-check" /> {feature}</li>
                  ))}
                </ul>
              </div>

              <div className="case-block">
                <h3>Architectural Blueprint</h3>
                <pre className="code-snippet-box">
                  <code>{project.snippet}</code>
                </pre>
              </div>
            </div>

            <div className="project-live-sandbox">
              <div className="sandbox-card-header">
                <h3>Live Simulation Sandbox</h3>
                <p>Interact with the logic loops developed for this case study.</p>
              </div>
              <div className="interactive-sandbox">
                {project.id === 'gamingstats' && <GamingStatsDemo />}
                {project.id === 'applock' && <AppLockDemo />}
                {project.id === 'busbooking' && <BusBookingDemo />}
                {project.id === 'aurascale' && <AuraScaleDemo />}
              </div>
            </div>
          </div>
        </section>

        <section className="section subpage-actions">
          <a href={project.githubLink} target="_blank" rel="noreferrer" className="button button-primary">
            View Code Repository <Github size={16} />
          </a>
          <button className="button button-outline" onClick={() => setSelectedProjectId(null)}>
            Back to Overview
          </button>
        </section>

        <footer className="footer">
          <div className="footer-container">
            <p>© {new Date().getFullYear()} Soham Vernekar. Systems Architect Portfolio.</p>
            <button className="back-link-btn" onClick={() => setSelectedProjectId(null)}>Back to Home</button>
          </div>
        </footer>
      </div>
    );
  }

  // STANDARD PORTFOLIO HOME VIEW
  return (
    <div className="app-shell">
      {/* Sticky Header */}
      <header className="navbar">
        <div className="nav-container">
          <a href="#hero" className="logo">
            <span className="logo-bracket">&lt;</span>
            Soham
            <span className="logo-bracket"> /&gt;</span>
          </a>
          <nav className="nav-desktop">
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#skills">Ecosystem</a>
            <a href="#projects">Projects</a>
            <a href="#resume">Resume</a>
            <a href="#contact" className="nav-cta">Hire Me</a>
          </nav>
          <button className="nav-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle menu">
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="nav-mobile">
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setMobileMenuOpen(false)}>Services</a>
            <a href="#skills" onClick={() => setMobileMenuOpen(false)}>Ecosystem</a>
            <a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a>
            <a href="#resume" onClick={() => setMobileMenuOpen(false)}>Resume</a>
            <a href="#contact" className="nav-cta" onClick={() => setMobileMenuOpen(false)}>Hire Me</a>
          </div>
        )}
      </header>

      {/* Hero section */}
      <section id="hero" className="hero scroll-offset">
        <div className="hero-copy">
          <div className="badge-wrapper animate-fade-in">
            <span className="eyebrow-badge">
              <Sparkles size={13} className="sparkle-icon" /> Systems Architect
            </span>
          </div>
          <div className="hero-profile-wrapper animate-fade-in">
            <img src={profilePic} alt="Soham Vernekar" className="hero-profile-img" />
          </div>
          <h1 className="hero-title animate-fade-in">
            Soham <br />
            <span className="gradient-text">Vernekar</span>
          </h1>
          <p className="hero-text animate-fade-in">
            Building high-performance software at the level of intent. I specialize in system architectures, 
            biometric API security loops, and real-time state synchronization, coupling human design with AI velocity.
          </p>

          {/* Stats counters */}
          <div className="stats-grid animate-fade-in">
            <div className="stat-card">
              <span className="stat-num">3+</span>
              <span className="stat-lbl">Major Systems</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">{certificationsList.length}</span>
              <span className="stat-lbl">Certifications</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">8+</span>
              <span className="stat-lbl">Core Technologies</span>
            </div>
            <div className="stat-card">
              <span className="stat-num">100%</span>
              <span className="stat-lbl">Transactional Integrity</span>
            </div>
          </div>

          <div className="hero-actions animate-fade-in">
            <a href="#projects" className="button button-primary">
              Explore Case Studies <ArrowRight size={18} className="arrow-icon" />
            </a>
            <div className="social-links">
              <a href="https://github.com/SohamVernekar" target="_blank" rel="noreferrer" className="social-button" aria-label="GitHub">
                <Github size={20} />
              </a>
              <a href="https://www.linkedin.com/in/soham-vernekar-649576400?utm_source=share_via&utm_content=profile&utm_medium=member_android" target="_blank" rel="noreferrer" className="social-button" aria-label="LinkedIn">
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>

        <aside className="hero-panel">
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red"></span>
              <span className="dot dot-yellow"></span>
              <span className="dot dot-green"></span>
            </div>
            <span className="terminal-title">soham@node-developer:~</span>
            <Terminal size={14} className="terminal-icon" />
          </div>
          <div className="terminal-body">
            {terminalLines.map((line, idx) => (
              <div key={idx} className={`terminal-line ${line.type}`}>
                {line.type === 'input' && <span className="prompt-symbol">$ </span>}
                {line.text}
              </div>
            ))}
            <div ref={terminalEndRef}></div>
            {terminalLines.length < 13 && (
              <div className="terminal-cursor-line">
                <span className="prompt-symbol">$ </span>
                <span className="cursor-block"></span>
              </div>
            )}
          </div>
        </aside>
      </section>

      {/* About Section */}
      <section id="about" className="section section-alt scroll-offset">
        <div className="about-layout">
          <div className="section-heading">
            <span className="section-label">Identity</span>
            <h2>Architecting Clean Execution</h2>
            <p>I focus on constructing robust system logic loops, safe multi-client database sync structures, and biometric interfaces.</p>
          </div>
          <div className="about-content">
            <div className="about-card">
              <User size={24} className="about-card-icon" />
              <h3>The Developer</h3>
              <p>
                My background centers on robust full-stack workflows. I write code designed to handle heavy operations, with specific modules handling security validation, local enclaves, and transaction sync algorithms.
              </p>
            </div>
            <div className="about-card">
              <Briefcase size={24} className="about-card-icon" />
              <h3>The Architect</h3>
              <p>
                My design philosophies prioritize concurrency safety, low CPU overhead, and responsive user experiences. I develop applications in modular structures, making deployment, scaling, and verification simple.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section scroll-offset">
        <div className="section-heading">
          <span className="section-label">Expertise</span>
          <h2>Professional Capabilities</h2>
          <p>Key technical services I offer for teams requiring secure systems, real-time sync, and fluid client design.</p>
        </div>
        <div className="services-grid">
          {servicesData.map((service, idx) => (
            <div key={idx} className="service-card">
              <div className="service-icon-wrapper">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Skills Ecosystem Section */}
      <section id="skills" className="section section-alt scroll-offset">
        <div className="section-heading">
          <span className="section-label">Core Capabilities</span>
          <h2>Ecosystem Architecture</h2>
          <p>A categorized blueprint of the software modules, frameworks, and system methodologies I run daily.</p>
        </div>

        <div className="skills-filter-container">
          <div className="skills-tabs">
            {['all', 'frontend', 'backend', 'mobile', 'systems'].map((tab) => (
              <button
                key={tab}
                className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>
        </div>

        <div className="tech-grid">
          {filteredSkills.map((skill, idx) => (
            <div key={idx} className="skill-card">
              <div className="skill-card-glow"></div>
              <div className="skill-card-header">
                <span className={`skill-category-badge badge-${skill.category}`}>
                  {skill.category}
                </span>
                <span className="skill-level">{skill.level}</span>
              </div>
              <h3 className="skill-name">{skill.name}</h3>
              <p className="skill-desc">{skill.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Showcase Section */}
      <section id="projects" className="section scroll-offset">
        <div className="section-heading">
          <span className="section-label">Selected Case Studies</span>
          <h2>Interactive Prototypes</h2>
          <p>Explore full case studies with live sandboxes that represent real-time concurrency, biometric validation layers, and database sync.</p>
        </div>

        <div className="project-grid-row">
          {projectList.map((project) => (
            <article key={project.id} className="project-showcase-card" onClick={() => setSelectedProjectId(project.id)}>
              <div className="showcase-card-header">
                <span className="showcase-duration">{project.duration}</span>
                <h3 className="showcase-title">{project.title}</h3>
                <p className="showcase-subtitle">{project.subtitle}</p>
              </div>
              <p className="showcase-desc">{project.description}</p>
              <div className="showcase-footer">
                <div className="showcase-stack">
                  {project.stack.map((s, i) => (
                    <span key={i} className="showcase-tag">#{s}</span>
                  ))}
                </div>
                <span className="explore-case-link">
                  View Case Study <ArrowRight size={14} />
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Certifications Section */}
      <section id="certifications" className="section section-alt scroll-offset">
        <div className="section-heading">
          <span className="section-label">Credentials</span>
          <h2>Certifications</h2>
          <p>Academic and professional training validating system engineering, database optimizations, and stack mastery.</p>
        </div>
        <div className="certs-grid">
          {certificationsList.map((cert, idx) => (
            <div key={idx} className="cert-card" onClick={() => setSelectedCert(cert)}>
              <div className="cert-img-wrapper">
                <img src={cert.image} alt={cert.title} className="cert-card-img" />
                <div className="cert-card-overlay">
                  <Award className="cert-overlay-icon" size={24} />
                  <span className="cert-overlay-text">View Certificate</span>
                </div>
              </div>
              <div className="cert-info">
                <h3>{cert.title}</h3>
                <p className="cert-issuer">{cert.issuer} • {cert.date}</p>
                <p className="cert-desc">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Certificate Lightbox Modal */}
      {selectedCert && (
        <div className="cert-modal-overlay" onClick={() => setSelectedCert(null)}>
          <div className="cert-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="cert-modal-close" onClick={() => setSelectedCert(null)} aria-label="Close modal">
              <X size={20} />
            </button>
            <div className="cert-modal-body">
              <div className="cert-modal-img-container">
                <img src={selectedCert.image} alt={selectedCert.title} className="cert-modal-img" />
              </div>
              <div className="cert-modal-info">
                <h2>{selectedCert.title}</h2>
                <p className="cert-modal-issuer">{selectedCert.issuer} • {selectedCert.date}</p>
                <p className="cert-modal-desc">{selectedCert.description}</p>
                <a href={selectedCert.image} download={`${selectedCert.title.replace(/\s+/g, '_')}.${getCertExtension(selectedCert.image)}`} className="button button-primary cert-download-btn">
                  Download Certificate <Download size={16} />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Milestones Timeline Section */}
      {timelineData.length > 0 && (
        <section id="timeline" className="section scroll-offset">
          <div className="section-heading">
            <span className="section-label">Milestones</span>
            <h2>Professional Timeline</h2>
            <p>A sequential history of my development career, software projects, and system-level achievements.</p>
          </div>
          <div className="timeline-container">
            {timelineData.map((milestone, idx) => (
              <div key={idx} className="timeline-item">
                <div className="timeline-year">
                  <Calendar size={14} />
                  <span>{milestone.year}</span>
                </div>
                <div className="timeline-content">
                  <h4>{milestone.title}</h4>
                  <span className="timeline-company">{milestone.company}</span>
                  <p>{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Resume Section */}
      <section id="resume" className="section section-alt scroll-offset">
        <div className="section-heading">
          <span className="section-label">Overview</span>
          <h2>Curriculum Vitae</h2>
          <p>View my structural roadmap of experiences, education metrics, and capabilities, or save it locally.</p>
        </div>
        <div className="resume-sheet">
          <div className="resume-header">
            <div>
              <h2>Soham Vernekar</h2>
              <p className="resume-title-text">Systems Architect & Full-Stack Engineer</p>
            </div>
            <a href={resumePDF} download="Soham_Vernekar_Resume.pdf" className="button button-primary download-resume-btn">
              Download Resume PDF <Download size={16} />
            </a>
          </div>
          <hr className="resume-divider" />
          <div className="resume-body-grid">
            <div className="resume-main-col">
              <div className="resume-block">
                <h3>Key Personal Projects</h3>
                <div className="resume-exp-item">
                  <div className="exp-meta">
                    <h4>Gaming Stats Overlay</h4>
                    <span>2026</span>
                  </div>
                  <p className="exp-company">Independent Project (C++ & Flutter)</p>
                  <p>Developed a high-performance in-game overlay for Windows querying low-level APIs (WMI, NVML, DXGI) from a dedicated C++ background thread, achieving 0% CPU overhead.</p>
                </div>
                <div className="resume-exp-item">
                  <div className="exp-meta">
                    <h4>Windows Hello Vault</h4>
                    <span>2025</span>
                  </div>
                  <p className="exp-company">Independent Project (Flutter & Win32 API)</p>
                  <p>Created a process shield utility using Dart FFI to monitor foreground processes, minimize unauthorized app launches asynchronously, and authenticate using Windows Hello enclaves.</p>
                </div>
              </div>
            </div>
            <div className="resume-side-col">
              <div className="resume-block">
                <h3>Education Focus</h3>
                <p><strong>BCA - Bachelor of Computer Application</strong></p>
                <p className="text-muted">Specializing in distributed computing, concurrency, and security protocols.</p>
              </div>
              <div className="resume-block">
                <h3>Core Frameworks</h3>
                <div className="resume-badges">
                  <span className="r-badge">React</span>
                  <span className="r-badge">Node.js</span>
                  <span className="r-badge">Flutter</span>
                  <span className="r-badge">Firebase</span>
                  <span className="r-badge">NoSQL</span>
                  <span className="r-badge">C++</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* GitHub Sync Mock Section */}
      <section id="github" className="section scroll-offset">
        <div className="section-heading">
          <span className="section-label">Open Source</span>
          <h2>GitHub Contributions</h2>
          <p>Repository distribution metrics, stars, and languages actively deployed in my public repositories.</p>
        </div>
        <div className="github-board">
          <div className="github-header">
            <div className="github-user">
              <Github size={24} />
              <div>
                <h4>github.com/SohamVernekar</h4>
                <p>{githubStatsMock.repos} Public Repositories • {githubStatsMock.stars} Stars</p>
              </div>
            </div>
            <div className="github-contribs">
              <span className="contrib-num">{githubStatsMock.contributions}</span>
              <span className="contrib-lbl">Contributions this year</span>
            </div>
          </div>
          <div className="github-langs">
            {githubStatsMock.languages.map((lang, idx) => (
              <div key={idx} className="lang-bar-group">
                <div className="lang-info">
                  <span>{lang.name}</span>
                  <span>{lang.percent}%</span>
                </div>
                <div className="lang-bar-container">
                  <div className="lang-bar" style={{ width: `${lang.percent}%`, backgroundColor: lang.color }}></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section contact-section scroll-offset">
        <div className="contact-grid">
          <div className="contact-info">
            <span className="section-label">Connect</span>
            <h2>Let's build something exceptional.</h2>
            <p className="contact-subtext">
              I am open to architecting rapid MVPs, native system security plugins, or setting up deployment workflows. 
              Let's align your technical intent with clean code execution.
            </p>
            <div className="contact-cards">
              <div className="contact-detail-card">
                <span className="card-label">EMAIL ADDRESS</span>
                <a href="mailto:sohamvernekar12345@gmail.com" className="card-val">sohamvernekar12345@gmail.com</a>
              </div>
              <div className="contact-detail-card">
                <span className="card-label">CURRENT HUB</span>
                <span className="card-val">India (UTC +5:30)</span>
              </div>
            </div>
          </div>

          <div className="contact-form-wrapper">
            <h3>Send a Message</h3>
            {formSubmitted ? (
              <div className="form-success-alert">
                <CheckCircle2 size={24} className="success-icon" />
                <div>
                  <h4>Message Sent Successfully!</h4>
                  <p>Thanks for reaching out, Soham will get back to you shortly.</p>
                </div>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit} noValidate>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formState.name}
                    onChange={handleInputChange}
                    className={formErrors.name ? 'input-error' : ''}
                    placeholder="Jane Doe"
                  />
                  {formErrors.name && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {formErrors.name}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="email">Email Address</label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formState.email}
                    onChange={handleInputChange}
                    className={formErrors.email ? 'input-error' : ''}
                    placeholder="jane@company.com"
                  />
                  {formErrors.email && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {formErrors.email}
                    </span>
                  )}
                </div>

                <div className="form-group">
                  <label htmlFor="message">Project Description / Inquiry</label>
                  <textarea
                    id="message"
                    name="message"
                    rows="4"
                    value={formState.message}
                    onChange={handleInputChange}
                    className={formErrors.message ? 'input-error' : ''}
                    placeholder="Briefly describe the product requirements, stack, or schedule..."
                  ></textarea>
                  {formErrors.message && (
                    <span className="error-message">
                      <AlertCircle size={12} /> {formErrors.message}
                    </span>
                  )}
                </div>

                {formErrors.submit && (
                  <div className="error-message" style={{ marginBottom: '14px', justifyContent: 'center' }}>
                    <AlertCircle size={14} /> {formErrors.submit}
                  </div>
                )}

                <button type="submit" className="button button-primary submit-btn" disabled={formSubmitting}>
                  {formSubmitting ? (
                    <>
                      <RefreshCw className="spinner" size={18} /> Processing...
                    </>
                  ) : (
                    <>
                      Transmit Intent <Send size={16} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <p>© {new Date().getFullYear()} Soham Vernekar. Powered by intent-first loops.</p>
          <div className="footer-links">
            <a href="#about">About</a>
            <span className="footer-divider">•</span>
            <a href="#services">Services</a>
            <span className="footer-divider">•</span>
            <a href="#skills">Ecosystem</a>
            <span className="footer-divider">•</span>
            <a href="#projects">Projects</a>
            <span className="footer-divider">•</span>
            <a href="#resume">Resume</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

// ----------------------------------------------------
// SUBCOMPONENTS: INTERACTIVE SIMULATION WIDGETS
// ----------------------------------------------------

// 1. GamingStats Demo: Native Telemetry Overlay & GUI Settings Simulation
function GamingStatsDemo() {
  const [cpu, setCpu] = useState(24.5);
  const [cpuTemp, setCpuTemp] = useState(65.0);
  const [gpu, setGpu] = useState(72.1);
  const [gpuTemp, setGpuTemp] = useState(68.0);
  const [ram, setRam] = useState(8.2);
  const [vram, setVram] = useState(4.1);
  const [fps, setFps] = useState(120);
  
  const [fontSize, setFontSize] = useState(13);
  const [opacity, setOpacity] = useState(90);
  const [ghostMode, setGhostMode] = useState(false);
  const [logs, setLogs] = useState([]);
  const [tickCount, setTickCount] = useState(0);

  // Background Telemetry Simulation Ticker (runs every 1.5 seconds)
  useEffect(() => {
    const timer = setInterval(() => {
      // Simulate slight fluctuations in stats
      setCpu(prev => Math.max(5, Math.min(99, +(prev + (Math.random() * 8 - 4)).toFixed(1))));
      setCpuTemp(prev => Math.max(40, Math.min(90, +(prev + (Math.random() * 2 - 1)).toFixed(1))));
      setGpu(prev => Math.max(10, Math.min(100, +(prev + (Math.random() * 10 - 5)).toFixed(1))));
      setGpuTemp(prev => Math.max(45, Math.min(85, +(prev + (Math.random() * 2 - 1)).toFixed(1))));
      setRam(prev => Math.max(4.0, Math.min(15.5, +(prev + (Math.random() * 0.4 - 0.2)).toFixed(2))));
      setVram(prev => Math.max(2.0, Math.min(7.8, +(prev + (Math.random() * 0.2 - 0.1)).toFixed(2))));
      setFps(prev => Math.max(45, Math.min(165, Math.round(prev + (Math.random() * 10 - 5)))));
      
      setTickCount(t => t + 1);
    }, 1500);

    return () => clearInterval(timer);
  }, []);

  // Update MethodChannel logs whenever stats fluctuate
  useEffect(() => {
    if (tickCount === 0) return;
    const timestamp = (tickCount * 1.5).toFixed(1);
    const newLog = `[${timestamp}s] Sync: cpu:${cpu}%, gpu:${gpu}%, fps:${fps} (0% UI Thread lock)`;
    setLogs(prev => [newLog, ...prev.slice(0, 9)]);
  }, [tickCount]);

  return (
    <div className="simulation-box sandbox-gamingstats">
      <div className="sim-header">
        <span className="sim-badge badge-green">C++ Native Telemetry Loop</span>
        <span className="status-pill unlocked">
          <Sparkles size={12} className="spinner" style={{ animationDuration: '3s' }} /> ACTIVE (1s Ticker)
        </span>
      </div>

      <div className="gaming-layout-wrapper">
        {/* Mock Screen Rendering */}
        <div 
          className={`telemetry-overlay-widget ${ghostMode ? 'ghost-active' : ''}`}
          style={{
            backgroundColor: `rgba(5, 7, 14, ${opacity / 100})`,
            fontSize: `${fontSize}px`
          }}
        >
          {ghostMode && (
            <div style={{ position: 'absolute', top: '4px', right: '8px', fontSize: '0.65rem', color: 'var(--accent-cyan)', fontWeight: 'bold' }}>
              GHOST MODE ACTIVE
            </div>
          )}
          <div className="telemetry-grid">
            <div className="telemetry-item">
              <div className="telemetry-label">
                <span>CPU UTIL</span>
                <span className="telemetry-val cyan">{cpu}%</span>
              </div>
              <div className="telemetry-bar-container">
                <div className="telemetry-bar-fill cyan" style={{ width: `${cpu}%` }}></div>
              </div>
            </div>
            <div className="telemetry-item">
              <div className="telemetry-label">
                <span>CPU TEMP</span>
                <span className="telemetry-val red">{cpuTemp}°C</span>
              </div>
            </div>
            <div className="telemetry-item">
              <div className="telemetry-label">
                <span>GPU UTIL</span>
                <span className="telemetry-val purple">{gpu}%</span>
              </div>
              <div className="telemetry-bar-container">
                <div className="telemetry-bar-fill purple" style={{ width: `${gpu}%` }}></div>
              </div>
            </div>
            <div className="telemetry-item">
              <div className="telemetry-label">
                <span>GPU TEMP</span>
                <span className="telemetry-val red">{gpuTemp}°C</span>
              </div>
            </div>
            <div className="telemetry-item">
              <div className="telemetry-label">
                <span>RAM USED</span>
                <span className="telemetry-val green">{ram} / 16.0 GB</span>
              </div>
              <div className="telemetry-bar-container">
                <div className="telemetry-bar-fill green" style={{ width: `${(ram / 16) * 100}%` }}></div>
              </div>
            </div>
            <div className="telemetry-item">
              <div className="telemetry-label">
                <span>VRAM USED</span>
                <span className="telemetry-val green">{vram} / 8.0 GB</span>
              </div>
              <div className="telemetry-bar-container">
                <div className="telemetry-bar-fill green" style={{ width: `${(vram / 8) * 100}%` }}></div>
              </div>
            </div>
            <div className="telemetry-item" style={{ gridColumn: 'span 2' }}>
              <div className="telemetry-label" style={{ borderTop: '1px dashed var(--border)', paddingTop: '8px', marginTop: '4px' }}>
                <span>RENDER RATE</span>
                <span className="telemetry-val cyan" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>{fps} FPS</span>
              </div>
            </div>
          </div>
        </div>

        {/* Dashboard Control Panel */}
        <div className="gaming-settings-panel">
          <div className="setting-row">
            <label>
              <span>Font Size</span>
              <span>{fontSize}px</span>
            </label>
            <input 
              type="range" 
              min="10" 
              max="20" 
              value={fontSize} 
              onChange={(e) => setFontSize(parseInt(e.target.value))} 
              className="setting-slider" 
            />
          </div>

          <div className="setting-row">
            <label>
              <span>Bg Opacity</span>
              <span>{opacity}%</span>
            </label>
            <input 
              type="range" 
              min="20" 
              max="100" 
              value={opacity} 
              onChange={(e) => setOpacity(parseInt(e.target.value))} 
              className="setting-slider" 
            />
          </div>

          <button 
            className={`toggle-ghost-btn ${ghostMode ? 'active' : 'inactive'}`}
            onClick={() => setGhostMode(!ghostMode)}
          >
            {ghostMode ? 'Unlock (Disable Click-Through)' : 'Lock Overlay (Ghost Mode)'}
          </button>
        </div>
      </div>

      <div className="sim-console mini-console">
        {logs.length === 0 ? (
          <span className="console-placeholder">Waiting for native MethodChannel tick...</span>
        ) : (
          logs.slice(0, 3).map((log, idx) => (
            <div key={idx} className="console-log-line">{log}</div>
          ))
        )}
      </div>
    </div>
  );
}

// 2. Windows Hello Vault Demo: Process Shield & Biometric Interception
function AppLockDemo() {
  const [apps, setApps] = useState([
    { name: 'Notepad.exe', icon: '📝', protected: true, status: 'Stopped' },
    { name: 'Chrome.exe', icon: '🌐', protected: false, status: 'Stopped' },
    { name: 'Discord.exe', icon: '💬', protected: true, status: 'Stopped' },
    { name: 'Cyberpunk.exe', icon: '🎮', protected: false, status: 'Stopped' }
  ]);
  const [activeOverlayApp, setActiveOverlayApp] = useState(null);
  const [lockState, setLockState] = useState('locked'); // idle, scanning, unlocked
  const [logs, setLogs] = useState([]);
  const [isProcessingLaunch, setIsProcessingLaunch] = useState(false);

  const toggleProtection = (idx, e) => {
    e.stopPropagation();
    setApps(prev => prev.map((app, i) => i === idx ? { ...app, protected: !app.protected } : app));
  };

  const simulateLaunch = (app) => {
    if (isProcessingLaunch || activeOverlayApp) return;
    setIsProcessingLaunch(true);
    const pid = Math.floor(Math.random() * 8000) + 1000;
    
    // Log process detection
    setLogs([`[0.0s] Win32 process watcher detected active window: ${app.name} (PID: ${pid})`]);

    setTimeout(() => {
      if (app.protected) {
        setLogs(prev => [
          ...prev, 
          `[0.2s] Security trigger: ${app.name} matches protection blocklist.`,
          `[0.3s] Hook call: ShowWindowAsync(HWND, SW_MINIMIZE) dispatched. App minimized.`,
          `[0.4s] Lock shield engaged: SetForegroundWindow(VaultHWND). Biometric loop active.`
        ]);
        setActiveOverlayApp(app);
        setLockState('locked');
        setIsProcessingLaunch(false);
      } else {
        setLogs(prev => [
          ...prev,
          `[0.2s] Security check: ${app.name} is unprotected. Bypass active.`,
          `[0.3s] Launch allowed. Window handle focus delegated.`
        ]);
        setApps(prev => prev.map(a => a.name === app.name ? { ...a, status: 'Running (Restored)' } : a));
        setIsProcessingLaunch(false);
        // Automatically stop the app after 3 seconds
        setTimeout(() => {
          setApps(prev => prev.map(a => a.name === app.name ? { ...a, status: 'Stopped' } : a));
        }, 3000);
      }
    }, 800);
  };

  const handleBiometricAuth = () => {
    if (lockState === 'scanning') return;
    setLockState('scanning');
    setLogs(prev => [...prev, `[Biometric] Local Auth Service: Prompting Windows Hello UI.`]);

    setTimeout(() => {
      setLogs(prev => [...prev, `[Biometric] TPM Hardware Enclave: Comparing biometric hash template...`]);
    }, 900);

    setTimeout(() => {
      setLockState('unlocked');
      setLogs(prev => [
        ...prev,
        `[Biometric] Match verified. Windows Hello credential accepted.`,
        `[Restoration] Hook call: ShowWindowAsync(targetHWND, SW_RESTORE) dispatched.`,
        `[Restoration] Handover: SetForegroundWindow(targetHWND). Access restored.`
      ]);
      
      // Complete auth
      setTimeout(() => {
        setApps(prev => prev.map(a => a.name === activeOverlayApp.name ? { ...a, status: 'Running (Restored)' } : a));
        setActiveOverlayApp(null);
        setLockState('locked');
        
        // Stop app after 3 seconds
        const targetName = activeOverlayApp.name;
        setTimeout(() => {
          setApps(prev => prev.map(a => a.name === targetName ? { ...a, status: 'Stopped' } : a));
        }, 3000);
      }, 800);
    }, 1800);
  };

  return (
    <div className="simulation-box sandbox-applock" style={{ position: 'relative' }}>
      {/* Secure Auth Overlay */}
      {activeOverlayApp && (
        <div className="applock-secure-overlay">
          <div className="secure-overlay-content">
            <div className="target-app-banner">
              <span>{activeOverlayApp.icon}</span>
              <span>Access restricted to {activeOverlayApp.name}</span>
            </div>
            <div className="vault-lock-header">
              <h3>Windows Hello Vault</h3>
              <p>Verify your biometric credentials to resume the application.</p>
            </div>
            
            <button 
              className={`fingerprint-sensor ${lockState}`} 
              onClick={handleBiometricAuth}
              disabled={lockState === 'unlocked'}
              aria-label="Scan fingerprint"
            >
              <div className="sensor-rings"></div>
              <Fingerprint size={40} className="fingerprint-icon" />
            </button>

            <span className={`status-pill ${lockState}`}>
              {lockState === 'locked' && <><Lock size={12} /> SECURED</>}
              {lockState === 'scanning' && <><RefreshCw size={12} className="spinner" /> VERIFYING...</>}
              {lockState === 'unlocked' && <><Unlock size={12} /> RESTORED</>}
            </span>
          </div>
        </div>
      )}

      {/* Main Dashboard Panel */}
      <div className="sim-header">
        <span className="sim-badge badge-purple">Windows Hello Vault Dashboard</span>
        <span className="status-pill locked">
          <Fingerprint size={12} /> Hook Ticker Active (900ms)
        </span>
      </div>

      <div className="applock-dashboard">
        <div className="applock-apps-grid">
          {apps.map((app, idx) => (
            <div 
              key={idx} 
              className={`applock-app-card ${app.protected ? 'protected' : ''}`}
              onClick={() => simulateLaunch(app)}
              title={`Simulate launch of ${app.name}`}
            >
              <span className="applock-app-icon">{app.icon}</span>
              <span className="applock-app-name">{app.name}</span>
              <span className={`applock-app-status ${app.status.includes('Running') ? 'unlocked' : 'locked'}`}>
                {app.status}
              </span>
              <button 
                className="sim-btn sim-btn-primary" 
                style={{
                  fontSize: '0.68rem',
                  padding: '3px 8px',
                  backgroundColor: app.protected ? 'var(--accent-purple)' : 'var(--bg-card)',
                  border: '1px solid var(--border)',
                  color: app.protected ? '#fff' : 'var(--text-secondary)'
                }}
                onClick={(e) => toggleProtection(idx, e)}
              >
                {app.protected ? 'Shield On' : 'Shield Off'}
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="sim-console mini-console" style={{ minHeight: '80px' }}>
        {logs.length === 0 ? (
          <span className="console-placeholder">Click any application card above to simulate process launch...</span>
        ) : (
          logs.slice(-3).map((log, idx) => (
            <div key={idx} className="console-log-line">{log}</div>
          ))
        )}
      </div>
    </div>
  );
}

// 3. Cross-Platform Bus Booking Demo: Real-time Concurrency Seat Grid
function BusBookingDemo() {
  const [activeDeck, setActiveDeck] = useState('lower'); // lower, upper
  const [selectedLower, setSelectedLower] = useState([]);
  const [selectedUpper, setSelectedUpper] = useState([]);
  const [bookingState, setBookingState] = useState('idle'); // idle, processing, booked
  const [logs, setLogs] = useState([]);

  // Mock occupied seat arrays
  const occupiedLower = [1, 4, 6, 9];
  const occupiedUpper = [2, 5];

  const lowerSeatsCount = 12;
  const upperSeatsCount = 6;

  const toggleLowerSeat = (idx) => {
    if (bookingState === 'booked' || occupiedLower.includes(idx)) return;
    if (selectedLower.includes(idx)) {
      setSelectedLower(prev => prev.filter(i => i !== idx));
      setLogs(prev => [`[Client] Deselected Lower Seat L-${idx + 1}`, ...prev.slice(0, 5)]);
    } else {
      setSelectedLower(prev => [...prev, idx]);
      setLogs(prev => [`[Client] Selected Lower Seat L-${idx + 1} (Requesting lock...)`, ...prev.slice(0, 5)]);
    }
  };

  const toggleUpperSeat = (idx) => {
    if (bookingState === 'booked' || occupiedUpper.includes(idx)) return;
    if (selectedUpper.includes(idx)) {
      setSelectedUpper(prev => prev.filter(i => i !== idx));
      setLogs(prev => [`[Client] Deselected Upper Sleeper U-${idx + 1}`, ...prev.slice(0, 5)]);
    } else {
      setSelectedUpper(prev => [...prev, idx]);
      setLogs(prev => [`[Client] Selected Upper Sleeper U-${idx + 1} (Requesting lock...)`, ...prev.slice(0, 5)]);
    }
  };

  const handleBooking = () => {
    if (selectedLower.length === 0 && selectedUpper.length === 0) return;
    setBookingState('processing');

    const selectedLabelLower = selectedLower.map(i => `L-${i + 1}`);
    const selectedLabelUpper = selectedUpper.map(i => `U-${i + 1}`);
    const allSelected = [...selectedLabelLower, ...selectedLabelUpper].join(', ');

    setLogs(prev => [
      `[Firestore] Starting Firebase Transaction for seats [${allSelected}]...`,
      `[Firestore] Verifying atomic documents states to prevent race conditions...`,
      ...prev
    ]);

    setTimeout(() => {
      setLogs(prev => [
        `[Firestore] Lock check passed. Applying transaction update batch.`,
        `[Firestore] Transaction committed successfully. Status: OCCUPIED.`,
        ...prev
      ]);
      setBookingState('booked');
    }, 1800);
  };

  const handleReset = () => {
    setSelectedLower([]);
    setSelectedUpper([]);
    setBookingState('idle');
    setLogs([]);
  };

  const lowerPrice = 350;
  const upperPrice = 600;
  const totalPrice = selectedLower.length * lowerPrice + selectedUpper.length * upperPrice;
  const totalSelectedCount = selectedLower.length + selectedUpper.length;

  return (
    <div className="simulation-box sandbox-bus">
      <div className="sim-header">
        <span className="sim-badge badge-cyan">Firestore Seat Concurrency Loop</span>
        {bookingState === 'booked' && (
          <button className="sim-btn sim-btn-icon" onClick={handleReset} aria-label="Reset booking">
            <RefreshCw size={14} />
          </button>
        )}
      </div>

      <div className="bus-booking-interface">
        <div className="bus-layout">
          {/* Deck tabs */}
          <div className="bus-deck-tabs">
            <button 
              className={`deck-tab-btn ${activeDeck === 'lower' ? 'active' : ''}`}
              onClick={() => setActiveDeck('lower')}
              disabled={bookingState === 'processing'}
            >
              Lower Deck (Seater)
            </button>
            <button 
              className={`deck-tab-btn ${activeDeck === 'upper' ? 'active' : ''}`}
              onClick={() => setActiveDeck('upper')}
              disabled={bookingState === 'processing'}
            >
              Upper Deck (Sleeper)
            </button>
          </div>

          <div className="driver-cabin">Driver Side</div>

          <div className="bus-seat-grid-scroller">
            {activeDeck === 'lower' ? (
              <div className="seats-grid-4x2" style={{ gridTemplateColumns: 'repeat(3, 1fr)' }}>
                {Array.from({ length: lowerSeatsCount }).map((_, idx) => {
                  const isOccupied = occupiedLower.includes(idx);
                  const isSelected = selectedLower.includes(idx);
                  let seatClass = 'seat';
                  if (isOccupied) seatClass += ' occupied';
                  else if (isSelected) seatClass += ' selected';
                  if (bookingState === 'booked') seatClass += ' disabled';

                  return (
                    <button
                      key={idx}
                      className={seatClass}
                      onClick={() => toggleLowerSeat(idx)}
                      disabled={isOccupied || bookingState === 'processing' || bookingState === 'booked'}
                      title={`Lower Seat L-${idx + 1}`}
                    >
                      L-{idx + 1}
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="seats-grid-4x2" style={{ gridTemplateColumns: 'repeat(2, 1fr)' }}>
                {Array.from({ length: upperSeatsCount }).map((_, idx) => {
                  const isOccupied = occupiedUpper.includes(idx);
                  const isSelected = selectedUpper.includes(idx);
                  let seatClass = 'seat sleeper-seat';
                  if (isOccupied) seatClass += ' occupied';
                  else if (isSelected) seatClass += ' selected';
                  if (bookingState === 'booked') seatClass += ' disabled';

                  return (
                    <button
                      key={idx}
                      className={seatClass}
                      onClick={() => toggleUpperSeat(idx)}
                      disabled={isOccupied || bookingState === 'processing' || bookingState === 'booked'}
                      title={`Upper Sleeper U-${idx + 1}`}
                    >
                      U-{idx + 1}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="seat-legend">
            <div className="legend-item">
              <span className="legend-dot available"></span>
              <span>Available</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot selected"></span>
              <span>Selected</span>
            </div>
            <div className="legend-item">
              <span className="legend-dot occupied"></span>
              <span>Booked</span>
            </div>
          </div>
        </div>

        <div className="booking-summary">
          <div className="summary-row">
            <span>Selected Seats:</span>
            <span className="val" style={{ fontSize: '0.8rem' }}>
              {[
                ...selectedLower.map(i => `L-${i + 1}`),
                ...selectedUpper.map(i => `U-${i + 1}`)
              ].join(', ') || 'None'}
            </span>
          </div>
          <div className="summary-row">
            <span>Subtotal ({totalSelectedCount} seats):</span>
            <span className="val text-green">₹{totalPrice}</span>
          </div>

          <button
            className="sim-btn sim-btn-primary full-width"
            onClick={handleBooking}
            disabled={totalSelectedCount === 0 || bookingState !== 'idle'}
          >
            {bookingState === 'idle' && `Proceed to Booking`}
            {bookingState === 'processing' && 'Invoking Firestore Transaction...'}
            {bookingState === 'booked' && 'Seats Locked Successfully!'}
          </button>

          <div className="sim-console mini-console" style={{ minHeight: '80px' }}>
            {logs.length === 0 ? (
              <span className="console-placeholder">Awaiting seat grid interaction...</span>
            ) : (
              logs.slice(0, 3).map((log, idx) => (
                <div key={idx} className="console-log-line">{log}</div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// 4. AuraScale Demo: AI Upscaler & Before/After Comparison Slider
function AuraScaleDemo() {
  const [imageType, setImageType] = useState('portrait'); // portrait, scenic
  const [fidelity, setFidelity] = useState(0.6);
  const [faceUpsample, setFaceUpsample] = useState(true);
  const [backgroundEnhance, setBackgroundEnhance] = useState(true);
  const [upscaleFactor, setUpscaleFactor] = useState(2);
  
  const [status, setStatus] = useState('idle'); // idle, processing, done
  const [progressLogs, setProgressLogs] = useState([]);
  const [sliderPos, setSliderPos] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef(null);

  const activeImage = imageType === 'portrait' ? portraitDemo : scenicDemo;

  const runUpscaleSimulation = () => {
    setStatus('processing');
    setProgressLogs([]);
    setSliderPos(50);

    const steps = [
      { delay: 0, text: '[Client] Reading local file buffer... OK' },
      { delay: 600, text: `[Client] Resizing bounds check: 2.1MP (OK - under 3.5MP limit)` },
      { delay: 1300, text: `[Backend] Dispatching job. Primary mirror: sczhou/CodeFormer...` },
      { delay: 2200, text: `[Backend] Warning: Mirror 1 sleeping. Rotating to leonelhs/CodeFormer...` },
      { delay: 3000, text: `[Model] Target: leonelhs/CodeFormer. Loading weights (fidelity = ${fidelity})...` },
      { delay: 3800, text: `[Model] Super-resolution running via Real-ESRGAN (scale = ${upscaleFactor}x)...` },
      { delay: 4600, text: `[Success] Image enhanced and proxy pipe complete. Returning URL payload.` }
    ];

    steps.forEach((step) => {
      setTimeout(() => {
        setProgressLogs((prev) => [...prev, step.text]);
        if (step.text.includes('Success')) {
          setStatus('done');
        }
      }, step.delay);
    });
  };

  const handleMove = (clientX) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPos(position);
  };

  const handleTouchMove = (e) => {
    if (!isDragging) return;
    if (e.touches && e.touches[0]) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  useEffect(() => {
    const handleMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      window.addEventListener('mouseup', handleMouseUp);
      window.addEventListener('touchend', handleMouseUp);
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('touchmove', handleTouchMove);
    }

    return () => {
      window.removeEventListener('mouseup', handleMouseUp);
      window.removeEventListener('touchend', handleMouseUp);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
    };
  }, [isDragging]);

  const handleReset = () => {
    setStatus('idle');
    setProgressLogs([]);
  };

  return (
    <div className="simulation-box sandbox-aurascale">
      <div className="sim-header">
        <span className="sim-badge badge-purple">CodeFormer & Real-ESRGAN Workspace</span>
        {status === 'done' && (
          <button className="sim-btn sim-btn-icon" onClick={handleReset} aria-label="Reset workspace">
            <RefreshCw size={14} />
          </button>
        )}
      </div>

      {status === 'idle' && (
        <div className="aurascale-setup">
          <div className="aurascale-grid">
            {/* Left Column: Controls */}
            <div className="aurascale-controls-col">
              <div className="setting-row">
                <label>Select Sample Image</label>
                <div className="sample-select-row">
                  <button 
                    className={`sample-btn ${imageType === 'portrait' ? 'active' : ''}`}
                    onClick={() => setImageType('portrait')}
                  >
                    Portrait Sample
                  </button>
                  <button 
                    className={`sample-btn ${imageType === 'scenic' ? 'active' : ''}`}
                    onClick={() => setImageType('scenic')}
                  >
                    Scenic Texture
                  </button>
                </div>
              </div>

              <div className="setting-row">
                <label>
                  <span>CodeFormer Fidelity</span>
                  <span>{fidelity.toFixed(1)}</span>
                </label>
                <input 
                  type="range" 
                  min="0.0" 
                  max="1.0" 
                  step="0.1"
                  value={fidelity} 
                  onChange={(e) => setFidelity(parseFloat(e.target.value))} 
                  className="setting-slider" 
                />
                <span className="setting-help">Lower = Sharper features, Higher = Preserves original identity</span>
              </div>

              <div className="setting-row inline-checks">
                <label className="checkbox-container">
                  <input 
                    type="checkbox" 
                    checked={faceUpsample} 
                    onChange={(e) => setFaceUpsample(e.target.checked)} 
                  />
                  <span>Face Upsample</span>
                </label>
                <label className="checkbox-container">
                  <input 
                    type="checkbox" 
                    checked={backgroundEnhance} 
                    onChange={(e) => setBackgroundEnhance(e.target.checked)} 
                  />
                  <span>Background Enhance</span>
                </label>
              </div>

              <div className="setting-row">
                <label>Upscale Factor</label>
                <div className="sample-select-row">
                  {[2, 4, 8].map((factor) => (
                    <button 
                      key={factor}
                      className={`sample-btn ${upscaleFactor === factor ? 'active' : ''}`}
                      onClick={() => setUpscaleFactor(factor)}
                    >
                      {factor}x
                  </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Preview Image */}
            <div className="aurascale-preview-col">
              <div className="aurascale-preview-container">
                <span className="preview-badge">INPUT PREVIEW (BLURRY)</span>
                <img 
                  src={activeImage} 
                  alt="Input Preview" 
                  className="preview-img" 
                  style={{ filter: `blur(${8 - fidelity * 6}px) contrast(0.9) saturate(0.95)` }}
                />
              </div>
            </div>
          </div>

          <button className="sim-btn sim-btn-primary full-width" onClick={runUpscaleSimulation}>
            Run AI Upscale Engine
          </button>
        </div>
      )}

      {status === 'processing' && (
        <div className="aurascale-processing">
          <div className="processing-indicator">
            <RefreshCw className="spinner text-purple" size={32} />
            <p>Running inference models...</p>
          </div>
          <div className="sim-console mini-console active-console">
            {progressLogs.map((log, idx) => (
              <div key={idx} className="console-log-line">{log}</div>
            ))}
          </div>
        </div>
      )}

      {status === 'done' && (
        <div className="aurascale-workspace">
          {/* Comparison Slider Frame */}
          <div 
            ref={containerRef}
            onMouseDown={() => setIsDragging(true)}
            onTouchStart={() => setIsDragging(true)}
            className="aurascale-slider-container"
          >
            {/* After (Sharp Image) */}
            <img 
              src={activeImage} 
              alt="AI Restored Output" 
              className="slider-img after-img"
              draggable="false"
            />

            {/* Before (Clipped Blurry Image) */}
            <div 
              className="slider-before-clipper"
              style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
            >
              <img 
                src={activeImage} 
                alt="Original Blurry Input" 
                className="slider-img before-img"
                style={{ 
                  filter: `blur(${8 - fidelity * 6}px) contrast(0.9) saturate(0.95)`
                }}
                draggable="false"
              />
            </div>

            {/* Labels */}
            <span className="slider-label label-before">Before (Blurry)</span>
            <span className="slider-label label-after">After (Enhanced)</span>

            {/* Divider curtain line */}
            <div 
              className="slider-curtain-divider"
              style={{ left: `${sliderPos}%` }}
            >
              <div className="slider-curtain-handle">
                <ChevronLeft size={10} />
                <ChevronRight size={10} />
              </div>
            </div>
          </div>

          {/* Details footer */}
          <div className="aurascale-details-grid">
            <div className="detail-item">
              <span className="lbl">MODELS</span>
              <span className="val">CodeFormer + Real-ESRGAN</span>
            </div>
            <div className="detail-item">
              <span className="lbl">FIDELITY</span>
              <span className="val">{fidelity.toFixed(1)}</span>
            </div>
            <div className="detail-item">
              <span className="lbl">SCALE</span>
              <span className="val">{upscaleFactor}x Upscaled</span>
            </div>
            <div className="detail-item">
              <span className="lbl">INFERENCE</span>
              <span className="val">4.6s (Failover mirror)</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

