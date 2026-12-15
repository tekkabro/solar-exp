const STORAGE_KEY = 'space_exploration_xml_v1';

// Space-themed SVG artwork banners for mission cards and details header
const SPACE_THEMES = [
  {
    label: 'Lunar Orbit & Surface',
    bg: 'radial-gradient(circle at 75% 35%, #cbd5e1 0%, #64748b 22%, #1e293b 52%, #050814 90%)'
  },
  {
    label: 'Martian EDL & Rover',
    bg: 'radial-gradient(circle at 72% 38%, #fb923c 0%, #c2410c 26%, #431407 58%, #050814 92%)'
  },
  {
    label: 'Deep Space Telemetry',
    bg: 'radial-gradient(circle at 30% 35%, #38bdf8 0%, #1d4ed8 28%, #0f172a 62%, #050814 92%)'
  },
  {
    label: 'Planetary Exploration',
    bg: 'radial-gradient(circle at 70% 30%, #a78bfa 0%, #4338ca 28%, #1e1b4b 60%, #050814 92%)'
  }
];

// Initial XML Document containing PlayCanvas projects and 7 group members
const DEFAULT_XML = `<?xml version="1.0" encoding="UTF-8"?>
<spaceExploration>
  <projects>
    <project id="proj-1" theme="0">
      <title>Luna Eclipse</title>
      <description>Step into outer space and experience a Total Lunar Eclipse in interactive 360° Virtual Reality. Designed to help learners visualize orbital alignment and planetary shadows in three dimensions, this simulation lets you observe the Moon passing through Earth’s shadow from both outer space and Earth’s night-side surface.
The Science Behind a Lunar Eclipse (Sun → Earth → Moon)
A lunar eclipse takes place during a Full Moon when Earth moves directly between the Sun and the Moon, blocking direct sunlight and casting Earth’s giant shadow across the lunar surface. Unlike a solar eclipse—which can only be seen along a narrow path on Earth—a lunar eclipse is visible to everyone on the night side of Earth at the same time. Because Earth is four times wider than the Moon, Earth’s shadow is large enough to cover the entire Moon at once as it travels through space.
In real life, the Moon does not disappear completely during totality. Instead, Earth’s atmosphere filters out blue light and bends red and orange wavelengths of sunlight into Earth’s shadow—the same effect that creates red sunsets—often giving the eclipsed Moon a deep copper-red "Blood Moon" glow. Because the Moon’s orbit is tilted by 5.14°, a lunar eclipse only happens when a Full Moon aligns closely with Earth’s orbital plane.
How to Control the VR Experience
The lunar eclipse loops automatically so you can observe the Moon entering and exiting Earth’s shadow repeatedly. Power on your VR Park Bluetooth controller in Gamepad Mode (@ + C) and use the buttons below  to switch perspectives at any time:
• Button B (Space Overview): Watch from the side in space as the Full Moon travels directly into Earth’s dark shadow cone.
• Button D (Earth Night-Side View): Stand on Earth’s night-side surface and watch Earth’s shadow gradually creep across the Moon.
• Headset Tracking: Look around freely in 360° throughout the demonstration.</description>
      <link>https://launch.playcanvas.com/2704828?debug=true</link>
    </project>
    <project id="proj-2" theme="1">
      <title>Solar Eclipse</title>
      <description>Step into the heart of our cosmic neighborhood and explore how the planets orbit the Sun in interactive 360° Virtual Reality. Designed to help learners visualize orbital mechanics, planetary speeds, and three-dimensional tilts, this simulation brings the entire Solar System—from Mercury to Neptune and dwarf planet Pluto—right in front of you in a comfortable, easy-to-observe VR scale.
The Science Behind Planetary Orbits
About 4.5 billion years ago, our Solar System formed from a giant, spinning cloud of gas and dust that flattened into a disk around the young Sun. Because the planets formed inside this disk, all eight major planets orbit the Sun in the same direction and nearly along the same flat plane (known as the ecliptic plane), with only slight orbital tilts—such as Mercury at 7.0° and Venus at 3.39°. In contrast, distant dwarf planets like Pluto orbit at a steep 17.2° inclination, cutting noticeably above and below the main planetary disk.
As you watch the planets revolve, you can clearly compare their orbital speeds and axial rotations:
• Inner vs. Outer Speeds: Planets closer to the Sun experience stronger gravity and move much faster along their paths—with Mercury racing around the Sun—while outer giants like Jupiter, Saturn, Uranus, and Neptune travel at a slower, majestic pace.
• Axial Tilts &amp; Retrograde Spin: Each planet spins on its own tilted axis—from Earth’s 23.4° tilt to Uranus rolling nearly on its side at 97.8°—while Venus and Uranus spin backward (retrograde) compared to the other planets.
How to Explore the VR Experience
Simply put on your VR headset and look around freely in full 360°. The simulation runs continuously at a clear, easy-to-follow pace so you can observe the tilted orbital planes, compare the revolution speeds of inner and outer planets, and watch each planet rotate on its own axis from any angle.</description>
      <link>https://launch.playcanvas.com/2704267?debug=true</link>
    </project>
    <project id="proj-3" theme="2">
      <title>Solar system</title>
      <description>Step into the heart of our cosmic neighborhood and explore how the planets orbit the Sun in interactive 360° Virtual Reality. Designed to help learners visualize orbital mechanics, planetary speeds, and three-dimensional tilts, this simulation brings the entire Solar System—from Mercury to Neptune and dwarf planet Pluto—right in front of you in a comfortable, easy-to-observe VR scale.
The Science Behind Planetary Orbits
About 4.5 billion years ago, our Solar System formed from a giant, spinning cloud of gas and dust that flattened into a disk around the young Sun. Because the planets formed inside this disk, all eight major planets orbit the Sun in the same direction and nearly along the same flat plane (known as the ecliptic plane), with only slight orbital tilts—such as Mercury at 7.0° and Venus at 3.39°. In contrast, distant dwarf planets like Pluto orbit at a steep 17.2° inclination, cutting noticeably above and below the main planetary disk.
As you watch the planets revolve, you can clearly compare their orbital speeds and axial rotations:
• Inner vs. Outer Speeds: Planets closer to the Sun experience stronger gravity and move much faster along their paths—with Mercury racing around the Sun—while outer giants like Jupiter, Saturn, Uranus, and Neptune travel at a slower, majestic pace.
• Axial Tilts &amp; Retrograde Spin: Each planet spins on its own tilted axis—from Earth’s 23.4° tilt to Uranus rolling nearly on its side at 97.8°—while Venus and Uranus spin backward (retrograde) compared to the other planets.
How to Explore the VR Experience
Simply put on your VR headset and look around freely in full 360°. The simulation runs continuously at a clear, easy-to-follow pace so you can observe the tilted orbital planes, compare the revolution speeds of inner and outer planets, and watch each planet rotate on its own axis from any angle.</description>
      <link>https://launch.playcanvas.com/2653171?debug=true</link>
    </project>
    <project id="proj-4" theme="3">
      <title>Geo Stationary satellite demonstration</title>
      <description>Discover how geostationary satellites stay locked over a single spot on Earth in this interactive VR simulation. In reality, these satellites orbit high above the equator, taking exactly 24 hours to circle the planet. Because their orbital speed and direction match Earth’s rotation, they remain in perfect sync with the ground below—making them vital for weather tracking, global communications, and television broadcasting. (Note: Distances and scales in this simulation are adjusted for clear visual demonstration.)
Use your controller to observe this orbital balance firsthand. Press A, B, C, or D at any time to switch between two modes:
• Geostationary Mode: The satellite’s orbital speed matches Earth’s spin, keeping it fixed above the exact same location with no relative movement.
• Normal Orbit Mode: The satellite orbits at a different speed, showing how it continuously moves across Earth’s surface when out of sync with the planet's rotation.</description>
      <link>https://launch.playcanvas.com/2702138?debug=true</link>
    </project>    
    <project id="proj-5" theme="4">
      <title>Apollo Marse navigation</title>
      <description>An interactive 3D lunar mission built in PlayCanvas. Begin in deep space approach, execute Lunar Orbit Insertion burns to enter a stable orbit, align with the glowing surface landing beacon, and pilot the Apollo Lunar Module through low-gravity cratered terrain using 6-DOF thrusters, cockpit camera toggle, and live flight telemetry.</description>
      <link>https://launch.playcanvas.com/2706305?debug=true</link>
    </project>
    <project id="proj-6" theme="5">
      <title>Mars Exploration With a Rover</title>
      <description>A multi-stage Martian VR-ready simulation developed in PlayCanvas. Control orbital velocity to capture the atmospheric entry corridor above the landing zone, manage retro-thrust and perpendicular lateral alignment with dual simultaneous chase and belly cameras, and deploy the surface rover to explore the outpost and collect science samples.</description>
      <link>https://playcanv.as/p/G1gpLBRX/</link>
    </project>
  </projects>
  <developers>
    <member>
      <name>Vimukthi M. Induranga</name>
      <studentNumber>EC/2022/047</studentNumber>
    </member>
    <member>
      <name>U.T.T. Silva</name>
      <studentNumber>EC/2022/032</studentNumber>
    </member>
    <member>
      <name>A.M.Sineth Adhikari</name>
      <studentNumber>EC/2022/038</studentNumber>
    </member>
    <member>
      <name>N. Gihan Pasindu</name>
      <studentNumber>EC/2022/001</studentNumber>
    </member>
    <member>
      <name>W.M.M.S Wanninayake</name>
      <studentNumber>EC/2022/031</studentNumber>
    </member>
    <member>
      <name>N.N.Rubasinghe</name>
      <studentNumber>EC/2022/022</studentNumber>
    </member>
    <member>
      <name>Induwara W.L.D.T</name>
      <studentNumber>EC/2022/003</studentNumber>
    </member>
  </developers>
</spaceExploration>`;

