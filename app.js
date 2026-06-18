/* --------------------------------------------------
   STUDENT DIGITAL TWIN PLATFORM - FRONTEND LOGIC
   REASONING ENGINE, FUTURE SELF SIMULATOR & GRAPH
-------------------------------------------------- */

// --- 1. CORE DATASTORE (Profiles and States) ---
const STUDENT_PROFILES = {
    arjun: {
        name: "Arjun Mehta",
        cognitiveIndex: "84.50",
        employability: 82,
        cgpa: "8.92 / 10.0",
        subjects: "32",
        certs: "3",
        academicMastery: 89,
        skills: [
            { name: "Python", level: "Advanced", code: "adv" },
            { name: "SQL", level: "Beginner", code: "beg" },
            { name: "React & JS", level: "Intermediate", code: "int" }
        ],
        skillWeight: 76,
        streak: "18 Days",
        velocity: "4.2 units/wk",
        consistency: 91,
        cognitiveVelocity: 85,
        salary: 95000,
        alignment: 87,
        interview: 78,
        marketIndex: 82,
        repos: "12",
        complexity: "Advanced",
        commits: "47",
        codeQuality: 80,
        collabs: "4",
        rating: "4.8 / 5.0",
        networking: "74/100",
        collabDensity: 75,
        reasoning: "Arjun is highly employable due to solid DSA practices on GitHub and a strong 8.92 CGPA. However, a beginner-level SQL state restricts access to Senior Backend Architect trajectories.",
        intervention: "Recommendation: Upgrading SQL to Intermediate will boost career outcome scores by +14%.",
        shap: {
            positive: [
                { name: "DSA & GitHub Commit Frequency", val: "+0.18", width: 75 },
                { name: "High Academic GPA (8.92)", val: "+0.14", width: 60 },
                { name: "System Architecture Projects", val: "+0.10", width: 45 }
            ],
            negative: [
                { id: "shap-sql-bar", name: "Lack of Advanced Databases (SQL Beginner)", val: "-0.22", width: 80 },
                { name: "Limited Cloud Infrastructure Practice", val: "-0.09", width: 40 },
                { name: "No Verified Machine Learning Credentials", val: "-0.06", width: 30 }
            ]
        }
    },
    sarah: {
        name: "Sarah Jenkins",
        cognitiveIndex: "91.80",
        employability: 90,
        cgpa: "3.85 / 4.0",
        subjects: "28",
        certs: "5",
        academicMastery: 95,
        skills: [
            { name: "Python", level: "Advanced", code: "adv" },
            { name: "SQL", level: "Advanced", code: "adv" },
            { name: "Pandas & ML", level: "Advanced", code: "adv" }
        ],
        skillWeight: 92,
        streak: "34 Days",
        velocity: "5.8 units/wk",
        consistency: 96,
        cognitiveVelocity: 94,
        salary: 110000,
        alignment: 94,
        interview: 86,
        marketIndex: 90,
        repos: "18",
        complexity: "Expert",
        commits: "68",
        codeQuality: 92,
        collabs: "6",
        rating: "4.9 / 5.0",
        networking: "85/100",
        collabDensity: 88,
        reasoning: "Sarah exhibits an exceptional academic track record and advanced skills in Python/SQL. Her placement potential is excellent, with high compatibility for Junior Data Scientist and ML Analyst roles.",
        intervention: "Recommendation: Acquiring Cloud Deployment skills (AWS/Docker) will elevate her to Tier 1 DevOps/MLOps readiness.",
        shap: {
            positive: [
                { name: "Advanced Database Mastery (SQL)", val: "+0.22", width: 90 },
                { name: "Expert-Level Python Proficiency", val: "+0.20", width: 85 },
                { name: "High Research and Publication Core", val: "+0.12", width: 50 }
            ],
            negative: [
                { name: "No Production Deployment Experience", val: "-0.15", width: 60 },
                { name: "Lack of Java/C++ Systems Background", val: "-0.08", width: 35 },
                { name: "Limited Networking Activity", val: "-0.05", width: 20 }
            ]
        }
    },
    vikram: {
        name: "Vikram Sen",
        cognitiveIndex: "72.40",
        employability: 68,
        cgpa: "7.60 / 10.0",
        subjects: "30",
        certs: "1",
        academicMastery: 72,
        skills: [
            { name: "Java", level: "Intermediate", code: "int" },
            { name: "HTML/CSS", level: "Intermediate", code: "int" },
            { name: "SQL", level: "Beginner", code: "beg" }
        ],
        skillWeight: 65,
        streak: "5 Days",
        velocity: "2.1 units/wk",
        consistency: 70,
        cognitiveVelocity: 68,
        salary: 65000,
        alignment: 70,
        interview: 64,
        marketIndex: 68,
        repos: "5",
        complexity: "Intermediate",
        commits: "15",
        codeQuality: 70,
        collabs: "2",
        rating: "4.2 / 5.0",
        networking: "60/100",
        collabDensity: 62,
        reasoning: "Vikram displays moderate proficiency but lacks structured project execution and modern framework certifications. Learning velocity requires significant enhancement.",
        intervention: "Recommendation: Building 2 full-stack projects using React and Node will increase placement potential by +24%.",
        shap: {
            positive: [
                { name: "Solid Object-Oriented Principles (Java)", val: "+0.12", width: 50 },
                { name: "Good Basic Web Architecture Knowledge", val: "+0.08", width: 35 },
                { name: "Punctual Assignment Submission", val: "+0.05", width: 20 }
            ],
            negative: [
                { name: "Low Practical Commit Volume (GitHub)", val: "-0.24", width: 90 },
                { name: "No Contemporary Framework Experience", val: "-0.18", width: 70 },
                { name: "Prerequisite Gaps: DSA and Systems", val: "-0.12", width: 50 }
            ]
        }
    }
};

