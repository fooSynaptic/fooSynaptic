[![Research Terrain. I’m fooSynaptic, a machine learning engineer. I build LLM post-training pipelines and optimize inference so applications can make decisions in milliseconds.](./profile/terrain.svg)](https://foosynaptic.github.io/)

[Research Terrain](https://foosynaptic.github.io/) · [Field notes](https://foosynaptic.github.io/#notes) · [X @jiajia281088](https://x.com/jiajia281088)

[![Choosing an LLM post-training strategy. I compared LoRA and full fine-tuning across 421 original runs and 8 follow-up runs. At 99% accuracy, LoRA passes in 3 of 8 runs at the original learning rate and 6 of 8 at the lower rate. Full fine-tuning passes in all 8.](./profile/reliability.svg)](https://foosynaptic.github.io/?project=alignment#reliability-curve)

[Read the report](https://foosynaptic.github.io/reports/infer-or-recall/) · [Individual runs](https://foosynaptic.github.io/reports/infer-or-recall/#run-atlas) · [Rule transfer](https://foosynaptic.github.io/reports/infer-or-recall/#transfer) · [Reliability and cost](https://foosynaptic.github.io/reports/infer-or-recall/#delivery)

## Selected work

[![Can one rollout per prompt sustain learning? Original MATH accuracy and reward over 1,000 steps. SAO averaged 49.3% online accuracy over the final 50 steps, versus 43.5% for DIS and 10.5% for the running mean.](./profile/sao.svg)](https://foosynaptic.github.io/?project=alignment#sao)

[Single-rollout Asynchronous Optimization](https://github.com/fooSynaptic/Single-rollout-async-Optimization) · [Interactive curves](https://foosynaptic.github.io/?project=alignment#sao)

[![How does policy lag affect RL training? Four steps of lag raised throughput by 32% while accuracy fell from 78.1% to 75.0% on 256 MATH problems. The chart shows 200 updates and the trailing 20-step mean.](./profile/policy-lag.svg)](https://foosynaptic.github.io/?project=alignment#kimi3-align)

[kimi3-align](https://github.com/fooSynaptic/kimi3-align) · [Compare training runs](https://foosynaptic.github.io/?project=alignment#kimi3-align)

[![LLM decisions in 12 ms. On AG News, the layer-8 classifier was 42.5× faster than free-text generation. Latency fell from 511.05 ms to 12.04 ms and accuracy rose from 87.05% to 91.73%.](./profile/decision.svg)](https://foosynaptic.github.io/?project=inference#projects)

[jev-any-llm](https://github.com/fooSynaptic/jev-any-llm) · [Decision benchmarks](https://foosynaptic.github.io/?project=inference#projects)

### Architecture and causality

- **[DeepSeek Mechanism Atlas](https://foosynaptic.github.io/?project=mechanisms#projects)** — Explore KV compression, sparse attention and speculative decoding in the [illustrated guide](https://foosynaptic.github.io/deepseek-mechanism-atlas/).
- **[Func-IGCI](https://foosynaptic.github.io/?project=causality#projects)** — When can we infer causal direction? Func-IG-CELICI identified the direction correctly in 84% of 1,200 held-out pairs across four benchmarks.

## Merged upstream

- [vLLM #62224](https://github.com/vllm-project/vllm/pull/62224) · [Co-author](https://github.com/vllm-project/vllm/commit/7dc1705433e01e5c465547234a0d908d74055756) — Apply text-only LoRA adapters to multimodal models.
- [voicebox #955](https://github.com/jamiepine/voicebox/pull/955) — Encode voice prompts in inference mode.
- [multitail #72](https://github.com/folkertvanheusden/multitail/pull/72) — Fold progress updates into training logs.

<details>
<summary>More research and tools</summary>

- [peft-adapter-merger](https://github.com/fooSynaptic/peft-adapter-merger) — Merge LoRA adapters into deployable weights.
- [embfree-rag](https://github.com/fooSynaptic/embfree-rag) — Retrieve Chinese transcript passages with TF-IDF.
- [py_pcalg](https://github.com/fooSynaptic/py_pcalg) — Recover causal graph skeletons with the PC algorithm.
- [upstream-fix-gate](https://github.com/fooSynaptic/upstream-fix-gate) — Check whether a proposed fix has already landed upstream.

</details>
