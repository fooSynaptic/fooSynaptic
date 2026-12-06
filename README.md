[![Research Terrain by fooSynaptic. Open the interactive project map.](./profile/terrain.svg)](https://foosynaptic.github.io/)

I’m **fooSynaptic**, a machine learning engineer based in Shanghai. I build LLM post-training pipelines and optimize inference so applications can make decisions in milliseconds.

[Research Terrain](https://foosynaptic.github.io/) · [Field notes](https://foosynaptic.github.io/#notes) · [X @jiajia281088](https://x.com/jiajia281088)

## [Choosing an LLM post-training strategy](https://foosynaptic.github.io/reports/infer-or-recall/)

**421 training runs across five studies.** Can a model apply a rule to a new case? Can it recall a fact when the question changes? I compared LoRA and full fine-tuning on both tasks, then measured how often a single run met the accuracy target.

On 1,024 facts taught four ways, lowering LoRA’s learning rate raised the number of runs reaching 99% accuracy from **3 of 8 to 6 of 8**. Full fine-tuning reached the target in **all 8**, at a higher compute cost.

[Explore individual runs](https://foosynaptic.github.io/reports/infer-or-recall/#run-atlas) · [Test rule transfer](https://foosynaptic.github.io/reports/infer-or-recall/#transfer) · [Compare reliability and cost](https://foosynaptic.github.io/reports/infer-or-recall/#delivery)

## Selected work

- **[Single-rollout asynchronous optimization](https://github.com/fooSynaptic/Single-rollout-async-Optimization)** — I reproduced SAO on MATH with one rollout per prompt. [Follow the accuracy and reward curves](https://foosynaptic.github.io/?project=alignment#sao).
- **[Policy lag in RL training](https://github.com/fooSynaptic/kimi3-align)** — Allowing four steps of lag raised throughput from 32.8 to 43.3 steps per hour. Accuracy on 256 held-out MATH problems fell from 78.1% to 75.0%.
- **[LLM decisions in 12 ms](https://github.com/fooSynaptic/jev-any-llm)** — On AG News, a classifier at layer 8 of Qwen3.5-4B was 42.5× faster than free-text generation. [Compare speed and accuracy](https://foosynaptic.github.io/?project=inference#projects).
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