// Graph Nodes Database
const GRAPH_NODES = {
    "Python": { desc: "Primary logic syntax, foundational script engineering.", status: "Mastered", prereqs: "None", level: "adv" },
    "Pandas": { desc: "Data structures and analytical data wrangling pipelines.", status: "Mastered", prereqs: "Python", level: "adv" },
    "NumPy": { desc: "Multidimensional mathematical arrays and linear algebra.", status: "Mastered", prereqs: "Python", level: "adv" },
    "SQL": { desc: "Relational database schema modeling, indexing, queries.", status: "Beginner", prereqs: "Python", level: "beg" },
    "Machine Learning": { desc: "Scikit-Learn, regressions, tree-based models, and classification.", status: "Intermediate", prereqs: "Python, NumPy", level: "int" },
    "Power BI": { desc: "Business intelligence models, dashboard designs, DAX scripting.", status: "Beginner", prereqs: "SQL", level: "beg" },
    "Deep Learning": { desc: "Artificial Neural Networks, PyTorch models, and transformers.", status: "Locked", prereqs: "Machine Learning, SQL", level: "locked" },
    "MLOps": { desc: "Triton Deployment, Feast Feature Stores, model lifecycle monitoring.", status: "Locked", prereqs: "Deep Learning", level: "locked" }
};

// Scenario Deltas (Simulator Calculations)
const SCENARIO_CALCULATIONS = {
    base: {
        placement: 82,
        salary: 95000,
        time: 3.4,
        progression: "Junior Backend Developer &rarr; Senior Engineer",
        skills: [],
        chart: [95, 115, 135, 160, 195]
    },
    genai: {
        placement: 98,
        salary: 125000,
        time: 1.5,
        progression: "Machine Learning Engineer &rarr; Lead AI Architect",
        skills: ["PyTorch (ML)", "LLMs & Embeddings", "LangGraph Agent Workflows", "Vector Databases (RAG)"],
        chart: [125, 150, 185, 225, 290]
    },
    cloud: {
        placement: 92,
        salary: 115000,
        time: 2.1,
        progression: "Cloud Infrastructure Engineer &rarr; DevOps Principal",
        skills: ["AWS Solutions Architect", "Kubernetes Clustering", "Terraform IaC", "CI/CD GitOps"],
        chart: [115, 135, 160, 190, 230]
    },
    data: {
        placement: 95,
        salary: 120000,
        time: 1.8,
        progression: "Data Engineer &rarr; Staff Analytics Architect",
        skills: ["Apache Spark (Streaming)", "Snowflake Warehousing", "Apache Airflow pipelines", "dbt Modeling"],
        chart: [120, 142, 170, 205, 250]
    }
};

