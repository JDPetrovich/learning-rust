import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { getAllWebviewWindows, WebviewWindow } from "@tauri-apps/api/webviewWindow";
import "./App.css";

function App() {
  const [greetMsg, setGreetMsg] = useState("");
  const [name, setName] = useState("");

  async function inicio() {
    setGreetMsg(await invoke("inicio", { name }));
  }

  async function abrirConfig() {
    const windows = await getAllWebviewWindows();
    const existing = windows.find((w) => w.label === "settings");

    if (existing) {
      existing.setFocus();
      return;
    }

    const settings = new WebviewWindow("settings", {
      url: "/settings",
      title: "Configurações",
      width: 500,
      height: 400,
    });

    settings.once("tauri://created", () => {
      console.log("Janela de configurações criada");
    });

    settings.once("tauri://error", (e) => {
      console.error(e);
    });
  }

  return (
    <main className="container">
      <h1>aoba</h1>
      <form
        className="row"
        onSubmit={(e) => {
          e.preventDefault();
          inicio();
        }}
      >
        <input
          id="greet-input"
          onChange={(e) => setName(e.currentTarget.value)}
          placeholder="Escreva seu nome"
        />
        <button type="submit">Enviar</button>
      </form>
      <p>{greetMsg}</p>

      <button onClick={abrirConfig}>Abrir Configurações</button>
    </main>
  );
}

export default App;
