const EXAM_DATA = {
  code: "HPGD3203",
  title: "Emerging Technologies in Teaching and Learning — Final Examination",
  institution: "Open University Malaysia · Information Technology",
  marksPerQuestion: 2,
  caseStudy: {
    title: "Case Study: Science Instruction at SK Taman Cahaya",
    paragraphs: [
      "Cikgu Ahmad is a Science teacher at SK Taman Cahaya. He is preparing a unit on the 'Solar System' for his Year 5 students. The school recently upgraded its infrastructure to include high-speed wireless broadband and provided tablets for every student in his class.",
      "To plan his unit, Ahmad uses the ASSURE model. He starts by identifying that his students have varied prior knowledge of space; some are highly motivated by visual media while others prefer hands-on activities. He decides to implement a blended learning approach.",
      "He curates several videos from YouTube licensed under Creative Commons and finds a digital simulation that allows students to manipulate planet orbits. For the final assessment, instead of a written test, he asks students to work in groups to create a digital story or a podcast explaining the life cycle of a star."
    ]
  },
  questions: [
    {
      id: 1,
      question: "According to Bloom's digital taxonomy, which cognitive process are Cikgu Ahmad's students primarily engaged in when they produce a podcast or digital story to demonstrate their learning?",
      options: ["Analyzing", "Understanding", "Remembering", "Creating"],
      answerIndex: 3,
      explanation: "Producing original digital artifacts such as podcasts or digital stories represents 'Creating' — the highest cognitive level in Bloom's Digital Taxonomy."
    },
    {
      id: 2,
      question: "Cikgu Ahmad's approach of letting students work in groups to find solutions and create content aligns with which 21st-century learning theory?",
      options: ["Connectivism", "Direct Instruction", "Linguistic Determinism", "Behaviorism"],
      answerIndex: 0,
      explanation: "Connectivism is the 21st-century digital-age learning theory emphasizing collaborative networks, peer interaction, and shared knowledge creation."
    },
    {
      id: 3,
      question: "Cikgu Ahmad uses YouTube videos released under an open license. Within the 4Rs framework of OERs, which right allows him to translate the video subtitles into the local language to make them more accessible?",
      options: ["Remix", "Redistribute", "Review", "Reuse"],
      answerIndex: 0,
      explanation: "Among the listed options, 'Remix' covers adapting and combining content (such as adding translated subtitles) into a new version. (Note: In David Wiley's standard 4Rs framework—Reuse, Revise, Remix, Redistribute—translation specifically falls under 'Revise', which is omitted here.)"
    },
    {
      id: 4,
      question: "If Cikgu Ahmad wanted to use a Web 2.0 tool that allows his students to collaboratively build a central database of Solar System facts where any student can edit or add new pages, which tool would be most appropriate?",
      options: ["A Podcast", "A Wiki", "An RSS Aggregator", "A Blog"],
      answerIndex: 1,
      explanation: "A Wiki is designed for collaborative knowledge building, allowing multiple users to create, edit, and organize interlinked pages in a shared database."
    },
    {
      id: 5,
      question: "Cikgu Ahmad decides to enroll in a massive online course to learn advanced AR techniques. What is a primary characteristic of a MOOC that differentiates it from traditional university courses?",
      options: [
        "It offers open access and unlimited participation via the web.",
        "It requires physical attendance at a local campus.",
        "It has limited participation to ensure high fees.",
        "It prohibits any form of peer-to-peer interaction."
      ],
      answerIndex: 0,
      explanation: "A MOOC (Massive Open Online Course) is characterized by open web access and scalable, unlimited participation."
    },
    {
      id: 6,
      question: "To increase engagement during his live Science session, Ahmad wants to conduct a quick, gamified quiz on the tablets. Which online teaching tool is best suited for this?",
      options: ["Dropbox", "Kahoot", "Google Docs", "Piktochart"],
      answerIndex: 1,
      explanation: "Kahoot is a game-based learning platform specifically built for live, interactive, gamified classroom quizzes."
    },
    {
      id: 7,
      question: "In the scenario, Ahmad identifies that his students have varied prior knowledge and different media preferences. Which step of the ASSURE model does this represent?",
      options: ["Require Learner Participation", "Analyze Learners", "Utilize Technology", "Select Strategies"],
      answerIndex: 1,
      explanation: "The first step of the ASSURE model ('Analyze Learners') involves examining students' entry competencies, prior knowledge, and learning preferences."
    },
    {
      id: 8,
      question: "Ahmad needs to evaluate if the AR simulation actually helped students understand the spatial distances between planets. Which evaluation criterion focuses on the tool's impact on learning outcomes?",
      options: ["Potential Effectiveness", "Hardware Requirements", "Ease of Use", "Financial Support"],
      answerIndex: 0,
      explanation: "Potential Effectiveness evaluates whether a digital learning tool actually achieves instructional goals and improves student understanding."
    },
    {
      id: 9,
      question: "Ahmad notices that while his school has high-speed internet, some students from low-income families cannot access the OER materials at home. This issue is best described as:",
      options: ["Data Protection", "Software Licensing", "Digital Equity (Achievement Gap)", "Knowledge Obsolescence"],
      answerIndex: 2,
      explanation: "Digital Equity addresses unequal access to devices, internet connectivity, and digital resources across socioeconomic groups, which can widen the achievement gap."
    },
    {
      id: 10,
      question: "Why should Professional Development (PD) for teachers like Cikgu Ahmad be considered a continuous journey rather than a single destination?",
      options: [
        "Because knowledge and technology in education are constantly emerging and changing.",
        "Because it reduces the workload of teachers in the classroom.",
        "Because the Ministry of Education requires fixed hours every year.",
        "Because educational technologies are static and never change."
      ],
      answerIndex: 0,
      explanation: "Because pedagogical knowledge and educational technologies evolve continuously, educators must pursue ongoing, lifelong Professional Development."
    },
    {
      id: 11,
      question: "The '4 Cs' of 21st-century teaching and learning skills are essential for preparing students for the modern workforce. Which list correctly identifies these skills?",
      options: [
        "Curriculum, Competency, Cooperation, Coordination",
        "Connectivity, Cloud Computing, Content, Character",
        "Calculation, Computation, Coding, Control",
        "Communication, Collaboration, Critical Thinking, Creativity"
      ],
      answerIndex: 3,
      explanation: "The 4 Cs of 21st-century learning are Communication, Collaboration, Critical Thinking, and Creativity."
    },
    {
      id: 12,
      question: "In a blended learning environment, the 'Flipped Classroom' model typically requires students to perform which activity at home?",
      options: [
        "View a video lecture or instructional content.",
        "Engage in peer evaluation of project presentations.",
        "Conduct a complex physical science experiment.",
        "Lead a group debate on a new topic."
      ],
      answerIndex: 0,
      explanation: "In a Flipped Classroom, direct instruction (such as watching video lectures) occurs at home so class time can be devoted to active, hands-on learning."
    },
    {
      id: 13,
      question: "Which characteristic of Open Educational Resources (OERs) ensures that materials are available for users to read, download, copy, print, and distribute for free?",
      options: ["Open Design", "Open Access", "Open Source", "Open Practice"],
      answerIndex: 1,
      explanation: "Open Access ensures that educational resources are freely available online to read, download, copy, print, and distribute without paywalls."
    },
    {
      id: 14,
      question: "Web 2.0 tools shifted the internet experience from a platform of information consumption to one of information __________.",
      options: ["restriction", "deletion", "centralization", "creation and sharing"],
      answerIndex: 3,
      explanation: "Web 2.0 transformed the web from passive consumption (Web 1.0) into a participatory space for user-generated content creation and sharing."
    },
    {
      id: 15,
      question: "Massive Open Online Courses (MOOCs) are increasingly used by teachers for professional development. Which platform is a known provider of MOOCs and course content?",
      options: ["Instagram", "Khan Academy", "RSS Aggregator", "Scribd"],
      answerIndex: 1,
      explanation: "Khan Academy is a prominent open online learning platform providing free structured courses and instructional content."
    },
    {
      id: 16,
      question: "Which online tool would be most appropriate for Cikgu Ahmad to create interactive infographics for his Science lesson?",
      options: ["Sakai", "Blackboard", "Piktochart", "Moodle"],
      answerIndex: 2,
      explanation: "Piktochart is an online design tool built for creating infographics and visual reports, whereas Sakai, Blackboard, and Moodle are Learning Management Systems (LMS)."
    },
    {
      id: 17,
      question: "In the ASSURE model, what does the fifth step 'Require Learner Participation' emphasize to ensure effective learning?",
      options: [
        "Learning must be active and include practice with feedback.",
        "Learning must be strictly textbook-driven.",
        "Learning should be isolated and individualistic.",
        "Learning should be passive, focusing on listening."
      ],
      answerIndex: 0,
      explanation: "'Require Learner Participation' emphasizes active engagement, meaningful practice, and timely feedback to reinforce learning."
    },
    {
      id: 18,
      question: "When evaluating a learning resource like the Solar System simulation, which criterion specifically looks at whether the tool is easy for both teachers and students to navigate?",
      options: ["Quality of Content", "Copyright Status", "Ease of Use", "Potential Effectiveness"],
      answerIndex: 2,
      explanation: "Ease of Use measures usability, intuitive interface design, and how smoothly teachers and students can navigate the resource."
    },
    {
      id: 19,
      question: "What is meant by the 'Knowledge Obsolescence' challenge in technology integration?",
      options: [
        "The inability to find enough data on the internet.",
        "The high cost of purchasing educational textbooks.",
        "The rapid rate at which current information and software become outdated.",
        "The legal restrictions on sharing creative content."
      ],
      answerIndex: 2,
      explanation: "Knowledge Obsolescence refers to how rapidly current technical knowledge, tools, and software become outdated in a fast-moving digital landscape."
    },
    {
      id: 20,
      question: "For an effective PD journey, what is a primary benefit of participating in global networks like iEARN or the GLOBE Project?",
      options: [
        "Reducing the electricity costs of the school.",
        "Collaborative projects and knowledge sharing with a global community.",
        "Automating student grading processes.",
        "Standardizing all exam questions for every subject."
      ],
      answerIndex: 1,
      explanation: "Global educational networks like iEARN and the GLOBE Project enable teachers and students to collaborate on international projects and share knowledge worldwide."
    },
    {
      id: 21,
      question: "According to the NMC Horizon Report, which technology is a 'consumer technology' that is starting to appear in classrooms for project-based learning?",
      options: ["Cloud Computing", "Creative Commons Licenses", "LMS Platforms", "3D videos and drones"],
      answerIndex: 3,
      explanation: "The NMC Horizon Report highlights consumer technologies such as 3D videos and drones entering schools to enrich project-based learning."
    },
    {
      id: 22,
      question: "What is the key difference between 'Push' and 'Pull' learning in a networked world?",
      options: [
        "Push learning occurs only in science, while Pull learning is for history.",
        "Push learning uses only paper, while Pull learning uses only tablets.",
        "Push learning is forced upon students, while Pull learning is selected by the learner.",
        "Push learning is self-directed, while Pull learning is teacher-mandated."
      ],
      answerIndex: 2,
      explanation: "Push learning delivers standardized, predetermined content to students, whereas Pull learning empowers learners to seek and select resources based on their own needs."
    },
    {
      id: 23,
      question: "A Creative Commons license that requires the user to give credit to the original creator is known as:",
      options: ["Non-Commercial", "No Derivatives", "Share Alike", "Attribution"],
      answerIndex: 3,
      explanation: "Attribution (CC BY) requires anyone using the licensed material to give appropriate credit to the original creator."
    },
    {
      id: 24,
      question: "Which Web 2.0 application allows users to store and organize website links online to share with others?",
      options: ["Web Conferencing", "Microblogging", "Social Bookmarking", "Podcasting"],
      answerIndex: 2,
      explanation: "Social Bookmarking tools let users save, tag, organize, and share collections of web links online."
    },
    {
      id: 25,
      question: "Which MOOC type is primarily focused on the social connectivist model, where learning is generated through a network of learners and their interactions?",
      options: ["sMOOC", "xMOOC", "tMOOC", "cMOOC"],
      answerIndex: 3,
      explanation: "cMOOCs (Connectivist MOOCs) emphasize networked, collaborative knowledge creation among learners, unlike instructor-centered xMOOCs."
    },
    {
      id: 26,
      question: "Ahmad wants to create a simple quiz that his students can take on their tablets and receive immediate results. Which tool from the list is a dedicated online quiz maker?",
      options: ["Dropbox", "Piktochart", "Class Marker", "Wikipedia"],
      answerIndex: 2,
      explanation: "ClassMarker is a dedicated online testing and quiz platform offering automated grading and instant feedback."
    },
    {
      id: 27,
      question: "In the ASSURE model, if Ahmad specifies that 'students will be able to identify 8 planets of the Solar System with 100% accuracy', which step is he performing?",
      options: ["Utilize Media", "Select Strategies", "Analyse Learners", "State Objectives"],
      answerIndex: 3,
      explanation: "Defining specific, measurable learning outcomes ('identify 8 planets with 100% accuracy') corresponds to the 'State Objectives' step in ASSURE."
    },
    {
      id: 28,
      question: "When implementing a technology-rich lesson, which evaluation method focuses on whether the content was accurate and current?",
      options: ["Quality of Content", "Ease of Use", "Hardware Evaluation", "Financial Support"],
      answerIndex: 0,
      explanation: "Quality of Content assesses the accuracy, currency, validity, and educational value of a learning resource."
    },
    {
      id: 29,
      question: "Which challenge of technology integration refers to the ethical and legal protection of student records and information?",
      options: ["Professional Development", "Data Protection", "Internet Safety", "Hardware Obsolescence"],
      answerIndex: 1,
      explanation: "Data Protection covers the ethical and legal safeguarding of students' personal data, academic records, and privacy."
    },
    {
      id: 30,
      question: "Effective Professional Development (PD) should help educators transition from being a 'sage on the stage' to a __________.",
      options: ["provider of textbooks", "guide by the side", "technician of hardware", "manager of behavior"],
      answerIndex: 1,
      explanation: "Student-centered teaching shifts the educator's role from a sole lecturer ('sage on the stage') to a facilitator and mentor ('guide by the side')."
    },
    {
      id: 31,
      question: "The 'WE-ALL-LEARN' model identifies 10 learning technology trends. What does the 'E' in 'WE' represent?",
      options: [
        "Electronic Collaboration",
        "E-Books",
        "E-Learning and Blended Learning",
        "Educational Podcasting"
      ],
      answerIndex: 2,
      explanation: "In Curtis Bonk's WE-ALL-LEARN framework, the 'E' in 'WE' (Opener #2) stands for 'E-Learning and Blended Learning' (while the second 'E' in 'LEARN' stands for Electronic Collaboration)."
    },
    {
      id: 32,
      question: "In which blended learning model do students rotate through a physical classroom between stations for online study and face-to-face tuition?",
      options: ["Rotation Model", "Flex Model", "Online Driver Model", "Self-blend Model"],
      answerIndex: 0,
      explanation: "The Rotation Model (including Station Rotation) structures learning so students cycle between online learning stations and face-to-face teacher-led instruction."
    },
    {
      id: 33,
      question: "Which right in the 4Rs framework of OERs allows a user to share the original work with others freely?",
      options: ["Review", "Redistribute", "Remix", "Reuse"],
      answerIndex: 1,
      explanation: "'Redistribute' grants the right to share copies of the original, revised, or remixed OER with others."
    },
    {
      id: 34,
      question: "An RSS Aggregator is a Web 2.0 tool used primarily for __________.",
      options: [
        "editing group wikis",
        "collecting and viewing updates from multiple web sources in one place",
        "blocking social media content in schools",
        "recording high-quality podcasts"
      ],
      answerIndex: 1,
      explanation: "An RSS Aggregator gathers syndicated feeds from multiple blogs, journals, and news websites so users can track updates in a single place."
    },
    {
      id: 35,
      question: "What is the future of MOOCs as predicted in the module?",
      options: [
        "They will likely evolve with more focus on credentialing and professional relevance.",
        "They will become the only form of education available.",
        "They will stop offering free content to ensure higher profits.",
        "They will disappear as traditional universities take over."
      ],
      answerIndex: 0,
      explanation: "MOOCs are expected to continue evolving toward recognized credentials, micro-certifications, and strong alignment with workplace and professional needs."
    },
    {
      id: 36,
      question: "A teacher wants to use an online tool for document collaboration where multiple students can edit the same report simultaneously. Which tool is most suitable?",
      options: ["Kahoot", "Google Docs", "Discovery Education", "Class Marker"],
      answerIndex: 1,
      explanation: "Google Docs enables real-time synchronous collaboration so multiple students can co-author and edit a document at the same time."
    },
    {
      id: 37,
      question: "In the ASSURE model, what is the importance of the 'Utilize Media and Materials' step?",
      options: [
        "It focuses on the teacher lecturing for 40 minutes.",
        "It ensures the teacher previews and prepares the resources before class.",
        "It is where the final grades are assigned to students.",
        "It requires the teacher to ignore the learner characteristics."
      ],
      answerIndex: 1,
      explanation: "Utilizing Media and Materials follows the 5 Ps (Preview, Prepare materials, Prepare environment, Prepare learners, Provide experience) to ensure smooth lesson delivery."
    },
    {
      id: 38,
      question: "Evaluations of learning resources should also consider 'Ease of Use'. Which of the following is a factor in this criterion?",
      options: [
        "The amount of technical support required to run the software.",
        "Whether the teacher has a PhD in Science.",
        "The length of the student's lunch break.",
        "The color of the tablets provided to students."
      ],
      answerIndex: 0,
      explanation: "Ease of Use considers how smoothly a tool operates, including setup complexity, usability, and how much technical support is needed to run it."
    },
    {
      id: 39,
      question: "One significant challenge in technology integration is 'Time in Curriculum'. This primarily refers to:",
      options: [
        "The time it takes for students to walk to the lab.",
        "The difficulty of fitting technology use into a packed syllabus.",
        "The speed of the internet connection in the school.",
        "The time of day the class is scheduled."
      ],
      answerIndex: 1,
      explanation: "'Time in Curriculum' highlights how difficult it can be for teachers to integrate technology-rich activities into an already crowded syllabus."
    },
    {
      id: 40,
      question: "Why must teachers prepare for their students' needs as part of their Professional Development?",
      options: [
        "To justify the increase in school fees.",
        "To align their teaching with 21st-century workforce demands.",
        "To avoid using any technology in the future.",
        "To ensure they can complete administrative paperwork faster."
      ],
      answerIndex: 1,
      explanation: "Understanding and preparing for students' evolving needs enables educators to align classroom practices with 21st-century skills and workforce demands."
    }
  ]
};
