# Mini Games of Azeroth

Coletânea jogável de minijogos 3D inspirados nas World Quests de *World of Warcraft: Battle for Azeroth*, recriados do zero com geometria e shaders procedurais (Three.js), sem nenhum asset da Blizzard.

**▶ Jogar online:** https://minijogos-azeroth.pages.dev/

Ou baixe o `index.html` deste repositório e abra no navegador — é um arquivo único, funciona offline, e o progresso fica salvo no aparelho (`localStorage`).

## O mundo

Um campo low-poly em fim de tarde com um mago elfo sangrento explorável (WASD/setas ou joystick virtual, pulo, câmera orbital, tela cheia deitado no celular). No centro, a Mesa de Missões abre as campanhas; nas pontas do quarteirão ficam as estações de cada minijogo.

## Os minijogos — 264 fases

| Minijogo | Inspiração | Fases |
|---|---|---:|
| Linhas de Nazjatar | Leylocked Chest | 100 |
| Runas de Nazjatar | Runelocked Chest | 50 |
| Guia do Loh | Make Loh Go | 40 |
| Memória das Conchas | Shell Game | 30 |
| Caligrafia Tortollana | Calligraphy | 24 |
| Defesa da Praia | Beachhead | 20 |

Cada campanha é dividida em capítulos, com desbloqueio sequencial, estrela nas fases concluídas e dificuldade crescente. Todas as fases são geradas de forma determinística (mesma fase, mesmo desafio) e com solução garantida.

Detalhes de acessibilidade: nenhum item é diferenciado só por cor — forma, símbolo, padrão, nome e contraste de luminosidade sempre acompanham (pensado para daltonismo).

## Prints

| Linhas de Nazjatar | Runas de Nazjatar | Guia do Loh |
|---|---|---|
| ![Linhas de Nazjatar](https://raw.githubusercontent.com/isaque-burgheri/Mini-Games-of-Azeroth/main/screenshots/linhas.jpg) | ![Runas de Nazjatar](https://raw.githubusercontent.com/isaque-burgheri/Mini-Games-of-Azeroth/main/screenshots/runas.jpg) | ![Guia do Loh](https://raw.githubusercontent.com/isaque-burgheri/Mini-Games-of-Azeroth/main/screenshots/loh.jpg) |

## Como rodar localmente

```bash
# qualquer servidor estático serve, ou abra o arquivo direto
python3 -m http.server 8000
# http://localhost:8000
```

## Stack

- Three.js + React embutidos no HTML (sem build, sem dependências externas em runtime)
- Áudio e partículas procedurais
- Hospedado no Cloudflare Pages

---

Projeto de fã, sem afiliação com a Blizzard Entertainment. World of Warcraft e Battle for Azeroth são marcas da Blizzard; nenhum asset original foi usado.
