Tauri
npm create tauri-app@latest
Electron

Normalmente:

npm init
npm install electron

📌 Electron: você instala a lib e configura manualmente o projeto.

🔹 Comunicação Frontend ↔ Backend
Tauri
frontend → invoke() → Rust command
Electron
renderer → ipc → main (Node.js)

📌 Electron: o processo renderer (frontend) se comunica com o processo main via IPC (Inter-Process Communication).

🔹 Registro de Comando
Tauri (Rust)
#[tauri::command]
fn greet(name: &str) -> String {
Electron (Main process)
ipcMain.handle("greet", (_event, name) => {

📌 Electron: ipcMain.handle() registra um comando que o frontend pode chamar usando ipcRenderer.invoke("greet").

🔹 Retorno da Função
Tauri
format!("Aoba, {}! Bem vindo ao Rust!", name)
Electron (JS)
`Aoba, ${name}! Bem vindo ao Node!`

📌 Electron: retorna uma string normal em JavaScript para o frontend.

🔹 Inicialização da Aplicação
Tauri
tauri::Builder::default()
  // configuração
Electron
app.whenReady().then(() => {
  // configuração
});

📌 Electron: app.whenReady() executa o código quando o Electron termina de inicializar.

🔹 Abrir Link Externo
Tauri
.plugin(tauri_plugin_opener::init())
Electron
import { shell } from "electron";

shell.openExternal(url);

📌 Electron: o módulo shell permite abrir URLs no navegador padrão do sistema.

🔹 Registrar Handlers
Tauri
.invoke_handler(tauri::generate_handler![greet])
Electron
import { ipcMain } from "electron";

ipcMain.handle("greet", (_e, name) => {
  return `Aoba, ${name}`;
});

📌 Electron: registra o handler globalmente no processo principal para que o renderer possa invocar.

🔹 Rodar Aplicação
Tauri
.run(tauri::generate_context!())
Electron
app.whenReady().then(() => {
  createWindow();
});

Com:

function createWindow() {
  new BrowserWindow({});
}

📌 Electron: cria uma nova janela do Chromium usando BrowserWindow.

🔹 Tratamento de Erro / Encerramento
Tauri
.expect("error while running tauri application");
Electron
app.on("window-all-closed", () => {
  process.exit(1);
});

📌 Electron: escuta o evento quando todas as janelas são fechadas e encerra o processo manualmente.

#### É necessário adiconar novas permissões em capabilities para conseguir criar uma nova janela e verificar se a janela já existe direto do "frontend", os comandos são:

"core:webview:allow-create-webview-window" 
"core:window:allow-get-all-windows"