// Parse XML string into an XML DOM Document
function getXmlDocument() {
  let xmlString = localStorage.getItem(STORAGE_KEY);
  if (!xmlString) {
    xmlString = DEFAULT_XML;
    localStorage.setItem(STORAGE_KEY, xmlString);
  }
  const parser = new DOMParser();
  let xmlDoc = parser.parseFromString(xmlString, 'application/xml');

  const hasParserError = xmlDoc.getElementsByTagName('parsererror').length > 0;
  const hasExpectedRoots =
    xmlDoc.getElementsByTagName('projects').length > 0 &&
    xmlDoc.getElementsByTagName('developers').length > 0;

  if (hasParserError || !hasExpectedRoots) {
    xmlString = DEFAULT_XML;
    localStorage.setItem(STORAGE_KEY, xmlString);
    xmlDoc = parser.parseFromString(xmlString, 'application/xml');
  }

  return xmlDoc;
}

// Serialize XML DOM Document back into storage
function saveXmlDocument(xmlDoc) {
  const serializer = new XMLSerializer();
  const xmlString = serializer.serializeToString(xmlDoc);
  localStorage.setItem(STORAGE_KEY, xmlString);
}

// Read all <project> elements from XML
function getProjects() {
  const xmlDoc = getXmlDocument();
  const nodes = xmlDoc.getElementsByTagName('project');
  const list = [];

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    list.push({
      id: node.getAttribute('id') || `proj-${i + 1}`,
      theme: parseInt(node.getAttribute('theme') || (i % SPACE_THEMES.length), 10),
      title: node.getElementsByTagName('title')[0]?.textContent || 'Untitled Mission',
      description: node.getElementsByTagName('description')[0]?.textContent || '',
      link: node.getElementsByTagName('link')[0]?.textContent || '#'
    });
  }
  return list;
}

