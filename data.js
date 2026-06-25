/* ============================================================
   js/data.js
   The content. Add or edit resources here — see README.md.
   ============================================================ */

const SITE_DATA = {
  stages: [
    {
      id: "primary",
      rung: "01",
      label: "Primary",
      gradeRange: "Class 1–5",
      tagline: "Reading, counting, and curiosity — built before anything else.",
      color: "#2F6B45",
      resources: [
        {
          name: "TeleSchool",
          type: "TV + YouTube",
          cost: "Free",
          desc: "Government broadcast channel with grade-wise video lessons aligned to the national curriculum, aired on PTV and streamed on YouTube.",
          link: "https://www.youtube.com/@TeleSchoolPakistan",
          tags: ["All subjects", "Urdu", "English", "Broadcast"]
        },
        {
          name: "Sabaq Foundation",
          type: "Web video lessons",
          cost: "Free",
          desc: "Thousands of short curriculum-mapped video lessons in Urdu and English for Sindh, Punjab, and Federal boards, from Class 1 onward.",
          link: "https://www.sabaq.pk/",
          tags: ["Math", "Science", "Urdu medium"]
        },
        {
          name: "Taleemabad",
          type: "App + Web",
          cost: "Free (core content)",
          desc: "Animated lessons and practice activities for younger grades, built around the Single National Curriculum, usable without a constant internet connection.",
          link: "https://taleemabad.com/",
          tags: ["SNC", "Animated", "Offline-friendly"]
        },
        {
          name: "Khan Academy (Early Grades)",
          type: "Web + App",
          cost: "Free",
          desc: "Self-paced math and reading practice with instant feedback, useful for building fluency at a child's own speed outside the classroom.",
          link: "https://www.khanacademy.org/",
          tags: ["Math", "Practice", "Self-paced"]
        }
      ]
    },
    {
      id: "middle",
      rung: "02",
      label: "Middle",
      gradeRange: "Class 6–8",
      tagline: "Where subjects start to branch, and exam habits start to form.",
      color: "#2F6B45",
      resources: [
        {
          name: "Sabaq Foundation",
          type: "Web video lessons",
          cost: "Free",
          desc: "Subject-wise video lessons for Classes 6–8 across major boards, organised by chapter so they line up with school textbooks.",
          link: "https://www.sabaq.pk/",
          tags: ["Math", "Science", "Board-aligned"]
        },
        {
          name: "TeleSchool",
          type: "TV + YouTube",
          cost: "Free",
          desc: "Continues the same grade-wise lesson format into middle school, with dedicated slots for science and mathematics.",
          link: "https://www.youtube.com/@TeleSchoolPakistan",
          tags: ["Science", "Math", "Broadcast"]
        },
        {
          name: "Khan Academy",
          type: "Web + App",
          cost: "Free",
          desc: "Full middle-school math and pre-algebra tracks with mastery checks, plus an introduction to basic computing and biology.",
          link: "https://www.khanacademy.org/",
          tags: ["Math", "Pre-algebra", "Science"]
        },
        {
          name: "ILMx Lab (PEEF / Punjab resources)",
          type: "Web",
          cost: "Free",
          desc: "Past papers and topic-wise notes contributed by teachers for Punjab textbook board syllabi, useful for revision and homework practice.",
          link: "https://www.ilmkidunya.com/",
          tags: ["Past papers", "Notes", "Punjab board"]
        }
      ]
    },
    {
      id: "secondary",
      rung: "03",
      label: "Secondary",
      gradeRange: "Class 9–10",
      tagline: "Matric years — the first board exams, and the first real stakes.",
      color: "#2F6B45",
      resources: [
        {
          name: "Sabaq Foundation",
          type: "Web video lessons",
          cost: "Free",
          desc: "Matric-level video lessons for Physics, Chemistry, Biology, and Math, taught chapter by chapter against the board syllabus.",
          link: "https://www.sabaq.pk/",
          tags: ["Physics", "Chemistry", "Biology", "Math"]
        },
        {
          name: "ilmkidunya Past Papers",
          type: "Web archive",
          cost: "Free",
          desc: "A large, free archive of past board papers, model papers, and guess papers organised by board, year, and subject for Class 9 and 10.",
          link: "https://www.ilmkidunya.com/pastpapers.aspx",
          tags: ["Past papers", "Matric", "All boards"]
        },
        {
          name: "Khan Academy",
          type: "Web + App",
          cost: "Free",
          desc: "Algebra, geometry, and introductory physics and chemistry content that maps closely onto matric-level coursework, with worked examples.",
          link: "https://www.khanacademy.org/",
          tags: ["Algebra", "Physics", "Chemistry"]
        },
        {
          name: "PhET Interactive Simulations",
          type: "Web simulations",
          cost: "Free",
          desc: "Interactive science simulations from the University of Colorado Boulder, useful for visualising physics and chemistry concepts without lab equipment.",
          link: "https://phet.colorado.edu/",
          tags: ["Physics", "Chemistry", "Simulations"]
        }
      ]
    },
    {
      id: "intermediate",
      rung: "04",
      label: "Intermediate",
      gradeRange: "Class 11–12",
      tagline: "FSc, FA, and ICS — the subjects that decide which door opens next.",
      color: "#2F6B45",
      resources: [
        {
          name: "Sabaq Foundation",
          type: "Web video lessons",
          cost: "Free",
          desc: "Intermediate-level lessons for FSc Pre-Medical and Pre-Engineering subjects, covering Physics, Chemistry, Biology, and Math chapter by chapter.",
          link: "https://www.sabaq.pk/",
          tags: ["FSc", "Pre-Medical", "Pre-Engineering"]
        },
        {
          name: "ilmkidunya Past Papers",
          type: "Web archive",
          cost: "Free",
          desc: "Past papers for Part I and Part II across boards, plus solved numericals for Physics and Chemistry that mirror typical exam patterns.",
          link: "https://www.ilmkidunya.com/pastpapers.aspx",
          tags: ["Past papers", "Part I & II"]
        },
        {
          name: "Khan Academy",
          type: "Web + App",
          cost: "Free",
          desc: "Calculus, statistics, and AP-level science content that goes deeper than matric-level material, useful as a supplement to FSc coursework.",
          link: "https://www.khanacademy.org/",
          tags: ["Calculus", "Statistics", "Science"]
        },
        {
          name: "MIT OpenCourseWare",
          type: "Web courses",
          cost: "Free",
          desc: "Full university-level lecture notes, problem sets, and video lectures, openly published — a serious head start for students planning to study engineering or science.",
          link: "https://ocw.mit.edu/",
          tags: ["University-level", "Engineering", "Physics"]
        }
      ]
    },
    {
      id: "higher",
      rung: "05",
      label: "Higher Education",
      gradeRange: "Undergrad & up",
      tagline: "Degrees, certificates, and the skills that show up on a CV.",
      color: "#2F6B45",
      resources: [
        {
          name: "HEC–Coursera National Skills Programme",
          type: "Web courses",
          cost: "Free (via HEC partnership)",
          desc: "Higher Education Commission partnership giving Pakistani students free access to selected Coursera courses and certificates, usually run in limited-time cohorts.",
          link: "https://hec.gov.pk/",
          tags: ["Certificates", "Coursera", "Time-limited"]
        },
        {
          name: "MIT OpenCourseWare",
          type: "Web courses",
          cost: "Free",
          desc: "Complete course materials from MIT's actual curriculum, including assignments and exams, across nearly every undergraduate subject.",
          link: "https://ocw.mit.edu/",
          tags: ["Undergraduate", "All subjects"]
        },
        {
          name: "edX",
          type: "Web courses",
          cost: "Free to audit",
          desc: "University-run courses from institutions like Harvard and Berkeley that can be audited at no cost — you only pay if you want a verified certificate.",
          link: "https://www.edx.org/",
          tags: ["Audit free", "University courses"]
        },
        {
          name: "freeCodeCamp",
          type: "Web + certification",
          cost: "Free",
          desc: "Self-paced coding curriculum covering web development, data analysis, and machine learning, ending in free certifications recognised by employers.",
          link: "https://www.freecodecamp.org/",
          tags: ["Coding", "Certificates", "Self-paced"]
        },
        {
          name: "Cisco Networking Academy (MOFEPT)",
          type: "Web + certification",
          cost: "Free",
          desc: "Government-backed IT and networking courses delivered through Cisco's academy programme, aimed at building employable digital skills.",
          link: "https://www.netacad.com/",
          tags: ["IT skills", "Networking", "Certificates"]
        }
      ]
    }
  ],

  scholarships: [
    {
      name: "HEC Need-Based Scholarship Programme",
      desc: "Federal financial aid for undergraduate students with demonstrated financial need, covering tuition and a stipend at partner universities.",
      link: "https://hec.gov.pk/english/scholarshipsgrants/Pages/default.aspx"
    },
    {
      name: "PEEF Scholarships (Punjab Educational Endowment Fund)",
      desc: "Need-based scholarships for Punjab-domiciled students at intermediate, undergraduate, and professional degree level.",
      link: "https://peef.org.pk/"
    },
    {
      name: "Benazir Income Support Programme — Waseela-e-Taleem",
      desc: "Conditional cash transfers to keep children from low-income families enrolled in school, tied to verified attendance.",
      link: "https://bisp.gov.pk/"
    },
    {
      name: "Ehsaas Undergraduate Scholarship",
      desc: "Federal undergraduate scholarship for students from low-income households, covering tuition and living costs at public universities.",
      link: "https://hec.gov.pk/english/scholarshipsgrants/Pages/Ehsaas-Undergraduate-Scholarship-Program.aspx"
    },
    {
      name: "USEFP — Fulbright & EducationUSA Advising",
      desc: "Free advising on US graduate study options for Pakistani students, alongside the competitive Fulbright scholarship for postgraduate study.",
      link: "https://www.usefp.org/"
    },
    {
      name: "Sindh Endowment Fund Scholarships",
      desc: "Need- and merit-based financial aid for Sindh-domiciled students pursuing higher education within Pakistan and abroad.",
      link: "https://sef.org.pk/"
    }
  ]
};
