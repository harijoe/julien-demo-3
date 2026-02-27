import "@/index.css";

import { mountWidget } from "skybridge/web";
import { useToolInfo } from "../helpers.js";

function Greet() {
  const { output, isPending } = useToolInfo<"greet">();

  return (
    <div className="container">
      <div className="card">
        <div className="emoji">👋</div>
        {isPending || !output ? (
          <p className="greeting">Hello...</p>
        ) : (
          <>
            <h1 className="greeting">{output.message}</h1>
            <p className="subtitle">Welcome to the world of MCP apps!</p>
          </>
        )}
      </div>
    </div>
  );
}

export default Greet;

mountWidget(<Greet />);
