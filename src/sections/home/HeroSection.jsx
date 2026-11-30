import { Link } from "react-router-dom";
import cvFile from "../../assets/pdfs/cv-template.pdf"
import DividerLine from "../../components/ui/DividerLine";

const codeLines = [
  [["1 ", "text-mist-700"], ["const", "text-purple-400"], [" "], ["dev", "text-blue-400"], [" = {"]],
  [["2 ", "text-mist-700"], ["nome", "text-amber-400"], [": "], ['"Lucas Corrêa"', "text-green-400"], [","]],
  [["3 ", "text-mist-700"], ["stack", "text-amber-400"], [" : [ "], ['"React"', "text-green-400"], [", "], ['"Node"', "text-green-400"], ["]"]],
  [["4 ", "text-mist-700"], ["// sempre aprendendo...", "text-mist-500"]],
  [["5 ", "text-mist-700"], ["}"]],
];

const stats = [
  { value: "10+", label: "projetos" },
  { value: "3 anos", label: "experiências" },
  { value: "+5", label: "tecnologias" },
];

const entranceDuration = 500;
const rightAnimationSpeed = 2.184;
const rightEntranceDuration = entranceDuration / rightAnimationSpeed;
const characterInterval = 29 / rightAnimationSpeed;
const characterDuration = 64 / rightAnimationSpeed;
const lineGap = 36 / rightAnimationSpeed;
const codeTextDelay = 40 / rightAnimationSpeed;
const cardTextDelay = 90 / rightAnimationSpeed;
const cardTextDuration = 300 / rightAnimationSpeed;

const codeSequence = [];
let codeEnd = rightEntranceDuration + codeTextDelay;

for (const line of codeLines) {
  const start = codeEnd + (codeSequence.length ? lineGap : 0);
  let nextCharacter = start;
  const tokens = line.map(([text, className]) => {
    const token = { text, className, start: nextCharacter };
    nextCharacter += Array.from(text).length * characterInterval;
    return token;
  });

  codeSequence.push(tokens);
  codeEnd = nextCharacter - characterInterval + characterDuration;
}

const cardDuration = rightEntranceDuration + cardTextDelay + cardTextDuration;
// The last card's text settles at the same time as the last line of code.
const cardInterval = (codeEnd - cardDuration) / (stats.length - 1);

function RevealCharacters({ text, start, className }) {
  return (
    <span aria-hidden="true" className={className}>
      {Array.from(text, (character, index) => (
        <span
          key={index}
          className="hero-reveal-character"
          style={{ "--hero-delay": `${start + index * characterInterval}ms` }}
        >
          {character}
        </span>
      ))}
    </span>
  );
}

function HeroSection() {
  return (
    <>
      <div
        className="grid overflow-x-clip font-inter text-sm px-6 md:px-12 lg:grid-cols-2 lg:gap-x-8 lg:w-full lg:max-w-480 lg:mx-auto"
        style={{
          "--hero-entrance-duration": `${entranceDuration}ms`,
          "--hero-right-entrance-duration": `${rightEntranceDuration}ms`,
          "--hero-character-duration": `${characterDuration}ms`,
          "--hero-card-text-duration": `${cardTextDuration}ms`,
        }}
      >
        <div className="order-1">
          <div className="hero-enter-left bg-green-100 font-firaCode text-xs font-medium text-green-700 rounded-2xl inline-flex items-center gap-2 px-4 py-1 mb-5" style={{ "--hero-delay": "480ms" }}>
            <span className="h-2 w-2 bg-green-700 rounded-full "></span>
            <p>disponível para trabalho</p>
          </div>
        </div>

        <div className="order-2 lg:order-3 lg:w-70">
          <h1 className="hero-enter-left text-3xl font-bold mb-5">
            Dev <span className="text-green-700">Full Stack</span> & software Engineer
          </h1>
          <p className="hero-enter-left text-gray-500 mb-5" style={{ "--hero-delay": "160ms" }}>
            Desenvolvo aplicações completas, com atenção à experiência do usuário, organização do código e foco em performance e escalabilidade.
          </p>
        </div>

        <div className="hero-enter-right bg-gray-900 text-xs p-3 mb-5 rounded-lg font-firaCode text-white grid gap-1.5 order-3 lg:order-4">
          {codeSequence.map((line) => (
            <p key={line[0].text}>
              <span className="sr-only">{line.map(({ text }) => text).join("")}</span>
              {line.map((token) => (
                <RevealCharacters key={token.start} {...token} />
              ))}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-3 text-center order-4 lg:order-6">
          {stats.map(({ value, label }, index) => {
            const cardStart = index * cardInterval;
            const textStart = cardStart + rightEntranceDuration + cardTextDelay;

            return (
              <div
                key={label}
                className="hero-enter-right bg-mist-100 rounded-xl py-2"
                style={{ "--hero-delay": `${cardStart}ms` }}
              >
                <div className="hero-card-text" style={{ "--hero-delay": `${textStart}ms` }}>
                  <p className="font-bold text-xl">{value}</p>
                  <span className="text-xs text-gray-500">{label}</span>
                </div>
              </div>
            );
          })}
        </div>

        <div className="hero-enter-left mt-8 grid grid-cols-2 gap-3 order-5 lg:order-5 lg:mt-4 lg:flex" style={{ "--hero-delay": "320ms" }}>
          <Link
            to="/projects"
            className="button-hover group block"
          >
            <span className="block rounded-xl bg-black py-3 text-center text-white outline-1 -outline-offset-1 outline-transparent group-hover:bg-white group-hover:text-black group-hover:outline-black lg:px-4">
              ver projetos
            </span>
          </Link>
          <a
            href={cvFile}
            download
            className="button-hover group block"
          >
            <span className="block rounded-xl border border-gray-400 bg-white py-3 text-center text-black group-hover:border-black group-hover:bg-black group-hover:text-white lg:px-4">
              baixar CV
            </span>
          </a>
        </div>
        <div className="lg:order-2"></div>
      </div>

      <div className="mt-8">
        <DividerLine />
      </div>
    </>
  );
}

export default HeroSection;
