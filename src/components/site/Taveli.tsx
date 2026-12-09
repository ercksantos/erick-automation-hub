import { useRef } from "react";
import { TAVELI } from "@/content/site";
import { gsap, prefersReduced, useGSAP } from "@/lib/motion";
import { CheckIcon, NodeMark } from "./NodeMark";
import { SecTag } from "./SecTag";

// Taveli, produto próprio em desenvolvimento. À esquerda, o que é e por quê; à direita,
// a conversa da professora com o Taveli e o andamento do projeto como uma execução:
// as etapas prontas fecham com check, a atual fica rodando e as próximas aguardam.

const prontas = TAVELI.etapas.filter((e) => e.estado === "ok").length;

const Onda = () => (
  <svg className="tv-audio__wave" viewBox="0 0 120 24" aria-hidden="true" focusable="false">
    {[6, 14, 9, 18, 12, 20, 8, 15, 10, 17, 7, 13, 19, 9, 14, 6, 11, 16, 8, 12].map((h, i) => (
      <rect key={i} x={i * 6} y={12 - h / 2} width="3" height={h} rx="1.5" />
    ))}
  </svg>
);

export const Taveli = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root.current);
      const steps = q(".pstep") as HTMLElement[];
      const count = q("[data-count]")[0] as HTMLElement;
      const final = () => {
        steps.forEach((s) => (s.dataset.state = s.dataset.alvo!));
        count.textContent = String(prontas);
      };
      if (prefersReduced()) {
        final();
        return;
      }

      // a conversa chega mensagem por mensagem
      gsap.from(".tv-chat .msg", {
        y: 14,
        autoAlpha: 0,
        duration: 0.45,
        ease: "power2.out",
        stagger: 0.55,
        scrollTrigger: { trigger: ".tv-chat", start: "top 75%", once: true },
      });

      // o andamento roda em sequência até a etapa atual
      let n = 0;
      const tl = gsap.timeline({ scrollTrigger: { trigger: ".tv-pipe", start: "top 78%", once: true } });
      steps.forEach((s) => {
        const alvo = s.dataset.alvo;
        if (alvo === "wait") return;
        tl.call(() => (s.dataset.state = "run"));
        if (alvo === "ok") {
          tl.call(
            () => {
              s.dataset.state = "ok";
              n += 1;
              count.textContent = String(n);
            },
            [],
            "+=0.6"
          );
        }
      });
    },
    { scope: root }
  );

  return (
    <section className="sec tv" id="taveli" ref={root}>
      <div className="wrap">
        <header className="sec__head">
          <SecTag id="taveli" />
          <h2 className="sec__title">
            {TAVELI.nome}: o diário da turma que vira parecer.
          </h2>
          <p className="sec__lede">{TAVELI.lede}</p>
        </header>

        <div className="tv__grid">
          <div className="tv__about">
            <span className="tv__badge">
              <i aria-hidden="true" />
              {TAVELI.status}
            </span>
            <p className="tv__why">{TAVELI.porque}</p>
            <ul className="job__items tv__points">
              {TAVELI.pontos.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <p className="tv__note">Produto meu, do código à infraestrutura. Feito junto com quem está na sala de aula.</p>
          </div>

          <div className="tv__demo">
            <div className="tv-chat" role="img" aria-label="Exemplo: a professora manda um áudio e um texto, o Taveli registra a observação na criança e no campo certos e avisa quem está sem registro.">
              <div className="wa__head">
                <span className="wa__ava" aria-hidden="true">
                  <NodeMark />
                </span>
                <span className="wa__name">
                  {TAVELI.nome}
                  <small>diário da turma</small>
                </span>
              </div>
              <div className="tv-chat__body" aria-hidden="true">
                {TAVELI.conversa.map((m, i) => (
                  <div className={`msg ${m.de === "prof" ? "msg--tv-prof" : "msg--tv"}`} key={i}>
                    {m.audio ? (
                      <span className="tv-audio">
                        <span className="tv-audio__play" />
                        <Onda />
                        <span className="tv-audio__t">{m.audio}</span>
                      </span>
                    ) : (
                      m.texto!.split("\n").map((l, j) => (
                        <span className="tv-line" key={j}>
                          {l}
                        </span>
                      ))
                    )}
                    <time>{m.hora}</time>
                  </div>
                ))}
              </div>
            </div>

            <div className="pipe tv-pipe">
              <div className="pipe__bar" aria-hidden="true">
                <span className="pipe__name">
                  <NodeMark />
                  taveli / andamento
                </span>
                <span className="pipe__state">
                  <b data-count>0</b> de {TAVELI.etapas.length} etapas
                </span>
              </div>
              <ol className="pipe__list">
                {TAVELI.etapas.map((e, i) => (
                  <li className="pstep" data-state="wait" data-alvo={e.estado} key={e.titulo}>
                    <span className="pstep__icon" aria-hidden="true">
                      <CheckIcon color="#12161c" />
                    </span>
                    <div className="pstep__txt">
                      <h3>
                        <span className="pstep__n" aria-hidden="true">
                          {String(i + 1).padStart(2, "0")}
                        </span>
                        <span className="visually-hidden">
                          {e.estado === "ok" ? "Pronto: " : e.estado === "run" ? "Em andamento: " : "Próximo: "}
                        </span>
                        {e.titulo}
                      </h3>
                      <p>{e.texto}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
