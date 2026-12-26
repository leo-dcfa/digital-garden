---
title: 'Notes on "The Sparse Frontier: Sparse attention trade-offs in transformer LLMs"'
date: 2026-12-26 10:11:36 +1000
tags:
  - sparse-attention
---

- The self-attention mechanism was the key to unlocking the ability to handle long-context processing. Tokens can share context in a long sequence with all other tokens.
- During prefill, things scale quadratically.
- In decodibg, KV cache grows linearly.
- The authors distill them into four axes: units of sparsification, importance estimation, budget allocation across all layers and KV cache management.
- RQ1: Is sparse attention affective? For long sequences, only high-sparsity configurations lie on the parto frontier.
- RQ2: Which sparse attention should method practicioners use? Prefill forces a choice between fine-graine global attention and block-to-block attention. Neither generalises universally.
- RQ3: How does the sequence length affect tolerance to sparse attention? Longer sequence permit higher sparsity while maintaining accurancy. Consistently across families.
- Self-attention computes query Q, key K and value V. The output for the i-th token is a weighted sum of values.
- Speed up depends on how much attention costs
- Fixed patterns in atention don't introduce additional overhead; on the other side dynamic adaption requires additional computation to find important connections between tokens/words.
- A bigger sparse model at the same cost scores higher than a smaller dense model at 128k prefill.
- Decode holds up better in sparse model.
- Longer inputs tolerate sparse better.

## Self-attention, in the paper's words

From section 2, "Training-Free Sparse Attention":

> The self-attention mechanism computes query $Q$, key $K$, and value $V$ representations from an input sequence $X \in \mathbb{R}^{n \times d}$. The output $O_i$ for the $i$-th token is a weighted sum of values, $O_i = \sum_{j=1}^{n} A_{ij} V_j$, where the attention weights $A_{ij}$ are derived from scaled dot-products between queries and keys: $A_i = \mathrm{softmax}(Q_i K^\top / \sqrt{d})$. We omit multi-head details for brevity.

# References

[The Sparse Frontier: Sparse attention trade-offs in transformer LLMs](https://arxiv.org/abs/2504.17768)
