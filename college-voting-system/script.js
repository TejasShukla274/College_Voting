const candidates = [
  {id:"A",name:"Aarav Mehta",role:"President",dept:"Computer Science · Year 3",initial:"A",bg:"#d8c5a6",avatar:"#456c69",bio:"Focused on building a campus where every student has a seat at the table.",manifesto:["Monthly open forums with the student body","More transparent club and event funding","A student-led feedback and action tracker"]},
  {id:"B",name:"Mira Kapoor",role:"Secretary",dept:"Commerce · Year 2",initial:"M",bg:"#d9b9a8",avatar:"#a45f50",bio:"Bringing thoughtful organisation, clear communication, and follow-through to student council.",manifesto:["One central calendar for campus activities","Published meeting notes and decisions","Simpler processes for student initiatives"]},
  {id:"C",name:"Kabir Rao",role:"Cultural",dept:"Design · Year 3",initial:"K",bg:"#b9c9b7",avatar:"#526d57",bio:"Making campus culture more inclusive, creative, and accessible to everyone.",manifesto:["More inter-department cultural showcases","Accessible events and open-mic spaces","Student-curated annual culture week"]},

  {id:"D",name:"Rohan Sharma",role:"President",dept:"Information Technology · Year 3",initial:"R",bg:"#c5b9d8",avatar:"#67528a",bio:"Committed to creating a collaborative campus where student ideas turn into meaningful action.",manifesto:["Quarterly student leadership meetings","Better access to academic resources","Transparent student council initiatives"]},
  {id:"E",name:"Ananya Verma",role:"President",dept:"Electronics · Year 2",initial:"A",bg:"#d9c3a8",avatar:"#9a6944",bio:"Advocating for student welfare, equal opportunities, and a stronger campus community.",manifesto:["Improved campus facilities","Student mentorship programmes","More opportunities for inter-college collaboration"]},
  {id:"F",name:"Ishaan Malhotra",role:"President",dept:"Mechanical Engineering · Year 3",initial:"I",bg:"#b8cbd0",avatar:"#426b7a",bio:"Focused on practical improvements, student representation, and campus development.",manifesto:["Modern student common areas","Industry interaction sessions","Regular campus improvement reviews"]},

  {id:"G",name:"Diya Choudhary",role:"Secretary",dept:"Computer Science · Year 2",initial:"D",bg:"#e0c0c8",avatar:"#a65f79",bio:"Bringing consistency, accountability, and clear communication to student governance.",manifesto:["Digital student council records","Monthly activity reports","Faster resolution of student concerns"]},
  {id:"H",name:"Arjun Nair",role:"Secretary",dept:"Civil Engineering · Year 3",initial:"A",bg:"#c5d2bd",avatar:"#5c7954",bio:"Dedicated to organised leadership and making student administration more approachable.",manifesto:["Streamlined student requests","Regular departmental updates","Better coordination between student clubs"]},
  {id:"I",name:"Meera Joshi",role:"Secretary",dept:"Biotechnology · Year 2",initial:"M",bg:"#d8c5ad",avatar:"#98704f",bio:"Believes that effective communication is the foundation of a connected campus.",manifesto:["Weekly student announcements","Open communication channels","Better documentation of council decisions"]},

  {id:"J",name:"Vivaan Gupta",role:"Cultural",dept:"Computer Science · Year 3",initial:"V",bg:"#c4b7d9",avatar:"#705a91",bio:"Passionate about bringing diverse student talents together through creative experiences.",manifesto:["Annual inter-college fest","Student talent discovery events","More music and performing arts opportunities"]},
  {id:"K",name:"Sanya Kapoor",role:"Cultural",dept:"Fashion Design · Year 2",initial:"S",bg:"#e3c1b5",avatar:"#aa685a",bio:"Working towards a vibrant campus that celebrates creativity and diversity.",manifesto:["Monthly cultural celebrations","Creative exhibition spaces","Inclusive cultural competitions"]},
  {id:"L",name:"Devansh Singh",role:"Cultural",dept:"Electrical Engineering · Year 3",initial:"D",bg:"#b9c9cf",avatar:"#557b85",bio:"Making extracurricular activities a meaningful part of every student's college experience.",manifesto:["Department-wise cultural competitions","More open-stage performances","Student-organised festival committees"]},

  {id:"M",name:"Aditi Mishra",role:"Treasurer",dept:"Commerce · Year 3",initial:"A",bg:"#d9c2aa",avatar:"#96704c",bio:"Committed to responsible budgeting and transparent financial management.",manifesto:["Public event expenditure reports","Digital budget tracking","Fair funding for student clubs"]},
  {id:"N",name:"Kunal Agarwal",role:"Treasurer",dept:"Computer Science · Year 2",initial:"K",bg:"#c0c8df",avatar:"#5b6792",bio:"Combining financial discipline with practical solutions for student initiatives.",manifesto:["Transparent fund allocation","Quarterly financial summaries","Better budgeting for campus events"]},
  {id:"O",name:"Pooja Reddy",role:"Treasurer",dept:"Management · Year 3",initial:"P",bg:"#d7c1d0",avatar:"#956582",bio:"Focused on ensuring that every student initiative receives fair financial consideration.",manifesto:["Clear club funding guidelines","Digital expense records","Efficient event budget approvals"]},

  {id:"P",name:"Aditya Kumar",role:"Sports",dept:"Mechanical Engineering · Year 3",initial:"A",bg:"#c6d3b7",avatar:"#5f7b4c",bio:"Encouraging fitness, teamwork, and competitive spirit across the campus.",manifesto:["Inter-department sports league","Improved sports equipment","Regular fitness and wellness activities"]},
  {id:"Q",name:"Nisha Patel",role:"Sports",dept:"Computer Science · Year 2",initial:"N",bg:"#dfc0b5",avatar:"#a56c5e",bio:"Believes every student deserves the opportunity to participate in sports.",manifesto:["More women's sports events","Beginner-friendly sports tournaments","Better access to sports facilities"]},
  {id:"R",name:"Siddharth Jain",role:"Sports",dept:"Civil Engineering · Year 3",initial:"S",bg:"#b9c9d5",avatar:"#536f88",bio:"Building a stronger sports culture through participation and healthy competition.",manifesto:["Annual university sports championship","Dedicated practice schedules","Recognition for student athletes"]},

  {id:"S",name:"Ira Banerjee",role:"Technical",dept:"Computer Science · Year 3",initial:"I",bg:"#d7c4df",avatar:"#805f91",bio:"Creating opportunities for students to explore technology beyond the classroom.",manifesto:["Monthly coding competitions","Hands-on technical workshops","Student innovation and project showcase"]},
  {id:"T",name:"Reyansh Sinha",role:"Technical",dept:"Information Technology · Year 2",initial:"R",bg:"#b9ced0",avatar:"#4c7778",bio:"Making technology education practical, collaborative, and accessible to all.",manifesto:["Hackathons and coding challenges","Peer-to-peer technical mentoring","Open-source project communities"]},
  {id:"U",name:"Tanya Khanna",role:"Technical",dept:"Artificial Intelligence · Year 3",initial:"T",bg:"#e0c7ae",avatar:"#9b704a",bio:"Focused on innovation, emerging technologies, and practical student development.",manifesto:["AI and emerging-tech workshops","Industry-led technical sessions","Campus innovation challenge"]},

  {id:"V",name:"Harsh Vardhan",role:"Environment",dept:"Civil Engineering · Year 2",initial:"H",bg:"#bfd1b7",avatar:"#58764d",bio:"Promoting sustainable habits and a cleaner, greener campus environment.",manifesto:["Campus plantation drives","Plastic reduction initiatives","Student-led cleanliness campaigns"]},
  {id:"W",name:"Riya Das",role:"Environment",dept:"Biotechnology · Year 3",initial:"R",bg:"#d9c6ae",avatar:"#8b7953",bio:"Turning environmental awareness into practical campus-wide action.",manifesto:["Waste segregation awareness","Green campus initiatives","Environmental awareness workshops"]},
  {id:"X",name:"Manav Thakur",role:"Environment",dept:"Mechanical Engineering · Year 2",initial:"M",bg:"#c5d1c1",avatar:"#61785a",bio:"Working towards a campus that values sustainability and responsible resource use.",manifesto:["Energy conservation campaigns","Reusable campus products","Student sustainability club"]},

  {id:"Y",name:"Sneha Kulkarni",role:"Student Welfare",dept:"Psychology · Year 3",initial:"S",bg:"#dfc2c7",avatar:"#a36473",bio:"Dedicated to making campus life supportive, welcoming, and student-focused.",manifesto:["Student support and guidance desk","Peer mentorship programmes","Better accessibility across campus"]},
  {id:"Z",name:"Atharv Desai",role:"Student Welfare",dept:"Computer Science · Year 2",initial:"A",bg:"#c1c8df",avatar:"#5e6992",bio:"Working to make student concerns heard and addressed with responsibility.",manifesto:["Student grievance follow-up system","Academic peer support groups","Regular student feedback sessions"]},

  {id:"AA",name:"Kritika Sharma",role:"Placement Coordinator",dept:"Computer Science · Year 3",initial:"K",bg:"#dfc5ae",avatar:"#9c6c49",bio:"Helping students connect academic learning with professional opportunities.",manifesto:["Resume-building workshops","Mock interview sessions","Alumni and industry networking"]},
  {id:"AB",name:"Yash Raj",role:"Placement Coordinator",dept:"Information Technology · Year 3",initial:"Y",bg:"#bdd0d4",avatar:"#527785",bio:"Focused on improving career readiness and access to professional guidance.",manifesto:["Technical interview preparation","Company interaction sessions","Career mentorship programme"]},

  {id:"AC",name:"Simran Kaur",role:"Media & Communication",dept:"Mass Communication · Year 2",initial:"S",bg:"#d9bfd1",avatar:"#926181",bio:"Bringing student stories, campus activities, and important updates into the spotlight.",manifesto:["Official student newsletter","Student achievement highlights","Transparent campus announcements"]},
  {id:"AD",name:"Pranav Saxena",role:"Media & Communication",dept:"Computer Science · Year 3",initial:"P",bg:"#c7c9b3",avatar:"#77784f",bio:"Building a more connected campus through creative digital communication.",manifesto:["Student-run campus media","Digital event coverage","Centralised campus information portal"]},

  {id:"AE",name:"Ayesha Khan",role:"Innovation",dept:"Artificial Intelligence · Year 2",initial:"A",bg:"#d9c0b7",avatar:"#a36a5e",bio:"Encouraging students to experiment, collaborate, and transform ideas into solutions.",manifesto:["Student startup showcase","Innovation and design challenges","Mentorship for student projects"]},
  {id:"AF",name:"Dhruv Bansal",role:"Innovation",dept:"Electronics · Year 3",initial:"D",bg:"#c0cde0",avatar:"#587195",bio:"Creating a campus environment where curiosity and experimentation are encouraged.",manifesto:["Prototype development workshops","Interdisciplinary project teams","Annual innovation exhibition"]}

];
const DEMO_IDS = [
  "CAMPUS2026",
  "STUDENT101",
  "VOTER2026",
  "GALGOTIAS01",
  "GU2026VOTE",
  "CSE2026",
  "VOTE2026A",
  "CAMPUS101",
  "STU202601",
  "ELECTION01",
  "VOTER102",
  "GU-STU-2026",
  "BALLOT2026",
  "STUDENT202",
  "CAMPUS202",
  "VOTE2026B",
  "GUVOTER103",
  "ELECT2026",
  "STU202602",
  "VOTER104",
  "CAMPUS303",
  "GU2026STU",
  "BALLOT101",
  "STUDENT303",
  "VOTE2026C",
  "GUVOTE105",
  "STU202603",
  "ELECTION02",
  "VOTER106",
  "CAMPUS404"
];
const STORAGE_KEY = "ballot_demo_state_v1";
let state = loadState(), currentVoter = null, pendingCandidate = null;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
function loadState(){try{return JSON.parse(localStorage.getItem(STORAGE_KEY))||{votes:{},voters:[]}}catch{return {votes:{},voters:[]}}}
function saveState(){localStorage.setItem(STORAGE_KEY,JSON.stringify(state))}
function toast(message){const el=$("#toast");el.textContent=message;el.classList.add("show");clearTimeout(toast.timer);toast.timer=setTimeout(()=>el.classList.remove("show"),2800)}
function openModal(id){$("#"+id).classList.add("open");$("#"+id).setAttribute("aria-hidden","false");document.body.style.overflow="hidden"}
function closeModals(){$$(".modal-backdrop").forEach(m=>{m.classList.remove("open");m.setAttribute("aria-hidden","true")});document.body.style.overflow=""}
$$("[data-close]").forEach(b=>b.addEventListener("click",closeModals));
$$(".modal-backdrop").forEach(m=>m.addEventListener("click",e=>{if(e.target===m)closeModals()}));
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModals()});
function openLogin(){if(currentVoter){toast("You are signed in as "+currentVoter);return}$("#loginError").textContent="";$("#voterId").value="";openModal("loginModal")}
["#navLogin","#getStarted","#howLogin","#closingVote"].forEach(s=>$(s).addEventListener("click",openLogin));
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();const id=$("#voterId").value.trim().toUpperCase();if(!DEMO_IDS.includes(id)){$("#loginError").textContent="That voter ID isn't recognised. Try one of the demo IDs below.";return}currentVoter=id;closeModals();const already=state.voters.includes(id);toast(already?"Signed in — your vote is already recorded.":"ID verified. Choose your candidate.");document.querySelector("#candidates").scrollIntoView({behavior:"smooth"});renderCandidates()});
function renderCandidates(filter="All"){const list=candidates.filter(c=>filter==="All"||c.role===filter);$("#candidateGrid").innerHTML=list.map(c=>`<article class="candidate-card"><div class="candidate-visual" style="--card-bg:${c.bg};--avatar:${c.avatar}"><span class="candidate-tag">${c.role.toUpperCase()}</span><div class="avatar-shape">${c.initial}</div><span class="candidate-number">0${c.id.charCodeAt(0)-64}</span></div><div class="candidate-info"><div class="candidate-role">${c.role.toUpperCase()}</div><h3>${c.name}</h3><div class="candidate-meta">${c.dept}</div><p>${c.bio}</p><div class="card-actions"><button data-profile="${c.id}">View profile ↗</button><button class="vote-quick" data-vote="${c.id}">${state.voters.includes(currentVoter)&&currentVoter?"Voted":"Vote for them"} →</button></div></div></article>`).join("");$$("[data-profile]").forEach(b=>b.addEventListener("click",()=>showProfile(b.dataset.profile)));$$("[data-vote]").forEach(b=>b.addEventListener("click",()=>startVote(b.dataset.vote)))}
$$(".filter").forEach(b=>b.addEventListener("click",()=>{$$(".filter").forEach(x=>x.classList.remove("active"));b.classList.add("active");renderCandidates(b.dataset.filter)}));
function showProfile(id){const c=candidates.find(x=>x.id===id);$("#profileContent").innerHTML=`<div class="profile-hero" style="--card-bg:${c.bg};--avatar:${c.avatar}"><div class="avatar-shape">${c.initial}</div></div><div class="candidate-role">${c.role.toUpperCase()} CANDIDATE</div><h2>${c.name}</h2><div class="candidate-meta">${c.dept}</div><p class="profile-manifesto">${c.bio}</p><strong style="font-size:9px;letter-spacing:.15em">THEIR PRIORITIES</strong><ul class="profile-points">${c.manifesto.map(x=>`<li>${x}</li>`).join("")}</ul><button class="btn btn-primary btn-full" id="profileVote" ${state.voters.includes(currentVoter)&&currentVoter?"disabled":""}>Vote for ${c.name} <span>↗</span></button>`;$("#profileVote").addEventListener("click",()=>{closeModals();startVote(id)});openModal("profileModal")}
function startVote(id){if(!currentVoter){toast("Please verify your voter ID first.");openLogin();return}if(state.voters.includes(currentVoter)){toast("A vote has already been recorded for this voter ID.");return}pendingCandidate=id;const c=candidates.find(x=>x.id===id);$("#votePrompt").textContent=`You are about to cast your demo vote for ${c.name} (${c.role}). This action cannot be undone in this browser demo.`;openModal("voteModal")}
$("#confirmVote").addEventListener("click",()=>{if(!currentVoter||!pendingCandidate)return;if(state.voters.includes(currentVoter)){closeModals();toast("This voter ID has already voted.");return}state.votes[pendingCandidate]=(state.votes[pendingCandidate]||0)+1;state.voters.push(currentVoter);saveState();closeModals();pendingCandidate=null;renderCandidates();renderResults();toast("✓ Your vote has been successfully recorded!");});
function renderResults(){const total=Object.values(state.votes).reduce((a,b)=>a+b,0);$("#totalVotes").textContent=total;$("#resultsList").innerHTML=candidates.map(c=>{const votes=state.votes[c.id]||0,pct=total?Math.round(votes/total*100):0;return `<div class="result-row"><div class="result-head"><span class="result-name">${c.name} <small style="font:9px var(--sans);color:#87918c">· ${c.role}</small></span><span class="result-votes">${votes} vote${votes===1?"":"s"} · ${pct}%</span></div><div class="bar-track"><div class="bar-fill" data-width="${pct}%"></div></div></div>`}).join("");requestAnimationFrame(()=>$$(".bar-fill").forEach(b=>b.style.width=b.dataset.width))}
$("#menuToggle").addEventListener("click",()=>$("#nav").classList.toggle("open"));
$$(".nav-link").forEach(a=>a.addEventListener("click",()=>$("#nav").classList.remove("open")));
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});$$(".reveal").forEach(el=>observer.observe(el));
const sectionObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){$$(".nav-link").forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+e.target.id))}}),{rootMargin:"-35% 0px -55% 0px"});$$("main section[id]").forEach(s=>sectionObserver.observe(s));
renderCandidates();renderResults();
