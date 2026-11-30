import { Link } from "react-router-dom";
import arrow from "../../assets/icons/arrow-right.svg";
import { useScrollReveal } from "../../components/ui/useScrollReveal";

const skills = [
  {
    category: "Desenvolvimento Full Stack",
    icon: <path d="m7 8-4 4 4 4m10-8 4 4-4 4m-3-9-4 10" />,
    details: ["React", "Next.js", "JavaScript", "TypeScript", "Node.js", "PHP", "APIs REST", "Tailwind CSS"],
  },
  {
    category: "Dados e Persistência",
    icon: (
      <>
        <ellipse cx="12" cy="5" rx="7" ry="3" />
        <path d="M5 5v14a7 3 0 0 0 14 0V5M5 12a7 3 0 0 0 14 0" />
      </>
    ),
    details: ["SQL", "PostgreSQL", "Prisma", "Supabase", "Modelagem de dados"],
  },
  {
    category: "Engenharia de Software",
    icon: <path d="M3 10h18l-5-5H8l-5 5Zm1 4h16M6 18h12" />,
    details: ["SOLID", "Clean Code", "Componentização", "Testes", "Arquitetura"],
  },
  {
    category: "Infraestrutura e DevOps",
    icon: (
      <>
        <rect x="3" y="3" width="18" height="7" rx="2" />
        <rect x="3" y="14" width="18" height="7" rx="2" />
        <path d="M7 6.5h.01M7 17.5h.01" />
      </>
    ),
    details: ["Git", "GitHub", "Docker", "Linux", "Vercel", "CI/CD"],
  },
  {
    category: "Inteligência Artificial Aplicada",
    icon: <path d="M12 5a3 3 0 0 0-6 0 3.5 3.5 0 0 0-2 6 3.5 3.5 0 0 0 1 6 3.5 3.5 0 0 0 7 1Zm-5 3a3 3 0 0 0 2 3m-4 6a4 4 0 0 0 3-2m4-7h4l2-3m-6 7h7m-7 4h4l2 3m1-7h2" />,
    details: ["LLMs", "RAG", "Computer Vision", "Machine Learning", "Pose Estimation"],
  },
  {
    category: "Cibersegurança",
    icon: <path d="M12 22c5-2 8-5.5 8-10V6l-8-4-8 4v6c0 4.5 3 8 8 10Zm-3-10 2 2 4-4" />,
    details: ["Web Security", "OWASP Top 10", "API Security", "Secure Coding"],
  },
];

function SkillsPreviewSection() {
  const cardsRef = useScrollReveal({ selector: ".skill-card-reveal", stagger: 80 });

  return (
    <section className="font-inter text-sm px-6 mt-6 md:px-12 lg:w-full lg:max-w-480 lg:mx-auto">
      <div className="flex justify-between gap-3">
        <h2 className="font-bold text-xl">habilidades técnicas</h2>
        <Link to="/skills" className="text-link-hover flex shrink-0 items-center text-gray-500">
          <span className="flex items-center">
            ver todas <img src={arrow} alt="" className="w-4 h-4" />
          </span>
        </Link>
      </div>

      <div ref={cardsRef} className="mt-6 grid gap-3 md:grid-cols-2">
        {skills.map(({ category, icon, details }) => (
          <div key={category} className="skill-card-reveal rounded-lg border border-gray-500 p-3 text-gray-500">
            <svg
              aria-hidden="true"
              className="mb-2 size-5 text-black"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              {icon}
            </svg>
            <h3 className="text-lg text-black">{category}</h3>
            <ul className="mt-2 flex flex-wrap gap-x-3 gap-y-2 text-sm">
              {details.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsPreviewSection;
