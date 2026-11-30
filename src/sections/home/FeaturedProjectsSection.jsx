import { useEffect, useRef } from "react";
import arrow from "../../assets/icons/arrow-right.svg";
import DividerLine from "../../components/ui/DividerLine";
import git from "../../assets/icons/git.svg"
import task from "../../assets/icons/task.svg"
import movie from "../../assets/icons/movie.svg"
import { Link } from "react-router-dom";
import { projectDemos } from "../projects/projectDemos";

function FeaturedProjectsSection() {
  const sectionRef = useRef(null);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const section = sectionRef.current;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio < 0.15) return;

      if (section.dataset.reveal === "pending") {
        section.dataset.reveal = "visible";
      }
      observer.disconnect();
    }, { threshold: 0.15 });

    section.dataset.reveal = "pending";
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <div
        ref={sectionRef}
        className="featured-projects-reveal font-inter text-sm px-6 mt-6 md:px-12 lg:w-full lg:max-w-480 lg:mx-auto"
        onFocus={(event) => { event.currentTarget.dataset.reveal = "shown"; }}
      >
        <div className="flex justify-between">
          <h2 className="font-bold text-xl">projetos em destaque</h2>
          <Link to={"/projects"} className="text-link-hover flex items-center text-gray-500">
            <span className="flex items-center">
              ver todos <img src={arrow} alt="" className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="featured-projects-grid grid mt-6 lg:grid lg:grid-cols-3 lg:gap-4">
          <a
            href={projectDemos.githubUserSearch}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir demonstração de GitHub User Search em nova aba"
            className="featured-project-card flex gap-3 border border-gray-500 rounded-xl py-2 mb-6 lg:grid lg:py-0 overflow-hidden"
          >
            <div className="bg-blue-100 w-25 h-35 items-center justify-center flex lg:w-full ">
              <img src={git} alt="" className="w-10 h-10" />
            </div>
            <div className="grid gap-2 text-gray-500 lg:pb-3 lg:px-4">
              <h3 className="text-lg text-black">GitHub User Search</h3>
              <p className="">
                Busca de usuários do GitHub com consumo de API, exibindo
                repositórios e informações em tempo real.
              </p>
              <div className="font-firaCode flex flex-wrap gap-3 items-center">
                <span className="bg-mist-100 px-3 rounded-md">JavaScript </span>
                <span className="bg-mist-100 px-3 rounded-md">React</span>
                <span className="bg-mist-100 px-3 rounded-md">GitHub API</span>
                <span className="bg-mist-100 px-3 rounded-md">CSS</span>
              </div>
            </div>
          </a>
          <a
            href={projectDemos.taskManager}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir demonstração de Task Manager em nova aba"
            className="featured-project-card flex gap-3 border border-gray-500 rounded-xl py-2 mb-6 lg:grid lg:py-0 overflow-hidden"
          >
            <div className="bg-green-100 w-25 h-35 items-center justify-center flex lg:w-full ">
              <img src={task} alt="" className="w-10 h-10" />
            </div>
            <div className="grid gap-2 text-gray-500 lg:pb-3 lg:px-4">
              <h3 className="text-lg text-black">Task Manager</h3>
              <p className="">Aplicação de gerenciamento de tarefas com foco em componentização, estado e persistência local.</p>
              <div className="font-firaCode flex flex-wrap gap-3 items-center">
                <span className="bg-mist-100 px-3 rounded-md">React</span>
                <span className="bg-mist-100 px-3 rounded-md">CSS</span>
              </div>
            </div>
          </a>
          <a
            href={projectDemos.movieSearch}
            target="_blank"
            rel="noreferrer"
            aria-label="Abrir demonstração de Movie & Series Search em nova aba"
            className="featured-project-card flex gap-3 border border-gray-500 rounded-xl py-2 mb-6 lg:grid lg:py-0 overflow-hidden"
          >
            <div className="bg-red-100 w-25 h-35 items-center justify-center flex lg:w-full ">
              <img src={movie} alt="" className="w-10 h-10" />
            </div>
            <div className="grid gap-2 text-gray-500 lg:pb-3 lg:px-4">
              <h3 className="text-lg text-black">Movie & Series Search</h3>
              <p className="">Busca de filmes e séries via API, com exibição dinâmica de dados e interface responsiva.</p>
              <div className="font-firaCode flex flex-wrap gap-3 items-center">
                <span className="bg-mist-100 px-3 rounded-md">JavaScript </span>
                <span className="bg-mist-100 px-3 rounded-md">API REST</span>
                <span className="bg-mist-100 px-3 rounded-md">HTML / CSS</span>
              </div>
            </div>
          </a>
        </div>
      </div>
      <DividerLine />
    </>
  );
}

export default FeaturedProjectsSection;
