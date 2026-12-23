
import { CheckCircle2, Sparkles } from "lucide-react";

function Header() {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <CheckCircle2 size={27} />
        </div>

        <div>
          <h1>DoodleDo<span>✳</span></h1>
          <p>Little tasks, big wins.</p>
        </div>
      </div>

      <div className="header-note">
        <Sparkles size={17} />
        <span>Make today count!</span>
      </div>
    </header>
  );
}

export default Header;
