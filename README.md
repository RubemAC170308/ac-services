# AC Services — Site Institucional & Portfólio

Site completo para Rubem Culete / AC Services — **Soluções Tecnológicas Inteligentes**.

Construído em Node.js + Express + EJS + MySQL, com painel administrativo,
sistema de login, upload de imagens e formulário de contacto funcional.

---

## 📁 Estrutura do projeto

```
ac-services/
├── server.js              # Ponto de entrada do servidor
├── package.json
├── .env.example            # Copiar para .env e preencher
├── database/
│   └── portfolio.sql       # Schema MySQL + dados de exemplo
├── config/
│   └── db.js                # Ligação ao MySQL
├── models/                 # Admin.js, Project.js, Message.js
├── controllers/            # Lógica de cada rota
├── routes/                 # Definição das rotas (site, auth, admin)
├── middleware/             # auth.js (login), upload.js (multer)
├── views/                  # Páginas EJS (site público + admin)
└── public/
    ├── css/style.css
    ├── js/main.js
    ├── img/ (logótipo)
    └── uploads/ (imagens dos projetos, criado automaticamente)
```

---

## 🚀 Como instalar e correr (passo a passo)

### 1. Pré-requisitos
- **Node.js** (versão 18 ou superior) — [nodejs.org](https://nodejs.org)
- **MySQL** instalado localmente (podes usar XAMPP, WAMP, ou MySQL Server directo)

### 2. Extrair e instalar dependências
Abre o terminal na pasta do projeto (depois de extraíres o ZIP) e corre:

```bash
npm install
```

Isto vai instalar automaticamente: express, ejs, mysql2, bcryptjs,
express-session, connect-flash, multer e dotenv.

### 3. Criar a base de dados
Com o MySQL a correr, importa o schema incluído:

```bash
mysql -u root -p < database/portfolio.sql
```

(Se usares phpMyAdmin: cria uma base "ac_services" e importa o ficheiro
`database/portfolio.sql` na aba "Importar".)

### 4. Configurar variáveis de ambiente
Copia o ficheiro de exemplo:

```bash
cp .env.example .env
```

Depois abre o `.env` e ajusta:
- `DB_USER` / `DB_PASSWORD` — as tuas credenciais do MySQL
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — o login que vais usar para entrar no painel admin
  (esta conta é criada **automaticamente** na primeira vez que o servidor arrancar)

### 5. Arrancar o servidor

```bash
npm start
```

Vais ver no terminal:
```
🚀 AC Services a correr em http://localhost:3000
✔ Conta de administrador inicial criada com sucesso: teu@email.com
```

Abre o browser em **http://localhost:3000** para veres o site.

Para desenvolvimento com recarregamento automático (opcional):
```bash
npm install -g nodemon
npm run dev
```

### 6. Aceder ao painel administrativo
Vai a **http://localhost:3000/admin/login** e entra com o email/senha
que definiste em `ADMIN_EMAIL` / `ADMIN_PASSWORD` no `.env`.

No painel podes:
- Adicionar, editar e eliminar projetos do portfólio (com upload de imagem)
- Marcar projetos como "destaque" (aparecem na página inicial)
- Ver e gerir as mensagens enviadas pelo formulário de contacto

---

## ⚠️ Antes de publicar o site (checklist)

- [ ] Trocar `SESSION_SECRET` no `.env` por um texto aleatório único
- [ ] Trocar a senha do admin por uma senha forte
- [ ] Atualizar telefone, WhatsApp, email e redes sociais reais em
      `views/partials/footer.ejs` e `views/contact.ejs`
- [ ] Substituir os projetos de exemplo pelos teus projetos reais
- [ ] Se publicares online, usar `NODE_ENV=production` e configurar
      cookies seguros (`cookie: { secure: true }` em `server.js`, requer HTTPS)

---

## 🗺️ Plano de desenvolvimento (resumo do que foi construído)

**Fase 1 — Planeamento:** identidade (nome, slogan, cores, menu, serviços) ✅
**Fase 2 — Estrutura do site:** Home, Sobre, Serviços, Projetos, Competências, Contacto ✅
**Fase 3 — Backend:** servidor Express, rotas, controllers, models, base MySQL ✅
**Fase 4 — Painel administrativo:** login com sessão, CRUD de projetos, upload de
imagens, gestão de mensagens de contacto ✅
**Fase 5 — Identidade visual:** logótipo (monograma AC + motivo de rede), paleta
azul-escuro/ciano, tipografia Space Grotesk + Inter + JetBrains Mono, animação de
rede no hero (representa "Redes de Computadores") ✅

**Possíveis próximos passos** (não incluídos, mas fáceis de adicionar depois):
- Envio de email automático (nodemailer) quando chega uma mensagem de contacto
- Paginação na lista de projetos
- Múltiplas imagens por projeto (galeria)
- Deploy num servidor (Render, Railway, VPS) com domínio próprio

---

## 🛠️ Tecnologias usadas

| Camada     | Tecnologia                          |
|------------|--------------------------------------|
| Frontend   | HTML, CSS, JavaScript, EJS           |
| Backend    | Node.js, Express                     |
| Base dados | MySQL (via mysql2)                   |
| Auth       | express-session + bcryptjs           |
| Upload     | multer                               |
| Mensagens  | connect-flash                        |

---

Feito para **AC Services** — Rubem Culete 🇲🇿
