import { useRef } from "react";
import { Gsap } from "../utils/gsapAnimate";

// Brand icons
import {
    SiPython, SiStreamlit, SiPlotly, SiScikitlearn, SiReact, SiVite, SiJavascript, SiTypescript,
    SiFastapi, SiNodedotjs, SiMysql, SiSqlite, SiSupabase, SiDocker, SiGit, SiGithub,
    SiFirebase, SiRender, SiTryhackme, SiVirustotal,
    SiLinux, SiKalilinux, SiJira, SiPostgresql,
} from "react-icons/si";
import { Radar, KeyRound, ChartNetwork, AppWindow } from "lucide-react";

const stackCategories = [
    {
        title: "Software",
        skills: [
            { name: "Python", icon: SiPython },
            { name: "JavaScript", icon: SiJavascript },
            { name: "TypeScript", icon: SiTypescript },
            { name: "React", icon: SiReact },
            { name: "Vite", icon: SiVite },
            { name: "FastAPI", icon: SiFastapi },
            { name: "Node.js", icon: SiNodedotjs },
        ],
    },
    {
        title: "Data",
        skills: [
            { name: "scikit-learn", icon: SiScikitlearn },
            { name: "Streamlit", icon: SiStreamlit },
            { name: "Plotly", icon: SiPlotly },
            { name: "D3", icon: ChartNetwork },
            { name: "PostgreSQL", icon: SiPostgresql },
            { name: "MySQL", icon: SiMysql },
            { name: "SQLite", icon: SiSqlite },
        ],
    },
    {
        title: "Security",
        skills: [
            { name: "Kali Linux", icon: SiKalilinux },
            { name: "Nmap", icon: Radar },
            { name: "TryHackMe", icon: SiTryhackme },
            { name: "VirusTotal", icon: SiVirustotal },
            { name: "Encryption", icon: KeyRound },
        ],
    },
    {
        title: "Systems",
        skills: [
            { name: "Linux", icon: SiLinux },
            { name: "Windows", icon: AppWindow },
            { name: "Docker", icon: SiDocker },
            { name: "Supabase", icon: SiSupabase },
            { name: "Firebase", icon: SiFirebase },
            { name: "Render", icon: SiRender },
            { name: "Git", icon: SiGit },
            { name: "GitHub", icon: SiGithub },
            { name: "Jira", icon: SiJira },
        ],
    },
];

const TechStack = () => {
    const containerRef = useRef(null);

    return (
        <section id="tech-stack-section" ref={containerRef} className="pt-20 md:pt-24 lg:pt-32 pb-24 md:pb-32 lg:pb-24 w-full relative bg-[#0A0A0A] overflow-hidden">

            <div className="max-w-[1400px] 2xl:max-w-[1600px] mx-auto px-6 md:px-12 relative z-10">

                {/* ── SECTION HEADER ── */}
                <Gsap.div
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="flex lg:hidden items-center gap-4 mb-20 md:mb-32"
                >
                    <div className="w-2 h-2 bg-lime-400 rounded-full" />
                    <span className="font-mono text-[12px] md:text-xs font-bold uppercase tracking-[0.18em] md:tracking-[0.26em] text-white/70">
                        03. Tools
                    </span>
                    <div className="flex-1 h-[1px] bg-white/10" />
                </Gsap.div>

                {/* Main Content Area */}
                <div className="grid lg:grid-cols-[1fr_2.2fr] gap-16 items-start">

                    {/* Left side: Sticky Title area */}
                    <div className="flex flex-col pt-4 lg:pt-0">
                        <Gsap.h2
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                            className="text-3xl sm:text-5xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.98] sm:leading-[0.95] text-white"
                        >
                            My <br />
                            <span className="text-lime-400">tools.</span>
                        </Gsap.h2>

                        <Gsap.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2, duration: 0.8 }}
                            className="mt-6 md:mt-8 font-sans text-sm md:text-base text-white/70 leading-7 md:leading-8 max-w-sm"
                        >
                            <p>
                                What I have used in my projects, coursework and labs.
                            </p>
                        </Gsap.div>
                    </div>

                    {/* Right side: Table List */}
                    <div className="flex flex-col border-t border-white/10">
                        {stackCategories.map((category, index) => (
                            <Gsap.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="group border-b border-white/10 py-8 md:py-12 lg:py-7 flex flex-col md:flex-row gap-6 md:gap-12 transition-colors hover:bg-white/[0.02] -mx-4 px-4 sm:px-4 cursor-default"
                            >
                                <div className="md:w-1/3 lg:w-44 shrink-0 flex flex-col gap-2">
                                    <h4 className="text-xl md:text-2xl font-bold uppercase text-white tracking-tight group-hover:text-lime-400 transition-colors">
                                        {category.title}
                                    </h4>
                                </div>

                                <div className="md:w-2/3 lg:w-auto lg:flex-1 flex flex-wrap gap-3 items-center">
                                    {category.skills.map((skill, idx) => {
                                        const IconComponent = skill.icon;
                                        return (
                                            <div
                                                key={idx}
                                                className="flex items-center gap-2.5 border border-white/20 rounded-lg px-4 py-3 text-white hover:border-lime-400 transition-colors"
                                            >
                                                <IconComponent className="w-5 h-5 text-lime-400" aria-hidden="true" />
                                                {skill.name}
                                            </div>
                                        );
                                    })}
                                </div>
                            </Gsap.div>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default TechStack;
