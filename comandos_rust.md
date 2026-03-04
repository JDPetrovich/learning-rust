# Cria um projeto novo (o 'npm init').
cargo new <nome>

# Compila e roda o projeto (modo dev).
cargo run

# Só compila, mas não roda.
cargo build

# Compila a versão final, otimizada (pra produção).
cargo build --release

# Instala um pacote (o 'npm install <pacote>').
cargo add <crate>

# Instala um pacote com uma 'feature' (tipo 'serde -F derive').
cargo add <crate> -F <feature>

# O 'nodemon' do Rust. Roda, limpa a tela e assiste.
cargo watch -c -x run

# Instala um 'binário' global (tipo 'npm install -g').
cargo install <binario>

# Roda os testes.
cargo test

# Atualiza o Rust pra versão mais nova.
rustup update

# Instala ferramentas do Rust (tipo o 'rustfmt').
rustup component add <nome>

# Printa no console e pula linha.
println!("texto");

# Printa, mas não pula linha.
print!("texto");

# Printa na saída de erro (o 'console.error').
eprintln!("erro");

# O 'console.log' MÁGICO. Mostra arquivo, linha e valor.
dbg!(variavel);

# O 'console.log(obj)' (pra 'struct', 'vec', etc).
println!("{:?}", var);

# O 'console.dir(obj)' (printa bonitão, com quebra de linha).
println!("{:#?}", var);

# Variável IMUTÁVEL (não pode mudar, tipo 'const').
let nome = ...;

# Variável MUTÁVEL (pode mudar, tipo 'let').
let mut nome = ...;

# Define a "forma" do objeto (a 'class' ou 'interface').
struct User { ... }

# "Implementa" métodos (funções) dentro da 'struct'.
impl User { ... }

# O 'constructor' da 'struct' (por convenção).
fn new() -> Self { ... }

# O 'this' (mas só pra LER os dados).
&self

# O 'this' que pode MUDAR os dados (pra 'deposit', 'withdraw').
&mut self

# O Array "normal" do JS (pode dar '.push()', '.pop()', etc).
Vec<Tipo>

# Array FIXO. O tamanho não muda NUNCA (ex: [i32; 3]).
[Tipo; Tamanho]

# Jeito de fazer um MOCK (array fixo) global.
const MOCK: [User; 3] = [ ... ];

# A String "real", dinâmica (que você pode mudar).
String

# Uma "fatia" (referência) de uma string. É rápido.
&str

# Texto fixo, "chumbado" no código (bom pra mock).
&'static str

# Converte um `&str` fixo numa `String` dinâmica.
"texto".to_string()

# O 'null' do Rust. Ou é 'Some(valor)' ou é 'None'.
Option<T>

# O 'try/catch' do Rust. Ou é 'Ok(sucesso)' ou é 'Err(erro)'.
Result<T, E>

# Atalho (perigoso) que pega o 'Ok'/'Some'. Se for 'Err'/'None', o app QUEBRA.
.unwrap()

# É um '.unwrap()' que deixa você mandar uma msg de erro.
.expect("minha mensagem de erro")

# Mágica pra LER JSON (JSON -> Struct). (Pra 'receber' dados).
#[derive(Deserialize)]

# Mágica pra ESCREVER JSON (Struct -> JSON). (Pra 'envia' dados).
#[derive(Serialize)]

# O 'JSON.parse(string)'.
serde_json::from_str(minha_string)

# O 'JSON.stringify(valor)'.
serde_json::to_string(&meu_valor)

# "Liga" o modo 'async/await' pro app.
#[tokio::main]

# Define uma função assíncrona.
async fn

# O 'await' do JS.
.await

# O 'app = express()' do Rust.
Router::new()

# O 'app.get("/", handler)'.
.route("/", get(meu_handler))

# O 'app.post("/", handler)'.
.route("/", post(meu_handler))

# A "mágica" que pega o 'req.body' e já 'parseia'.
Json(payload): Json<Tipo>

# O 'res.json(resposta)'.
Json(resposta)

# Carrega o arquivo '.env'.
dotenv().ok();

# Pega a variável de ambiente (o 'process.env.NOME').
std::env::var("NOME_DA_VARIAVEL")