// Simulated AI Agent responses mapping
const AGENT_RESPONSES = {
    orchestrator: {
        welcome: "Orchestrator Agent active. Access to student sub-twins loaded. How can I guide your execution path?",
        fallback: "Routing your request: I've cross-referenced your current profile. Your strongest route is optimizing backend systems. Try typing 'how can I improve placement' or 'what skill gaps exist'."
    },
    career: {
        welcome: "Career Advisor Agent active. Synthesizing recruiter metrics and target market trajectories.",
        fallback: "Analysis shows: Current local market offers 1,400+ job openings matching your profile. Upgrading your Skill Twin (Scenario A) will unlock 4x the roles."
    },
    resume: {
        welcome: "Resume Optimizer Agent active. Analyzing profile credentials against recruiter AST systems.",
        fallback: "Reviewing layout structure... Current score: 78/100. Recommendations: 1. Quantify GitHub contributions. 2. Upgrade SQL status."
    },
    interview: {
        welcome: "Technical Interview Coach active. Standardizing mock assessment protocols.",
        fallback: "Let's perform a dry run. Python question: How do you check if a binary search tree is valid? Explain your logic."
    },
    skill: {
        welcome: "Skill Gap Analysis Agent active. Querying Neo4j skills dependency structures.",
        fallback: "Graph traversal complete. Found blocker: SQL. SQL is a prerequisite for MLOps and Deep Learning. You must resolve this gap."
    }
};

// --- 2. STATE CONTROLLER ---
let activeStudent = "arjun";
let selectedNode = null;
let currentScenario = "base";
let activeAgent = "orchestrator";

// --- 3. DOM ELEMENTS ---
document.addEventListener("DOMContentLoaded", () => {
    // Tab switching
    const navItems = document.querySelectorAll(".nav-item");
    const tabContents = document.querySelectorAll(".tab-content");
    
    navItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove("active"));
            item.classList.add("active");
            
            const tabId = item.getAttribute("data-tab");
            tabContents.forEach(content => {
                content.classList.remove("active");
                if (content.id === tabId) {
                    content.classList.add("active");
                }
            });
        });
    });

    // Profile selector changes
    const studentSelect = document.getElementById("student-select");
    studentSelect.addEventListener("change", (e) => {
        activeStudent = e.target.value;
        loadProfile(activeStudent);
        resetSimulation();
    });

    // Graph node click handlers
    const nodes = document.querySelectorAll(".graph-node");
    nodes.forEach(node => {
        node.addEventListener("click", () => {
            const skillName = node.getAttribute("data-skill");
            inspectSkill(skillName);
        });
    });

    // Skill acquisition upgrade button
    const upgradeBtn = document.getElementById("btn-upgrade-selected-skill");
    upgradeBtn.addEventListener("click", () => {
        if (selectedNode) {
            upgradeSkill(selectedNode);
        }
    });

    // Scenario simulator button toggles
    const scenarioBtns = document.querySelectorAll(".scenario-btn");
    scenarioBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            scenarioBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            
            const scenarioId = btn.id.replace("btn-scenario-", "");
            runSimulation(scenarioId);
        });
    });

    // Chat agent selection
    const agentItems = document.querySelectorAll(".agent-roster-item");
    agentItems.forEach(item => {
        item.addEventListener("click", () => {
            agentItems.forEach(i => i.classList.remove("active"));
            item.classList.add("active");
            
            activeAgent = item.getAttribute("data-agent");
            updateChatHeader();
        });
    });

    // Send chat message
    const sendMsgBtn = document.getElementById("btn-send-msg");
    const userInput = document.getElementById("chat-user-input");
    
    sendMsgBtn.addEventListener("click", sendMessage);
    userInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
            sendMessage();
        }
    });

    // Clear chat log
    document.getElementById("btn-clear-chat").addEventListener("click", () => {
        const chatMessages = document.getElementById("chat-messages");
        chatMessages.innerHTML = `
            <div class="message system">
                <div class="msg-content">
                    Connected to Digital Twin Memory. Agent profile reinitialized.
                </div>
            </div>
        `;
    });

    // Initialize display with default profile
    loadProfile("arjun");
});

