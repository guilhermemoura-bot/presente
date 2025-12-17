import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import sunshine from "../assets/descanso.png";
import "../App.css";

export default function Pagina2() {
  const navigate = useNavigate();

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const [mostrarPlayer, setMostrarPlayer] = useState(false);
  const [tocando, setTocando] = useState(false);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    const t1 = setTimeout(() => setMostrarPlayer(true), 300);
    const t2 = setTimeout(() => {
      audioRef.current?.play().then(() => {
        setTocando(true);
      }).catch(() => {});
    }, 900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  // Atualiza a barra conforme a música toca
  function atualizarProgresso() {
    if (!audioRef.current) return;

    const { currentTime, duration } = audioRef.current;
    const porcentagem = (currentTime / duration) * 100;
    setProgresso(porcentagem);
  }

  // Play / Pause
  function togglePlay() {
    if (!audioRef.current) return;

    if (tocando) {
      audioRef.current.pause();
      setTocando(false);
    } else {
      audioRef.current.play();
      setTocando(true);
    }
  }

  return (
    <div className="pagina-outra">
      <div className={`spotify-player ${mostrarPlayer ? "ativo" : ""}`}>
        <audio
          ref={audioRef}
          src="Descanso - Alec'.mp3"
          onTimeUpdate={atualizarProgresso}
          loop
        />

        <img src={sunshine} className="spotify-capa" />

        <div className="spotify-conteudo">
          <strong>Descanso</strong>
          <span>Alec</span>

          {/* BARRA */}
          <div
            className="barra"
            onClick={(e) => {
              if (!audioRef.current) return;

              const rect = e.currentTarget.getBoundingClientRect();
              const clickX = e.clientX - rect.left;
              const porcentagem = clickX / rect.width;

              audioRef.current.currentTime =
                porcentagem * audioRef.current.duration;
            }}
          >
            <div
              className="barra-progresso"
              style={{ width: `${progresso}%` }}
            />
          </div>

          {/* PLAY / PAUSE */}
          <button className="play-btn" onClick={togglePlay}>
            {tocando ? "⏸" : "▶"}
          </button>
        </div>
      </div>

      {/* TEXTO */}
 <div className="texto-longo">
  <p>
    Amor, eu sempre andava cansado de encontrar falsos amores, sempre buscava
    por um amor verdadeiro, onde eu poderia descansar e ser eu mesmo. Agora eu
    tô aqui do seu lado, você é a mulher na qual eu sempre sonhei e agora tenho
    você do meu lado, sempre andava cansado e todo machucado, achando que nunca
    iria encontrar alguém que me amaria de verdade e quando eu encontrei você
    eu me senti realizado, pois agora eu estou com a mulher da minha vida, meu
    amor, minha paz, minha princesa. Eu sempre falava que estava cansado kkk e
    agora olha só, achei o meu descanso.♾️💞
  </p>
</div>



      <button
        className="botao-neon"
        style={{ marginTop: "40px" }}
        onClick={() => navigate("/")}
      >
        Voltar para o início
      </button>
    </div>
  );
}
