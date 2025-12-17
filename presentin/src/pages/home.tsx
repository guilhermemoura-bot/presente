
import "../App.css";
import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <>
    
      <h1>é simples mas é de coração</h1>

     <button className="botao-neon" onClick={() => navigate("/outra")}>
 clica ai meu bem 💓
</button>
    </>
  );
}