// --- 4. PROFILE LOADING PIPELINE ---
function loadProfile(studentKey) {
    const profile = STUDENT_PROFILES[studentKey];
    if (!profile) return;

    // Header scores
    document.getElementById("header-cognitive-score").textContent = profile.cognitiveIndex;
    const placementScoreHeader = document.getElementById("header-placement-score");
    placementScoreHeader.textContent = profile.employability + "%";
    
    // Employability Gauge
    const gauge = document.getElementById("employability-gauge");
    const gaugeText = document.getElementById("employability-text");
    const percentage = profile.employability;
    gauge.setAttribute("stroke-dasharray", `${percentage}, 100`);
    gaugeText.textContent = percentage + "%";

    // Summary Text and recommendation
    document.getElementById("reasoning-summary-text").textContent = profile.reasoning;
    document.getElementById("reasoning-remediation").textContent = profile.intervention;

    // Academic Twin UI
    document.getElementById("acad-gpa").textContent = profile.cgpa;
    document.getElementById("acad-subjects").textContent = profile.subjects;
    document.getElementById("acad-certs").textContent = profile.certs;
    document.getElementById("acad-mastery-bar").style.width = profile.academicMastery + "%";

    // Skill Twin UI
    const skillList = document.querySelector(".skill-mini-list");
    skillList.innerHTML = "";
    profile.skills.forEach(sk => {
        const div = document.createElement("div");
        div.className = "skill-mini-item";
        div.innerHTML = `
            <span>${sk.name}</span>
            <span class="pill-lvl bg-${sk.code}">${sk.level}</span>
        `;
        skillList.appendChild(div);
    });
    document.getElementById("skill-mastery-bar").style.width = profile.skillWeight + "%";

    // Behavioral Twin UI
    document.getElementById("beh-streak").textContent = profile.streak;
    document.getElementById("beh-velocity").textContent = profile.velocity;
    document.getElementById("beh-consistency").textContent = profile.consistency + "%";
    document.getElementById("beh-mastery-bar").style.width = profile.cognitiveVelocity + "%";

    // Career Twin UI
    document.getElementById("career-salary").textContent = "$" + profile.salary.toLocaleString();
    document.getElementById("career-align").textContent = profile.alignment + "%";
    document.getElementById("career-interview").textContent = profile.interview + "%";
    document.getElementById("career-mastery-bar").style.width = profile.marketIndex + "%";

    // Project Twin UI
    document.getElementById("proj-repos").textContent = profile.repos;
    document.getElementById("proj-complexity").textContent = profile.complexity;
    document.getElementById("proj-commits").textContent = profile.commits;
    document.getElementById("proj-mastery-bar").style.width = profile.codeQuality + "%";

    // Social Twin UI
    document.getElementById("soc-collabs").textContent = profile.collabs;
    document.getElementById("soc-rating").textContent = profile.rating;
    document.getElementById("soc-network").textContent = profile.networking;
    document.getElementById("soc-mastery-bar").style.width = profile.collabDensity + "%";

    // SHAP Explainers
    const posShap = document.querySelector(".shap-group.positive");
    const negShap = document.querySelector(".shap-group.negative");
    
    posShap.innerHTML = "<h4>Positive Contributors (Enhances Scores)</h4>";
    profile.shap.positive.forEach(item => {
        const bar = document.createElement("div");
        bar.className = "shap-bar-item";
        bar.innerHTML = `
            <div class="shap-label">${item.name}</div>
            <div class="shap-track"><div class="shap-fill positive-fill" style="width: ${item.width}%">${item.val}</div></div>
        `;
        posShap.appendChild(bar);
    });

    negShap.innerHTML = "<h4>Negative Contributors (Suppresses Scores)</h4>";
    profile.shap.negative.forEach(item => {
        const idAttr = item.id ? `id="${item.id}"` : "";
        const bar = document.createElement("div");
        bar.className = "shap-bar-item";
        bar.innerHTML = `
            <div class="shap-label">${item.name}</div>
            <div class="shap-track"><div ${idAttr} class="shap-fill negative-fill" style="width: ${item.width}%">${item.val}</div></div>
        `;
        negShap.appendChild(bar);
    });

    // Graph setup for specific profiles
    updateGraphNodesForProfile(studentKey);
}

