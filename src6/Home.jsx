import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  function signup() {
    navigate("/signup");
  }

  function signin() {
    navigate("/signin");
  }

  return (
    <div
      className="hf fy"
      style={{
        background: "linear-gradient(135deg, #101827, #1e3a5f, #111827)",
        minHeight: "100vh",
      }}
    >
      <nav className="fxc jsb p2">
        <h3 className="clr0">LOGO</h3>

        <div>
          <button
            onClick={signup}
            className="bg20 b1 fsm px2 sh2"
            style={{ color: "silver" }}
          >
            SignUp
          </button>

          <button
            onClick={signin}
            className="bg20 b1 fsm px2 sh2 ml2"
            style={{ color: "silver" }}
          >
            SignIn
          </button>
        </div>
      </nav>
    </div>
  );
}