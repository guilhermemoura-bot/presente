import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import sunshine from "../assets/sunshine.png";
import "../App.css";

// imagens do carrossel
import missao1 from "../assets/missao1.jpg";
import missao2 from "../assets/missao2.jpg";
import missao3 from "../assets/missao3.jpg";
import missao4 from "../assets/missao4.jpg";
import missao5 from "../assets/missao5.jpg";
import missao6 from "../assets/missao6.jpg";
import missao7 from "../assets/missao7.jpg";
import missao8 from "../assets/missao8.jpg";

export default function OutraPagina() {
  const navigate = useNavigate();

  const imagens = [
    missao1,
    missao2,
    missao3,
    missao4,
    missao5,
    missao6,
    missao7,
    missao8,
  ];

  const [indexAtual, setIndexAtual] = useState(0);


  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [mostrarPlayer, setMostrarPlayer] = useState(false);
  const [tocando, setTocando] = useState(false);
  const [progresso, setProgresso] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndexAtual((prev) => (prev + 1) % imagens.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  
  useEffect(() => {
    const t1 = setTimeout(() => setMostrarPlayer(true), 300);
    const t2 = setTimeout(() => {
      audioRef.current?.play();
      setTocando(true);
    }, 900);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  
  const atualizarProgresso = () => {
    if (!audioRef.current) return;

    const porcentagem =
      (audioRef.current.currentTime / audioRef.current.duration) * 100;

    setProgresso(porcentagem || 0);
  };

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (tocando) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }

    setTocando(!tocando);
  };

  return (
    <div className="pagina-outra">

      <div className={`spotify-player ${mostrarPlayer ? "ativo" : ""}`}>
        <audio
          ref={audioRef}
          src="/3 . Delacruz - Sunshine (Nonsense . Vol 1).mp3"
          onTimeUpdate={atualizarProgresso}
          loop
        />

        <img src={sunshine} className="spotify-capa" />

        <div className="spotify-conteudo">
          <strong>Sunshine</strong>
          <span>Delacruz</span>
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

          <button className="play-btn" onClick={togglePlay}>
            {tocando ? "⏸" : "▶"}
          </button>
        </div>
      </div>

      {/* CARROSSEL */}
      <div className="carousel">
        <img src={imagens[indexAtual]} alt="missão" />
      </div>

     <div className="texto-romantico">
  <p>
    Como diz Delacruz,<br />
    “ali me ganhou, depois que você chegou no meu mundo quase tudo mudou”.<br />
    Contigo, eu fujo da realidade.
    <br /><br />

    Parece miragem quando estou ao teu lado,<br />
    olhando a paisagem, só nós,<br />
    como se o céu tivesse dois sóis<br />
    e, pela primeira vez, o mundo soubesse descansar.
    <br /><br />

    Foi em você que encontrei abrigo,<br />
    meu refúgio,<br />
    e é ao teu lado que escolho viver.
    <br /><br />

    Andava sozinho e cansado,<br />
    vagando pela minha própria noite<br />
    à procura de uma lua.<br />
    Mas não qualquer lua —<br />
    era a minha.
    <br /><br />

    Segui andando.<br />
    Tropecei, errei caminhos,<br />
    andei torto,<br />
    mas nunca deixei de andar.<br />
    A esperança ainda brilhava,<br />
    mesmo fraca,<br />
    como promessa de luar.
    <br /><br />

    Quando já não esperava mais,<br />
    senti uma brisa leve —<br />
    não fria,<br />
    mas quente e acolhedora.<br />
    Olhei o horizonte<br />
    e me surpreendi:<br />
    era você surgindo.
    <br /><br />

    Com um vento que encanta<br />
    e um brilho que paralisa.<br />
    Teu sorriso virou luz que me guia,<br />
    teu olhar, encanto que me prende.
    <br /><br />

    Procurei esse amor por quarenta dias e quarenta noites<br />
    e, quando menos esperei,<br />
    te encontrei.
    <br /><br />

    Então vem…<br />
    pra ser só nós dois.<br />
    Sorrindo, dançando,<br />
    atrasando o amanhã.<br />
    Vivendo como se o depois não existisse.
    <br /><br />

    Veja o homem que sou<br />
    e aquele que me tornei.<br />
    Você me abençoou —<br />
    quando me encontrou,<br />
    tudo em mim clareou.
    <br /><br />

    Viajo nos meus próprios pensamentos<br />
    e me pego sorrindo,<br />
    porque a tua beleza é real.
    <br /><br />

    Caramba…<br />
    nem chegou o Natal<br />
    e eu já ganhei o meu melhor presente.
    <br /><br />

    Sempre amei noites bonitas,<br />
    mas hoje amo ainda mais<br />
    porque elas não estão mais vazias.<br />
    Encontrei a minha lua,<br />
    a que ilumina o escuro<br />
    e faz da noite um lar.
    <br /><br />

    Quando você está ao meu lado,<br />
    sinto que carrego o meu maior sonho realizado.<br />
    Minha criança interior grita,<br />
    brilha<br />
    e vibra de felicidade.
    <br /><br />

    Fico abismado, maravilhado,<br />
    pois no nosso primeiro passo<br />
    já começamos com um para sempre.
  </p>
</div>


    <div className="grupo-botoes">
  <button
    className="botao-neon"
    onClick={() => navigate("/")}
  >
    Voltar
  </button>

  <button
    className="botao-neon"
    onClick={() => navigate("/pagina2")}
  >
    cartinha 💌
  </button>
</div>

    </div>
  );
}