// Update SVG skill graph node styles dynamically depending on profile selected
function updateGraphNodesForProfile(studentKey) {
    const nodeSql = document.getElementById("node-sql");
    const nodeDl = document.getElementById("node-dl");
    const nodeMlop = document.getElementById("node-mlops");
    const lineMlDl = document.getElementById("line-ml-dl");
    const lineSqlDl = document.getElementById("line-sql-dl");
    const lineDlMlop = document.getElementById("line-dl-mlops");

    if (studentKey === "sarah") {
        // Sarah has advanced SQL
        nodeSql.setAttribute("class", "graph-node mastered");
        GRAPH_NODES["SQL"].status = "Mastered";
        GRAPH_NODES["SQL"].level = "adv";

        // Unlocks Deep Learning
        nodeDl.setAttribute("class", "graph-node intermediate");
        GRAPH_NODES["Deep Learning"].status = "In Progress";
        GRAPH_NODES["Deep Learning"].level = "int";

        lineMlDl.setAttribute("class", "connector-line active-line");
        lineSqlDl.setAttribute("class", "connector-line active-line");

        nodeMlop.setAttribute("class", "graph-node beginner");
        GRAPH_NODES["MLOps"].status = "Beginner";
        GRAPH_NODES["MLOps"].level = "beg";
        lineDlMlop.setAttribute("class", "connector-line active-line");
    } else if (studentKey === "vikram") {
        nodeSql.setAttribute("class", "graph-node beginner");
        GRAPH_NODES["SQL"].status = "Beginner";
        GRAPH_NODES["SQL"].level = "beg";

        nodeDl.setAttribute("class", "graph-node locked");
        GRAPH_NODES["Deep Learning"].status = "Locked";
        GRAPH_NODES["Deep Learning"].level = "locked";

        nodeMlop.setAttribute("class", "graph-node locked");
        GRAPH_NODES["MLOps"].status = "Locked";
        GRAPH_NODES["MLOps"].level = "locked";

        lineMlDl.setAttribute("class", "connector-line locked-line");
        lineSqlDl.setAttribute("class", "connector-line locked-line");
        lineDlMlop.setAttribute("class", "connector-line locked-line");
    } else {
        // Arjun (Default status)
        nodeSql.setAttribute("class", "graph-node beginner");
        GRAPH_NODES["SQL"].status = "Beginner";
        GRAPH_NODES["SQL"].level = "beg";

        nodeDl.setAttribute("class", "graph-node locked");
        GRAPH_NODES["Deep Learning"].status = "Locked";
        GRAPH_NODES["Deep Learning"].level = "locked";

        nodeMlop.setAttribute("class", "graph-node locked");
        GRAPH_NODES["MLOps"].status = "Locked";
        GRAPH_NODES["MLOps"].level = "locked";

        lineMlDl.setAttribute("class", "connector-line locked-line");
        lineSqlDl.setAttribute("class", "connector-line locked-line");
        lineDlMlop.setAttribute("class", "connector-line locked-line");
    }

    // Reset details view
    document.getElementById("node-info-empty").classList.remove("hidden");
    document.getElementById("node-info-active").classList.add("hidden");
    selectedNode = null;
}

