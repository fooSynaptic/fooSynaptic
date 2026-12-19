[![Research Terrain by fooSynaptic. Open the interactive project map.](./profile/terrain.svg)](https://foosynaptic.github.io/)

I’m **fooSynaptic**, a machine learning engineer and [EasyRec Collaborator](https://github.com/alibaba/EasyRec). I build LLM post-training pipelines and optimize inference so applications can make decisions in milliseconds.

[Research Terrain](https://foosynaptic.github.io/) · [Field notes](https://foosynaptic.github.io/#notes) · [X @jiajia281088](https://x.com/jiajia281088)

## [Choosing an LLM post-training strategy](https://foosynaptic.github.io/reports/infer-or-recall/)

Across **489 training runs**, I compared LoRA and full fine-tuning on two tasks. One required applying a rule to a new case. The other required recalling a fact when the wording changed. On 15 fresh tables of 1,024 facts, low-rate LoRA cleared 99% test accuracy in **23/30** fits. Retrying on a low development score raised that to **27/30** at **4.15 GPUh** per delivery. Full fine-tuning reached **30/30** at **15.97 GPUh**. These are interim results from the first 15 of 100 planned tables.

[![Runs reaching 99% test accuracy within budget. LoRA 23/30, LoRA-first 27/30 and Full-FT 30/30.](./profile/fresh-budget.svg)](https://foosynaptic.github.io/reports/infer-or-recall/#fresh-tables)

[Explore individual runs](https://foosynaptic.github.io/reports/infer-or-recall/#run-atlas) · [Explore rule transfer](https://foosynaptic.github.io/reports/infer-or-recall/#transfer) · [Explore fresh-table delivery costs](https://foosynaptic.github.io/reports/infer-or-recall/#fresh-tables)

## Selected work

### [Training on one solution per math problem](https://foosynaptic.github.io/?project=alignment#sao)

I reproduced [Single-rollout Asynchronous Optimization (SAO)](https://github.com/fooSynaptic/Single-rollout-async-Optimization) on MATH. Over the last 50 steps, SAO averaged **49.3% online accuracy**, compared with 43.5% for single-rollout DIS and 10.5% for the running-mean baseline.

[![Original MATH accuracy and reward over 1,000 steps. SAO reached 49.3% online accuracy over the final 50 steps. Open the interactive curves.](./profile/sao.svg)](https://foosynaptic.github.io/?project=alignment#sao)

### [Throughput and accuracy with delayed policy updates](https://foosynaptic.github.io/?project=alignment#kimi3-align)

In a [controlled training experiment](https://github.com/fooSynaptic/kimi3-align), four steps of policy lag raised throughput by **32%**. Accuracy on 256 held-out MATH problems fell from 78.1% to 75.0%.

[![Training reward for synchronous and asynchronous runs. The faint lines show all 200 updates, with a trailing 20-step mean overlaid.](./profile/policy-lag.svg)](https://foosynaptic.github.io/?project=alignment#kimi3-align)

### [LLM decisions in 12 ms](https://foosynaptic.github.io/?project=inference#projects)

A [classifier trained on the eighth layer](https://github.com/fooSynaptic/jev-any-llm) made decisions **42.5× faster** than free-text generation on AG News. Accuracy rose from 87.05% to 91.73%.

[![Decision latency fell from 511.05 ms to 12.04 ms and accuracy rose from 87.05% to 91.73%. Open the benchmark.](./profile/decision.svg)](https://foosynaptic.github.io/?project=inference#projects)

### Architecture and causality

- **[DeepSeek Mechanism Atlas](https://foosynaptic.github.io/?project=mechanisms#projects)** — Explore KV compression, sparse attention and speculative decoding in the [illustrated guide](https://foosynaptic.github.io/deepseek-mechanism-atlas/).
- **[Inferring causal direction from observational data](https://foosynaptic.github.io/?project=causality#projects)** — My method identified the direction correctly in 84% of 1,200 held-out pairs across four benchmarks.

## Merged upstream

- [vLLM #62224](https://github.com/vllm-project/vllm/pull/62224) — Fixed text-only LoRA adapter loading for the language model inside multimodal wrappers.
- [voicebox #955](https://github.com/jamiepine/voicebox/pull/955) — Encode voice prompts in inference mode.
- [multitail #72](https://github.com/folkertvanheusden/multitail/pull/72) — Fold progress updates into training logs.

<details>
<summary>More research and tools</summary>

- [peft-adapter-merger](https://github.com/fooSynaptic/peft-adapter-merger) — Merge LoRA adapters into deployable weights.
- [py_pcalg](https://github.com/fooSynaptic/py_pcalg) — Recover causal graph skeletons with the PC algorithm.
- [upstream-fix-gate](https://github.com/fooSynaptic/upstream-fix-gate) — Check whether a proposed fix has already landed upstream.

</details>
