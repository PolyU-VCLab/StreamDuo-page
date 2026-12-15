# Case study clips

The clips use the observation window for each question. The video view preserves the source frame rate. Model Frames replays selected observations at one sample per second.

## OVO-Bench

| Case | Question | Source | Video |
| --- | --- | --- | --- |
| Ironed shirt | EPM 259 | OpenEQA | [closet.webm](closet.webm) |
| Hat rack | EPM 233 | OpenEQA | [hat.webm](hat.webm) |
| Taking out trash | ACR 1317 | AutoEvalMetaData | [trash.webm](trash.webm) |

The [OVO-Bench authors](https://github.com/JoeLeelyf/OVO-Bench) distribute the [benchmark](https://huggingface.co/datasets/JoeLeelyf/OVO-Bench) under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). The three silent WebM adaptations here use the same license. We resized the benchmark clips to 640 × 360 and encoded them as VP9 without frame interpolation. Both OpenEQA clips run at 1 fps in the benchmark.
