import { useRef } from "react";
import { TAVELI } from "@/content/site";
import { gsap, prefersReduced, useGSAP } from "@/lib/motion";
import { CheckIcon, NodeMark } from "./NodeMark";
import { SecTag } from "./SecTag";

// Taveli, produto próprio em desenvolvimento. No topo, a logo e a frase da LP; à esquerda,
// a dor, os três momentos do semestre e a privacidade; à direita, a conversa no WhatsApp e
// o mapa da turma. Embaixo, o andamento como uma execução: as etapas prontas fecham com
// check, a atual fica rodando e a próxima aguarda.

const prontas = TAVELI.etapas.filter((e) => e.estado === "ok").length;

/* ---------- logo: as três folhas e o wordmark, copiados de lib/marca.ts do Taveli ---------- */
const FOLHAS = [
  { cor: "#04C9C5", d: "M90 70 L175 70 C210 70 236 42 240 0 L155 0 C118 0 94 30 90 70 Z" },
  { cor: "#FF3978", d: "M0 172 C4 128 30 84 75 84 L152 84 L88 172 Z" },
  { cor: "#C6F52B", d: "M108 172 L169 88 C192 87 216 86 240 84 C240 134 206 172 160 172 Z" },
];
const LETRAS_RET = [
  [0, 0, 80, 24], [28, 0, 24, 100], [262, 0, 24, 100], [262, 0, 66, 22], [262, 39, 58, 22],
  [262, 78, 66, 22], [344, 0, 24, 100], [344, 78, 62, 22], [422, 0, 24, 100],
];
const LETRAS_POLI = ["86,100 118,0 142,0 174,100 148,100 130,40 112,100", "158,0 184,0 202,60 220,0 246,0 214,100 190,100"];

const TaveliLogo = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 746 172" role="img" aria-label="Taveli">
    {FOLHAS.map((f) => (
      <path key={f.cor} className="tv-folha" fill={f.cor} d={f.d} />
    ))}
    <g fill="#FFF6E8" transform="translate(300 36)">
      {LETRAS_RET.map(([x, y, w, h]) => (
        <rect key={`${x}-${y}-${w}`} x={x} y={y} width={w} height={h} />
      ))}
      {LETRAS_POLI.map((p) => (
        <polygon key={p} points={p} />
      ))}
    </g>
  </svg>
);

const Onda = () => (
  <svg className="tv-audio__wave" viewBox="0 0 120 24" aria-hidden="true" focusable="false">
    {[6, 14, 9, 18, 12, 20, 8, 15, 10, 17, 7, 13, 19, 9, 14, 6, 11, 16, 8, 12].map((h, i) => (
      <rect key={i} x={i * 6} y={12 - h / 2} width="3" height={h} rx="1.5" />
    ))}
  </svg>
);

const Seta = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M7 17 17 7M9 7h8v8" />
  </svg>
);