// Append a new <project> node to XML
function addProjectToXml(title, description, link) {
  const xmlDoc = getXmlDocument();
  const projectsRoot = xmlDoc.getElementsByTagName('projects')[0];
  const existingCount = projectsRoot.getElementsByTagName('project').length;

  const newProject = xmlDoc.createElement('project');
  newProject.setAttribute('id', 'proj-' + Date.now());
  newProject.setAttribute('theme', String(existingCount % SPACE_THEMES.length));

  const titleEl = xmlDoc.createElement('title');
  titleEl.textContent = title.trim();

  const descEl = xmlDoc.createElement('description');
  descEl.textContent = description.trim();

  const linkEl = xmlDoc.createElement('link');
  linkEl.textContent = link.trim();

  newProject.appendChild(titleEl);
  newProject.appendChild(descEl);
  newProject.appendChild(linkEl);
  projectsRoot.appendChild(newProject);

  saveXmlDocument(xmlDoc);
}

// Read all 7 <member> elements from XML
function getDevelopers() {
  const xmlDoc = getXmlDocument();
  const nodes = xmlDoc.getElementsByTagName('member');
  const members = [];

  for (let i = 0; i < nodes.length; i++) {
    const node = nodes[i];
    members.push({
      name: node.getElementsByTagName('name')[0]?.textContent || 'Team Member',
      studentNumber: node.getElementsByTagName('studentNumber')[0]?.textContent || ''
    });
  }
  return members;
}

