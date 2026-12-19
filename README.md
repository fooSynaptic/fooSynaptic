[![Research Terrain by fooSynaptic. Open the interactive project map.](./profile/terrain.svg)](https://foosynaptic.github.io/)

I’m **fooSynaptic**, a machine learning engineer and [EasyRec Collaborator](https://github.com/alibaba/EasyRec). I build LLM post-training pipelines and optimize inference so applications can make decisions in milliseconds.

[Research Terrain](https://foosynaptic.github.io/) · [Field notes](https://foosynaptic.github.io/#notes) · [X @jiajia281088](https://x.com/jiajia281088)

## [Choosing an LLM post-training strategy](https://foosynaptic.github.io/reports/infer-or-recall/)

Can a model apply a rule to a new case, or must it recall a fact? Across **489 training fits**, I compared how LoRA and full fine-tuning handle both. On 15 fresh tables of 1,024 facts, low-rate LoRA cleared 99% test accuracy in **23/30** fits. Retrying on a low development score raised that to **27/30** at **4.15 GPUh** per delivery. Full fine-tuning reached **30/30** at **15.97 GPUh**. These are interim results from the first 15 of 100 planned tables.

[![How many deliveries passed within budget? LoRA 23/30, LoRA-first 27/30 and Full-FT 30/30.](./profile/fresh-budget.svg)](https://foosynaptic.github.io/reports/infer-or-recall/#fresh-tables)

[Explore individual runs](https://foosynaptic.github.io/reports/infer-or-recall/#run-atlas) · [Explore rule transfer](https://foosynaptic.github.io/reports/infer-or-recall/#transfer) · [Explore fresh-table delivery costs](https://foosynaptic.github.io/reports/infer-or-recall/#fresh-tables)

## Selected work

### [Can one rollout per prompt sustain learning?](https://foosynaptic.github.io/?project=alignment#sao)

I reproduced [Single-rollout Asynchronous Optimization (SAO)](https://github.com/fooSynaptic/Single-rollout-async-Optimization) on MATH. Over the last 50 steps, SAO averaged **49.3% online accuracy**, compared with 43.5% for single-rollout DIS and 10.5% for the running-mean baseline.

[![Original MATH accuracy and reward over 1,000 steps. SAO reached 49.3% online accuracy over the final 50 steps. Open the interactive curves.](./profile/sao.svg)](https://foosynaptic.github.io/?project=alignment#sao)

### [How does policy lag affect RL training?](https://foosynaptic.github.io/?project=alignment#kimi3-align)

In [kimi3-align](https://github.com/fooSynaptic/kimi3-align), four steps of policy lag raised throughput by **32%**. Accuracy on 256 held-out MATH problems fell from 78.1% to 75.0%.

[![Training reward for synchronous and asynchronous runs. The faint lines show all 200 updates, with a trailing 20-step mean overlaid.](./profile/policy-lag.svg)](https://foosynaptic.github.io/?project=alignment#kimi3-align)

### [LLM decisions in 12 ms](https://foosynaptic.github.io/?project=inference#projects)

With [jev-any-llm](https://github.com/fooSynaptic/jev-any-llm), a trained layer-8 classifier made decisions **42.5× faster** than free-text generation on AG News. Accuracy rose from 87.05% to 91.73%.

[![Decision latency fell from 511.05 ms to 12.04 ms and accuracy rose from 87.05% to 91.73%. Open the benchmark.](./profile/decision.svg)](https://foosynaptic.github.io/?project=inference#projects)

### Architecture and causality

- **[DeepSeek Mechanism Atlas](https://foosynaptic.github.io/?project=mechanisms#projects)** — Explore KV compression, sparse attention and speculative decoding in the [illustrated guide](https://foosynaptic.github.io/deepseek-mechanism-atlas/).
- **[Func-IGCI](https://foosynaptic.github.io/?project=causality#projects)** — When can we infer causal direction? Func-IG-CELICI identified the direction correctly in 84% of 1,200 held-out pairs across four benchmarks.

## Merged upstream

- [vLLM #62224](https://github.com/vllm-project/vllm/pull/62224) — Fixed text-only LoRA adapter loading for the language model inside multimodal wrappers.
- [voicebox #955](https://github.com/jamiepine/voicebox/pull/955) — Encode voice prompts in inference mode.
- [multitail #72](https://github.com/folkertvanheusden/multitail/pull/72) — Fold progress updates into training logs.

<details>
<summary>More research and tools</summary>

- [peft-adapter-merger](https://github.com/fooSynaptic/peft-adapter-merger) — Merge LoRA adapters into deployable weights.
- [embfree-rag](https://github.com/fooSynaptic/embfree-rag) — Retrieve Chinese transcript passages with TF-IDF.
- [py_pcalg](https://github.com/fooSynaptic/py_pcalg) — Recover causal graph skeletons with the PC algorithm.
- [upstream-fix-gate](https://github.com/fooSynaptic/upstream-fix-gate) — Check whether a proposed fix has already landed upstream.

</details>