// --- 5. GRAPH EXPLORER OPERATIONS ---
function inspectSkill(skillName) {
    selectedNode = skillName;
    const nodeData = GRAPH_NODES[skillName];
    if (!nodeData) return;

    document.getElementById("node-info-empty").classList.add("hidden");
    const activePanel = document.getElementById("node-info-active");
    activePanel.classList.remove("hidden");

    document.getElementById("inspect-skill-name").textContent = skillName;
    document.getElementById("inspect-skill-desc").textContent = nodeData.desc;
    
    const statusVal = document.getElementById("inspect-status");
    statusVal.textContent = nodeData.status;
    statusVal.className = "";
    
    if (nodeData.status === "Mastered") statusVal.classList.add("text-green");
    else if (nodeData.status === "In Progress" || nodeData.status === "Beginner") statusVal.classList.add("text-green");
    else statusVal.classList.add("text-red");

    document.getElementById("inspect-prereqs").textContent = nodeData.prereqs;

    const alertBox = document.getElementById("inspect-prereq-alert");
    const practiceBtn = document.getElementById("btn-upgrade-selected-skill");

    if (nodeData.status === "Locked") {
        alertBox.classList.remove("hidden");
        alertBox.innerHTML = `<i class="fa-solid fa-triangle-exclamation"></i> <span>Prerequisites: <strong>${nodeData.prereqs}</strong> missing or below intermediate level.</span>`;
        practiceBtn.setAttribute("disabled", "true");
        practiceBtn.style.opacity = "0.4";
        practiceBtn.style.cursor = "not-allowed";
    } else if (nodeData.status === "Mastered") {
        alertBox.classList.add("hidden");
        practiceBtn.setAttribute("disabled", "true");
        practiceBtn.style.opacity = "0.4";
        practiceBtn.style.cursor = "not-allowed";
    } else {
        alertBox.classList.add("hidden");
        practiceBtn.removeAttribute("disabled");
        practiceBtn.style.opacity = "1";
        practiceBtn.style.cursor = "pointer";
    }
}

// Acquire selected skill from graph
function upgradeSkill(skillName) {
    if (!skillName || !GRAPH_NODES[skillName]) return;
    
    // Visual upgrade feedback
    GRAPH_NODES[skillName].status = "Mastered";
    
    // Reflect changes in SVG Class
    const svgNode = document.querySelector(`[data-skill="${skillName}"]`);
    if (svgNode) {
        svgNode.setAttribute("class", "graph-node mastered");
    }

    // Handle cascading graph dependency state logic
    if (skillName === "SQL") {
        // Unlock Deep Learning
        const dlNode = document.getElementById("node-dl");
        dlNode.setAttribute("class", "graph-node beginner");
        GRAPH_NODES["Deep Learning"].status = "Beginner";
        
        document.getElementById("line-ml-dl").setAttribute("class", "connector-line active-line");
        document.getElementById("line-sql-dl").setAttribute("class", "connector-line active-line");
        
        // Update Twin state scores if active user is Arjun
        if (activeStudent === "arjun") {
            const currentProfile = STUDENT_PROFILES["arjun"];
            currentProfile.employability = 92;
            currentProfile.reasoning = "Arjun has resolved SQL dependency. Career outcome metrics show a positive SHAP correlation. Fully compatible with mid-level backend configurations.";
            currentProfile.intervention = "Recommendation: Build a multi-agent backend structure to unlock MLOps tracks.";
            
            // Re-render core stats page
            loadProfile("arjun");
        }
    } else if (skillName === "Deep Learning") {
        const mlopsNode = document.getElementById("node-mlops");
        mlopsNode.setAttribute("class", "graph-node beginner");
        GRAPH_NODES["MLOps"].status = "Beginner";
        document.getElementById("line-dl-mlops").setAttribute("class", "connector-line active-line");
    }

    // Refresh details panel
    inspectSkill(skillName);
}