// Escape HTML entities safely
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// Page 1: Home Page (Mission Cards & Project Details View)
function initHomePage() {
  const homeView = document.getElementById('homeView');
  const detailView = document.getElementById('projectDetailView');
  const projectsGrid = document.getElementById('projectsGrid');
  const backBtn = document.getElementById('backToHomeBtn');

  const projects = getProjects();

  function renderProjectCards() {
    projectsGrid.innerHTML = '';
    projects.forEach((proj) => {
      const theme = SPACE_THEMES[proj.theme % SPACE_THEMES.length];
      const card = document.createElement('article');
      card.className = 'project-card';
      card.innerHTML = `
        <div class="card-visual" style="background: ${theme.bg};">
          <span class="planet-orb">${escapeHtml(theme.label)}</span>
        </div>
        <div class="card-content">
          <h3>${escapeHtml(proj.title)}</h3>
          <button type="button" class="btn btn-primary open-project-btn" data-id="${escapeHtml(proj.id)}">
            View Mission
          </button>
        </div>
      `;
      projectsGrid.appendChild(card);
    });

    document.querySelectorAll('.open-project-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        openProjectPage(btn.getAttribute('data-id'));
      });
    });
  }

  function openProjectPage(projectId) {
    const project = projects.find((p) => p.id === projectId);
    if (!project) return;

    const theme = SPACE_THEMES[project.theme % SPACE_THEMES.length];
    document.getElementById('detailBanner').style.background = theme.bg;
    document.getElementById('detailTitle').textContent = project.title;
    document.getElementById('detailDescription').textContent = project.description;
    document.getElementById('launchProjectLink').href = project.link;

    homeView.classList.add('hidden');
    detailView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  backBtn.addEventListener('click', () => {
    detailView.classList.add('hidden');
    homeView.classList.remove('hidden');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  renderProjectCards();
}

// Page 2: Add Project Form Page
function initAddProjectPage() {
  const form = document.getElementById('newProjectForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const title = document.getElementById('projectTitle').value;
    const link = document.getElementById('projectLink').value;
    const description = document.getElementById('projectDescription').value;

    if (!title.trim() || !link.trim() || !description.trim()) return;

    addProjectToXml(title, description, link);
    window.location.href = 'index.html';
  });
}

// Page 3: Development Team Page
function initTeamPage() {
  const teamGrid = document.getElementById('teamGrid');
  if (!teamGrid) return;

  const members = getDevelopers();
  teamGrid.innerHTML = '';

  members.forEach((member) => {
    const initials = member.name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    const card = document.createElement('div');
    card.className = 'member-card';
    card.innerHTML = `
      <div class="member-avatar">${escapeHtml(initials)}</div>
      <div class="member-name">${escapeHtml(member.name)}</div>
      <div class="member-id">${escapeHtml(member.studentNumber)}</div>
    `;
    teamGrid.appendChild(card);
  });
}

// Initialize current page
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.getAttribute('data-page');
  if (page === 'home') initHomePage();
  if (page === 'add') initAddProjectPage();
  if (page === 'team') initTeamPage();
});