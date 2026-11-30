import arrow from "../../assets/icons/arrow-right.svg";
import { Link } from "react-router-dom";

function SkillsPreviewSection() {
  return (
    <>
      <div className="font-inter  text-sm px-6 mt-6 md:px-12 lg:w-full lg:max-w-480 lg:mx-auto">
        <div className="flex justify-between mb-4">
          <h2 className="font-bold text-xl">habilidades técnicas</h2>
          <Link to={"/skills"} className="text-link-hover flex items-center text-gray-500">
            <span className="flex items-center">
              ver todos <img src={arrow} alt="" className="w-4 h-4" />
            </span>
          </Link>
        </div>

        <div className="grid gap-5 font-firaCode lg:grid-cols-2 gap-x-12">
          <div>
            <h3 className="text-gray-500 mb-2">FRONTEND</h3>
            <div className="grid gap-1">
              <div className="flex justify-between items-center">
                <p>React / Next.js</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "60%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>JavaScript</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "80%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>CSS / Tailwind</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "75%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-gray-500 mb-2">BACKEND</h3>
            <div className="grid gap-1">
              <div className="flex justify-between items-center">
                <p>Node.js</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "70%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>APIs REST</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "60%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>Database (SQL / NoSQL)</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "35%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-gray-500 mb-2">IA & DADOS</h3>
            <div className="grid gap-1">
              <div className="flex justify-between items-center">
                <p>OpenAI API</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "30%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>Chatbots AI</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "35%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>Automações com IA</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "25%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="text-gray-500 mb-2">FERRAMENTAS</h3>
            <div className="grid gap-1">
              <div className="flex justify-between items-center">
                <p>VS Code</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "90%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>Git / GitHub</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "70%" }}
                  ></div>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <p>Figma</p>
                <div className="bg-gray-300 h-1 w-40 rounded-2xl">
                  <div
                    className="bg-green-500 h-full rounded-2xl"
                    style={{ width: "55%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default SkillsPreviewSection;
