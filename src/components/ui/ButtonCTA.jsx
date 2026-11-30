import HeadShakeLink from "./HeadShakeLink";
import { useScrollReveal } from "./useScrollReveal";

function ButtonCTA() {
  const revealRef = useScrollReveal();

  return (
    <>
      <div className="font-inter  text-sm px-6 mt-12 md:px-12 lg:w-full lg:max-w-480 lg:mx-auto">
        <div
          ref={revealRef}
          className="cta-scroll-reveal bg-mist-100 px-4 py-6 rounded-xl lg:flex lg:justify-between"
          onFocus={(event) => { event.currentTarget.dataset.reveal = "shown"; }}
        >
          <div className="grid mb-4">
            <h2 className="font-bold text-xl">vamos construir algo juntos?</h2>
            <p className="text-gray-500">
              aberto a freelas, colaborações e oportunidades de trabalho
            </p>
          </div>
          <div className="font-firaCode">
            <div className="mt-4 grid grid-cols-2 gap-3 lg:flex lg:items-center">
              <a
                href="https://github.com/lucascorr-eng"
                target="_blank"
                rel="noreferrer"
                className="button-hover group"
              >
                <span className="block rounded-xl border border-gray-400 py-3 text-center group-hover:border-black group-hover:bg-black group-hover:text-white lg:px-5">
                  github
                </span>
              </a>
              <a
                href="https://www.linkedin.com/in/lucas-corr%C3%AAa-b09bbb34a/"
                target="_blank"
                rel="noreferrer"
                className="button-hover group"
              >
                <span className="block rounded-xl border border-gray-400 py-3 text-center group-hover:border-black group-hover:bg-black group-hover:text-white lg:px-5">
                  linkedin
                </span>
              </a>

              <HeadShakeLink
                to={"/contact"}
                className="button-hover mt-3 block w-full col-span-2 lg:mt-0"
                buttonClassName="block rounded-xl py-3 bg-black text-white text-center lg:px-5"
              >
                entrar em contato
              </HeadShakeLink>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default ButtonCTA;
