---
title: Entropy in attention
date: 2026-12-22 05:50:04 +1000
aliases:
  - ai/entropy-in-attention
---

Re. attention weights: how entropy evenly spreads across tokens. High entropy: weight spread over many tokens. Low entropy: weight on a few tokens. 

Note: this is not entropy in information theory; in information theory, entropy equals uncertainty. In attention weights, it measures blur.

Formula:  H(p) = −Σ pᵢ · log pᵢ
- pᵢ = the attention weight on token i.
- A token with weight 0 adds nothing to the sum. This is why entmax's exact zeros keep H low.
- Normalised entropy, H / log n, runs from 0 (all weight on one token) to 1 (all tokens equal).
