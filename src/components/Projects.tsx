import React from "react";

export default function Resume() {
  const liveProjects = [
    { 
      title: "Cleannn", 
      role: "UI/UX Designer",
      date: "02/2025 - Till Date",
      link: "https://www.behance.net/gallery/246226851/CLEANNN-Home-Cleaning-Service-App-UX-Case-Study",
      desc: "Conducted user research to identify pain points and develop user-centric design for a cleaning service platform across the mobile application and website. Led strategy by rapidly iterating prototypes and creating detailed storyboards, wireframes, and high-fidelity designs in Figma. Collaborated with engineers and product managers to refine an engaging user experience.", 
      tags: ["Figma", "User Research", "Prototyping"],
      type: "Live Project"
    },
    { 
      title: "Imperfectly Yours", 
      role: "UI/UX Designer (Freelance) | IIM Ahmedabad",
      date: "10/2024 - 01/2025",
      desc: 'Conducted user research, creating user personas and journey maps. Developed low-fidelity wireframes and high-fidelity prototypes in Figma with dual-interface designs, enabling the development of a responsive, mobile-first interface featuring a cohesive visual identity. Design Philosophy: "Empowering sustainability through intuitive, user-centered design."', 
      tags: ["Mobile-first", "Journey Mapping", "Responsive"],
      type: "Live Project"
    },
    { 
      title: "Mush Skincare Clinic", 
      role: "UI/UX Designer (Freelance)",
      date: "Recent",
      link: "https://www.behance.net/gallery/246228231/Mush-Skincare-Clinic-Website-Design-UX-Case-Study",
      desc: "Designed end-to-end website UX for a modern skincare clinic. Conducted user research to identify key decision-making factors around pricing and trust transparency. Translated findings into a conversion-focused layout featuring services, procedures, and transparent pricing. Designed a frictionless consultation booking flow with a simplified form to reduce drop-off, delivering a clean, trustworthy visual identity.", 
      tags: ["Conversion UX", "Visual Identity", "Figma"],
      type: "Live Project"
    }
  ];

  const workExperience = [
    {
      title: "Rev Athletic Fitness Pvt. Ltd",
      role: "Videographer & Video Editor | Delhi-NCR",
      date: "07/2024 - 12/2024",
      desc: "Visual Storytelling: Designed visually cohesive social media reels, boosting engagement by 40%. Brand Consistency: Directed shoots, ensuring alignment with brand guidelines and user experience narratives. Tool Mastery: Edited videos using Adobe Premiere Pro and After Effects, enhancing the visual appeal.",
      tags: ["Adobe Premiere Pro", "After Effects", "Videography"],
      type: "Work Experience"
    },
    {
      title: "IRCTC",
      role: "Train Manager / Tourism Monitor | Chandigarh",
      date: "01/2024 - 06/2024",
      desc: "User-Centric Problem Solving and Crisis Management: Addressed the needs of 1,400+ passengers, resolving complaints with empathy and efficiency.",
      tags: ["Crisis Management", "User-Centric", "Leadership"],
      type: "Work Experience"
    },
    {
      title: "Brands Over Moon",
      role: "Freelance Digital Marketing Strategist",
      date: "Freelance",
      desc: "SEO Optimization and Data-Driven Design: Improved website traffic by 30% through keyword research and increased followers by 25% by analyzing user engagement metrics to refine social media campaigns.",
      tags: ["SEO", "Data Analytics", "Strategy"],
      type: "Work Experience"
    },
    {
      title: "Independent Event Management",
      role: "Event Management Freelancer",
      date: "Freelance",
      desc: "User Journey Mapping: Orchestrated high-profile events (e.g., Russell Peters’ comedy show), optimizing attendee experiences.",
      tags: ["User Journey Mapping", "Event Optimization"],
      type: "Work Experience"
    }
  ];

  type ExperienceItem = {
    title: string;
    role: string;
    date: string;
    desc: string;
    tags: string[];
    type: string;
    link?: string;
  };

  // Merge into one explicitly typed flow
  const unifiedFlow: ExperienceItem[] = [...liveProjects, ...workExperience];

  const education = [
    { degree: "Google UI/UX Design Professional Certificate", school: "Online", score: "91.75%", desc: "Specialized in user-centered design processes, including personas, journey maps, and usability testing.", year: "2024" },
    { degree: "Digital Marketing Certification", school: "Online", score: "Completed", desc: "Mastered SEO, social media analytics, and campaign optimization.", year: "2021" },
    { degree: "M.A. Tourism", school: "College of Vocational Studies", score: "70%", year: "2019-2021" },
    { degree: "B.A. Tourism & Management", school: "College of Vocational Studies", score: "58%", year: "2015-2018" },
  ];

  const skills = [
    { category: "UI/UX Design", items: ["User Research", "Wireframing", "Prototyping", "Interaction Design", "Information Architecture"] },
    { category: "Design Tools", items: ["Figma", "Adobe XD", "Adobe Photoshop", "Illustrator", "After Effects", "DaVinci Resolve", "Motion Graphics"] },
    { category: "AI Tools", items: ["ChatGPT", "Midjourney", "Adobe Firefly", "Magician (Figma Plugin)"] },
    { category: "AI Skills", items: ["AI-Assisted Research", "Prompt Engineering", "AI Moodboarding"] },
    { category: "Strategy & Leadership", items: ["SEO & Marketing", "Data Analytics", "Cross-functional Collaboration", "Client Communication", "Project Leadership"] },
  ];

  return (
    <section className="relative z-20 bg-[#000000] flex flex-col items-center py-32 px-8 md:px-24 border-t border-white/10 overflow-hidden">
      
      {/* Smooth Gradient Glow to Reflect in the Glass */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gradient-to-b from-indigo-500/10 to-transparent rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-[40%] right-[-10%] w-[600px] h-[600px] bg-fuchsia-500/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full flex flex-col gap-24 relative z-10">
        
        {/* BIO SECTION */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight md:w-1/3">Bio</h2>
          <div className="md:w-2/3 text-gray-300 text-lg leading-relaxed">
            Creative UI/UX Designer with a passion for crafting adaptive, user-centered digital experiences. Proficient in
            translating business goals and user feedback into visually stunning, functional designs. Combines expertise in visual
            storytelling (photography/cinematography) with formal training in UI/UX design (Google Certification and Live project
            Experience) to create engaging, intuitive interfaces. Adept at collaborating with cross-functional teams and
            leveraging design tools like Figma and Adobe Suite to deliver pixel-perfect solutions.
          </div>
        </div>
        
        <hr className="border-white/10" />

        {/* EXPERIENCE & PROJECTS FLOW */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">Experience & Live Projects</h2>
          <div className="flex flex-col gap-16">
            {unifiedFlow.map((item, i) => (
               <div key={i} className="flex flex-col md:flex-row gap-8 md:gap-12 items-start relative group">
                  
                  {/* Left Column: Metadata */}
                  <div className="md:w-1/3 flex flex-col shrink-0 md:sticky md:top-32">
                     <span className="text-sm font-mono text-gray-500 mb-3">{item.date}</span>
                     <h3 className="text-2xl font-bold mb-2 text-white">{item.title}</h3>
                     <p className="text-sm text-blue-400 font-medium mb-4">{item.role}</p>
                     <span className="text-[10px] w-max font-mono uppercase tracking-wider px-2 py-1 bg-white/10 rounded text-gray-400">
                       {item.type}
                     </span>
                  </div>

                  {/* Right Column: Content Card */}
                  <div className="md:w-2/3 relative p-8 rounded-2xl bg-gradient-to-br from-white/[0.15] to-white/[0.03] backdrop-blur-3xl border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),_0_20px_40px_rgba(0,0,0,0.5)] hover:from-white/[0.2] hover:to-white/[0.05] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),_0_20px_40px_rgba(0,0,0,0.6)] transition-all duration-300 w-full flex flex-col overflow-hidden">
                    <p className="text-gray-300 mb-8 leading-relaxed text-base md:text-lg">{item.desc}</p>
                    
                    <div className="flex flex-wrap gap-3 mt-auto">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-xs font-mono tracking-wider px-3 py-1.5 bg-black/40 border border-white/10 rounded text-gray-400">
                          {tag}
                        </span>
                      ))}
                    </div>
                    
                    {item.link && (
                      <a href={item.link} target="_blank" rel="noreferrer" className="inline-block mt-8 px-6 py-2.5 w-max bg-transparent border border-white/20 text-white font-medium rounded hover:bg-white hover:text-black transition-all text-sm">
                        View Project
                      </a>
                    )}
                  </div>
               </div>
            ))}
          </div>
        </div>

        {/* EDUCATION */}
        <div className="flex flex-col md:flex-row gap-8 items-start">
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight md:w-1/3">Education</h2>
          <div className="md:w-2/3 flex flex-col gap-8">
            {education.map((edu, i) => (
              <div key={i} className="border-l-2 border-white/20 pl-6 relative">
                <div className="absolute w-3 h-3 bg-white rounded-full -left-[7px] top-2 shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
                <div className="flex flex-wrap justify-between items-baseline mb-1">
                  <h3 className="text-2xl font-bold">{edu.degree}</h3>
                  <span className="text-gray-500 font-mono text-sm">{edu.year}</span>
                </div>
                <div className="text-xl text-gray-400 mb-2">{edu.school} &bull; <span className="text-white font-medium">{edu.score}</span></div>
                {edu.desc && <p className="text-gray-400 leading-relaxed">{edu.desc}</p>}
              </div>
            ))}
          </div>
        </div>

        <hr className="border-white/10" />

        {/* KEY SKILLS */}
        <div>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-12">Key Skills</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
            {skills.map((skillGroup, i) => (
              <div key={i} className="p-6 rounded-2xl bg-gradient-to-br from-white/[0.15] to-white/[0.03] backdrop-blur-3xl border border-white/20 shadow-[inset_0_1px_1px_rgba(255,255,255,0.5),_0_20px_40px_rgba(0,0,0,0.5)] hover:from-white/[0.2] hover:to-white/[0.05] hover:shadow-[inset_0_1px_2px_rgba(255,255,255,0.7),_0_20px_40px_rgba(0,0,0,0.6)] transition-all duration-300">
                <h3 className="text-xl font-bold mb-6 text-white/90">{skillGroup.category}</h3>
                <ul className="flex flex-col gap-3">
                  {skillGroup.items.map(item => (
                    <li key={item} className="text-gray-300 flex items-center gap-2">
                       <span className="w-1.5 h-1.5 bg-gray-500 rounded-full" />
                       {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