// --- 6. FUTURE SELF SIMULATOR ENGINE ---
function runSimulation(scenarioId) {
    currentScenario = scenarioId;
    const simData = SCENARIO_CALCULATIONS[scenarioId];
    if (!simData) return;

    // Load basic simulation indicators
    const placementContainer = document.getElementById("sim-placement");
    const salaryContainer = document.getElementById("sim-salary");
    const timeContainer = document.getElementById("sim-time");
    
    placementContainer.textContent = simData.placement + "%";
    salaryContainer.textContent = "$" + simData.salary.toLocaleString();
    timeContainer.textContent = simData.time + " Months";

    // Set comparison badge calculations
    const placementDelta = document.getElementById("sim-placement-delta");
    const salaryDelta = document.getElementById("sim-salary-delta");
    const timeDelta = document.getElementById("sim-time-delta");

    const baseVal = SCENARIO_CALCULATIONS.base;

    // Placement difference calculation
    if (scenarioId === "base") {
        placementDelta.textContent = "No Change";
        placementDelta.className = "sim-delta neutral";
        salaryDelta.textContent = "No Change";
        salaryDelta.className = "sim-delta neutral";
        timeDelta.textContent = "No Change";
        timeDelta.className = "sim-delta neutral";
    } else {
        const placementDiff = simData.placement - baseVal.placement;
        placementDelta.textContent = `+${placementDiff}% Impact`;
        placementDelta.className = "sim-delta up";

        const salaryDiff = simData.salary - baseVal.salary;
        salaryDelta.textContent = `+$${salaryDiff.toLocaleString()} CAGR`;
        salaryDelta.className = "sim-delta up";

        const timeDiff = (baseVal.time - simData.time).toFixed(1);
        timeDelta.textContent = `-${timeDiff} Mo Faster`;
        timeDelta.className = "sim-delta up";
    }

    // Skills Delta Output
    const deltaList = document.getElementById("delta-skills-list");
    deltaList.innerHTML = "";
    if (simData.skills.length === 0) {
        deltaList.innerHTML = `<div class="delta-empty-state">No skill upgrades injected. Using base profile.</div>`;
    } else {
        simData.skills.forEach(sk => {
            const chip = document.createElement("span");
            chip.className = "delta-item";
            chip.textContent = "+ " + sk;
            deltaList.appendChild(chip);
        });
    }

    // Progression roadmap string updates
    document.getElementById("sim-role-progression").innerHTML = simData.progression;

    // Dynamic 5-year bar heights and text scaling
    const bars = ["chart-y1", "chart-y2", "chart-y3", "chart-y4", "chart-y5"];
    bars.forEach((barId, idx) => {
        const val = simData.chart[idx];
        const barElem = document.getElementById(`${barId}-bar`);
        const valElem = document.getElementById(`${barId}-val`);
        
        valElem.textContent = `$${val}K`;
        
        // Scaled height calculation (assuming max visual height of 95% at 290k)
        const percentHeight = Math.round((val / 290) * 95);
        barElem.style.height = percentHeight + "%";
    });
}

function resetSimulation() {
    // Re-active current baseline button on load
    const scenarioBtns = document.querySelectorAll(".scenario-btn");
    scenarioBtns.forEach(btn => btn.classList.remove("active"));
    document.getElementById("btn-scenario-base").classList.add("active");
    runSimulation("base");
}

