[![Research Terrain by fooSynaptic. Open the interactive project map.](./profile/terrain.svg)](https://foosynaptic.github.io/)

I’m **fooSynaptic**, a machine learning engineer based in Shanghai. I build LLM post-training pipelines and optimize inference so applications can make decisions in milliseconds.

[Research Terrain](https://foosynaptic.github.io/) · [Field notes](https://foosynaptic.github.io/#notes) · [X @jiajia281088](https://x.com/jiajia281088)

## [Choosing an LLM post-training strategy](https://foosynaptic.github.io/reports/infer-or-recall/)

**421 training runs across five studies.** I compared LoRA and full fine-tuning on rule transfer and fact recall. How often does one training run meet the target?

[![At 99% accuracy, LoRA passes in 3 of 8 runs at the original learning rate and 6 of 8 at the lower rate. Full fine-tuning passes in all 8.](./profile/reliability.svg)](https://foosynaptic.github.io/reports/infer-or-recall/#delivery)

[Explore individual runs](https://foosynaptic.github.io/reports/infer-or-recall/#run-atlas) · [Test rule transfer](https://foosynaptic.github.io/reports/infer-or-recall/#transfer) · [Compare reliability and cost](https://foosynaptic.github.io/reports/infer-or-recall/#delivery)

## Selected work

### [Can one rollout per prompt sustain learning?](https://foosynaptic.github.io/?project=alignment#sao)

I reproduced [SAO](https://github.com/fooSynaptic/Single-rollout-async-Optimization) on MATH. The original accuracy and reward curves alternate every ten seconds.

[![Original MATH accuracy and reward over 1,000 steps. SAO reached 49.3% online accuracy over the final 50 steps. Open the interactive curves.](./profile/sao.svg)](https://foosynaptic.github.io/?project=alignment#sao)

### [How much does policy lag cost?](https://github.com/fooSynaptic/kimi3-align)

Four steps of lag increased throughput by 32% and reduced accuracy by 3.1 percentage points on 256 held-out MATH problems.

[![Training reward for synchronous and asynchronous runs. The faint lines show all 200 updates, with a trailing 20-step mean overlaid.](./profile/policy-lag.svg)](https://foosynaptic.github.io/?project=alignment#kimi3-align)

### [LLM decisions in 12 ms](https://github.com/fooSynaptic/jev-any-llm)

On AG News, a trained layer-8 classifier made decisions **42.5× faster** than free-text generation.

[![Decision latency fell from 511.05 ms to 12.04 ms and accuracy rose from 87.05% to 91.73%. Open the benchmark.](./profile/decision.svg)](https://foosynaptic.github.io/?project=inference#projects)

### Architecture and causality

- **[DeepSeek Mechanism Atlas](https://foosynaptic.github.io/deepseek-mechanism-atlas/)** — An illustrated guide to how DeepSeek models compress the KV cache, select context and predict multiple tokens.
- **[Func-IGCI](https://foosynaptic.github.io/?project=causality#projects)** — When several causal graphs fit the same observations, what evidence lets us tell which variable causes the other?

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
