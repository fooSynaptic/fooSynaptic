<picture>
  <source media="(max-width: 767px)" srcset="./profile/intro-mobile.svg">
  <img width="100%" src="./profile/intro.svg" alt="fooSynaptic. I’m a machine learning engineer working on Game AI. I started in natural language processing, then built systems for content recommendations and ad ranking. My research focuses on large language models and reinforcement learning. I study how models learn from feedback and how reliably they apply what they learn. Open source. EasyRec Collaborator. Recommender systems and training pipelines. vLLM. I co-authored a fix for loading text-only LoRA adapters in multimodal models. Selected research.">
</picture>

<details>
<summary>Post-training · <strong>Choosing an LLM post-training strategy</strong></summary>

Across 489 training runs, I tested how well models applied rules to new cases and recalled facts in unfamiliar wording. On a task with 1,024 facts, low-rank adaptation led on average after one run. Full fine-tuning pulled ahead when I could train twice and choose the stronger run on a validation set.

</details>

<details>
<summary>Reinforcement learning · <strong>The cost of training on answers from an older model</strong></summary>

In asynchronous training, one model generates answers while another learns from them. Letting the first model lag four updates behind sped up training by 32%. Accuracy on 256 held-out math problems fell from 78.1% to 75.0%.

</details>