// --- 7. MULTI-AGENT CHAT INTERACTION ENGINE ---
function updateChatHeader() {
    const iconMap = {
        orchestrator: '<i class="fa-solid fa-brain"></i>',
        career: '<i class="fa-solid fa-compass"></i>',
        resume: '<i class="fa-solid fa-file-invoice"></i>',
        interview: '<i class="fa-solid fa-comments"></i>',
        skill: '<i class="fa-solid fa-arrow-down-up-lock"></i>'
    };

    const titleMap = {
        orchestrator: "Orchestrator Agent",
        career: "Career Advisor Agent",
        resume: "Resume Analysis Agent",
        interview: "Mock Interview Coach",
        skill: "Skill Gap Agent"
    };

    document.getElementById("chat-agent-icon").innerHTML = iconMap[activeAgent];
    document.getElementById("chat-agent-title").textContent = titleMap[activeAgent];

    // Append greeting message
    const msgLog = document.getElementById("chat-messages");
    const welcomeText = AGENT_RESPONSES[activeAgent].welcome;
    
    const div = document.createElement("div");
    div.className = "message system";
    div.innerHTML = `<div class="msg-content">${welcomeText}</div>`;
    msgLog.appendChild(div);
    msgLog.scrollTop = msgLog.scrollHeight;
}

function sendMessage() {
    const inputField = document.getElementById("chat-user-input");
    const userText = inputField.value.trim();
    if (!userText) return;

    // Append user input UI message
    const msgLog = document.getElementById("chat-messages");
    const userDiv = document.createElement("div");
    userDiv.className = "message user";
    userDiv.innerHTML = `<div class="msg-content">${userText}</div>`;
    msgLog.appendChild(userDiv);
    
    // Clear field
    inputField.value = "";
    msgLog.scrollTop = msgLog.scrollHeight;

    // Multi-Agent responding algorithm simulation (delay to mimic calculation)
    setTimeout(() => {
        const agentDiv = document.createElement("div");
        agentDiv.className = "message system";
        
        let response = "";
        const lowerText = userText.toLowerCase();

        // Process message queries dynamically depending on query content
        if (lowerText.includes("resume") || lowerText.includes("cv")) {
            response = getAgentResponse("resume", "Your current Resume Score matches standard configurations: 78/100. Key areas needed are standardizing your Github links and resolving beginner level SQL states.");
        } else if (lowerText.includes("prerequisite") || lowerText.includes("gap") || lowerText.includes("block") || lowerText.includes("sql")) {
            response = getAgentResponse("skill", "Graph check indicates that SQL is blocked for Deep Learning and MLOps nodes. Resolving this enables advanced machine learning trajectories.");
        } else if (lowerText.includes("career") || lowerText.includes("salary") || lowerText.includes("predict")) {
            response = getAgentResponse("career", "Trajectory check shows a current median range of $95,000. Upgrading to Scenario A (Generative AI Developer) yields +$30k starting compensation.");
        } else if (lowerText.includes("interview") || lowerText.includes("practice") || lowerText.includes("question")) {
            response = getAgentResponse("interview", "Starting Python dry run. Code a fast function that takes a linked list node and checks for loops. Send code logic.");
        } else if (lowerText.includes("improve") || lowerText.includes("placement") || lowerText.includes("what should i learn")) {
            response = getAgentResponse("orchestrator", "Routing across agents: Career agent recommends acquiring contemporary framework skillsets. Project Advisor suggests creating 2 React based repositories to highlight Skill weights.");
        } else {
            response = AGENT_RESPONSES[activeAgent].fallback;
        }

        agentDiv.innerHTML = `<div class="msg-content">${response}</div>`;
        msgLog.appendChild(agentDiv);
        msgLog.scrollTop = msgLog.scrollHeight;
    }, 800);
}

function getAgentResponse(targetAgent, responseText) {
    if (activeAgent === targetAgent) {
        return responseText;
    }
    // If routing through orchestrator to another agent
    return `<strong>[Orchestrated via ${targetAgent.charAt(0).toUpperCase() + targetAgent.slice(1)} Agent]:</strong> ${responseText}`;
}
