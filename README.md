# ⭐ Star Wars Explorer — site dinâmico com API REST

Site temático de Star Wars que consome a **SWAPI**, uma API pública REST, para listar **filmes, personagens, planetas e veículos** da saga.

---

## ✨ Funcionalidades

- Páginas dinâmicas de **Filmes**, **Personagens**, **Planetas** e **Veículos**, montadas a partir de dados da API.
- Requisições assíncronas com `fetch` + `async/await`.
- **Cache no `localStorage`:** cada endpoint é buscado uma vez e reaproveitado nas visitas seguintes, o que reduz chamadas à API e deixa o carregamento mais rápido.
- Funções reutilizáveis separadas em `swapi.js` (acesso à API) e `utils.js` (apoio à interface).
- Identidade visual temática, com fonte Star Jedi e fundos animados.

## 🛠️ Tecnologias

- HTML5, CSS3 e JavaScript (Vanilla)
- Fetch API, Promises e `async/await`
- Consumo de API REST com respostas em JSON ([swapi.info](https://swapi.info))
- Web Storage API (`localStorage`)

## 🗂️ Estrutura

```
Projeto Prático - JS/
├── Paginas/      # Main, filmes, personagens, planetas, veiculos
├── JavaScript/   # swapi.js (API + cache), utils.js
├── Css/
├── Imagens/
└── FonteLetra/
```

## ▶️ Como executar

Abra `Projeto Prático - JS/Paginas/Main.html` no navegador, de preferência com a extensão Live Server.

## 📚 Contexto

Projeto prático de JavaScript do curso de **ADS no IFSP Campus Araraquara**.

## 👩‍💻 Desenvolvido por

**Lauane Alves Santana** · [GitHub](https://github.com/lauanesantana)
