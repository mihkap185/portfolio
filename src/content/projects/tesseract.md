---
title: Tesseract
description: A UCI chess engine of about 3400 strength (our own testing), with a neural-network evaluation trained only on its own self-play. Play it in your browser at ten levels, or download it for Windows, Mac and Linux. AI-built (written with Claude).
tech: [C++, NNUE, WebAssembly]
date: 2026-12-14
image: ../../assets/projects/tesseract.png
github: https://github.com/mihkap185/tesseract-chess
demo: https://tesseract-chess.pages.dev
featured: true
---

Bitboard move generation, alpha-beta search with modern pruning, and a (768 → 512) × 2 NNUE trained with its own C++ trainer on 44 million positions from self-play. Every change was kept only if it won an SPRT match against the previous version.
