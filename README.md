<picture>
  <source media="(max-width: 767px)" srcset="./profile/intro-mobile.svg">
  <img width="100%" src="./profile/intro.svg" alt="fooSynaptic. I’m a machine learning engineer working on Game AI. I started in natural language processing, then built systems for content recommendations and ad ranking. I build training and evaluation pipelines for large language models and reinforcement learning. I test how well they work on new data and what they cost. Open source. EasyRec Collaborator. Recommender systems and training pipelines. vLLM. I co-authored a fix for loading text-only LoRA adapters in multimodal models. Selected research.">
</picture>

<details>
<summary>Post-training · <strong>Choosing an LLM post-training strategy</strong></summary>

I compared LoRA and full fine-tuning across 489 runs. I tested rule transfer on new records and factual recall by asking about familiar records in new ways.

In 30 paired trials on factual recall, LoRA met the 99% accuracy target 23 times. Using validation to trigger full fine-tuning caught four of the seven failures. The other three passed validation and failed the independent test.

[Explore the cost and reliability trade-off](https://foosynaptic.github.io/reports/infer-or-recall/index.html#decision)

</details>

<details>
<summary>Reinforcement learning · <strong>GRPO Sampling</strong></summary>

I took the same 16 answers to a problem and computed a gradient two ways. I compared all 16 answers together, then averaged the gradients of eight pairs. The two calculations differed in how they grouped rewards and weighted answer lengths. Their median cosine similarity was 0.643.

When I matched checkpoints to within 1% in generated tokens, neither model consistently improved on new problems with eight attempts per question. I start with four and spend the remaining budget on more questions.

[Read the gradient experiments](https://foosynaptic.github.io/reports/post-training-geometry/GRPO-study-en.html)

</details>