export const Taveli = () => {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root.current);
      const steps = q(".pstep") as HTMLElement[];
      const count = q("[data-count]")[0] as HTMLElement;
      if (prefersReduced()) {
        steps.forEach((s) => (s.dataset.state = s.dataset.alvo!));
        count.textContent = String(prontas);
        return;
      }

      // a logo: as folhas chegam uma depois da outra
      gsap.from(".tv-folha", {
        scale: 0,
        transformOrigin: "50% 50%",
        duration: 0.6,
        ease: "back.out(2.2)",
        stagger: 0.12,
        scrollTrigger: { trigger: ".tv__logo", start: "top 85%", once: true },
      });

      // a conversa chega mensagem por mensagem
      gsap.from(".tv-chat .msg", {
        y: 14,
        autoAlpha: 0,
        duration: 0.45,
        ease: "power2.out",
        stagger: 0.55,
        scrollTrigger: { trigger: ".tv-chat", start: "top 75%", once: true },
      });

      // o mapa preenche coluna por coluna; as lacunas aparecem por último
      const mapa = { trigger: ".tv-map", start: "top 78%", once: true };
      gsap.from(".tv-cell.is-on", {
        scale: 0,
        duration: 0.35,
        ease: "back.out(2)",
        stagger: { each: 0.025, grid: "auto", from: "start" },
        scrollTrigger: mapa,
      });
      gsap.from(".tv-cell.is-gap", { autoAlpha: 0, scale: 1.5, duration: 0.45, ease: "power2.out", delay: 0.75, scrollTrigger: mapa });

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
            "+=0.45"
          );
        }
      });
    },
    { scope: root }
  );

  return (
    <section className="sec tv" id="taveli" ref={root}>
      <div className="wrap">
        <header className="sec__head tv__head">
          <SecTag id="taveli" />
          <TaveliLogo className="tv__logo" />
          <h2 className="sec__title">
            {TAVELI.titulo[0]}
            <br />
            {TAVELI.titulo[1]}
          </h2>
          <p className="sec__lede">{TAVELI.lede}</p>
        </header>

        <div className="tv__grid">
          <div className="tv__about">
            <span className="tv__badge">
              <i aria-hidden="true" />
              {TAVELI.status}
            </span>
            <blockquote className="tv__dor">{TAVELI.dor}</blockquote>
            <p className="tv__why">{TAVELI.virada}</p>

            <ol className="tv__moments">
              {TAVELI.momentos.map((m, i) => (
                <li key={m.quando}>
                  <span className="tv__n" aria-hidden="true">
                    {i + 1}
                  </span>
                  <div>
                    <b>{m.quando}</b>
                    <p>{m.texto}</p>
                  </div>
                </li>
              ))}
            </ol>

            <p className="tv__privacy">{TAVELI.privacidade}</p>
            <p className="tv__note">{TAVELI.origem}</p>

            <div className="tv__ctas">
              <a className="btn btn--ghost" href={TAVELI.url} target="_blank" rel="noopener noreferrer">
                Conhecer o Taveli
                <Seta />
              </a>
              <a className="tv__demo-link" href={TAVELI.demo} target="_blank" rel="noopener noreferrer">
                Abrir a demonstração
                <Seta />
              </a>
            </div>
          </div>

          <div className="tv__demo">
            <div
              className="tv-chat"
              role="img"
              aria-label="Exemplo: a professora manda um áudio, o Taveli anota a observação nas crianças e no campo certos e, quando ela pergunta quem falta, avisa quem está sem registro."
            >
              <div className="wa__head">
                <span className="wa__ava tv-chat__ava" aria-hidden="true">
                  <svg viewBox="0 0 240 172">
                    {FOLHAS.map((f) => (
                      <path key={f.cor} fill={f.cor} d={f.d} />
                    ))}
                  </svg>
                </span>
                <span className="wa__name">
                  {TAVELI.nome}
                  <small>responde na hora</small>
                </span>
              </div>
              <div className="tv-chat__body" aria-hidden="true">
                {TAVELI.conversa.map((m, i) => (
                  <div className={`msg ${m.de === "prof" ? "msg--tv-prof" : "msg--tv"}`} key={i}>
                    {m.audio ? (
                      <>
                        <span className="tv-audio">
                          <span className="tv-audio__play" />
                          <Onda />
                          <span className="tv-audio__t">{m.audio}</span>
                        </span>
                        {m.transcricao && <span className="tv-audio__txt">“{m.transcricao}”</span>}
                      </>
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

            <figure className="tv-map">
              <figcaption className="tv-map__head">
                <b>Mapa da turma</b>
                <span>onde falta olhar, em cinco segundos</span>
              </figcaption>
              <table className="tv-map__grid">
                <thead>
                  <tr>
                    <td />
                    {TAVELI.campos.map((c) => (
                      <th key={c.sigla} scope="col" title={c.nome}>
                        <abbr title={c.nome}>{c.sigla}</abbr>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {TAVELI.mapa.map((linha) => (
                    <tr key={linha.crianca}>
                      <th scope="row">{linha.crianca}</th>
                      {linha.registros.map((r, j) => (
                        <td key={j}>
                          <span
                            className={`tv-cell ${r ? "is-on" : "is-gap"}`}
                            data-n={r}
                            role="img"
                            aria-label={`${TAVELI.campos[j].nome}: ${r ? "com registros" : "sem registro"}`}
                          />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="tv-map__legend" aria-hidden="true">
                <span>
                  <i className="tv-cell is-on" data-n="1" />
                  <i className="tv-cell is-on" data-n="3" />
                  quanto mais forte, mais registros
                </span>
                <span>
                  <i className="tv-cell is-gap" />
                  ainda sem registro
                </span>
              </p>
            </figure>
            <p className="tv__fict">Nomes e registros fictícios, como na página do Taveli.</p>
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
    </section>
  );
};
