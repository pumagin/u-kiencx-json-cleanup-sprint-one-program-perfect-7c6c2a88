# JSON Cleanup Sprint: One Program, Perfect Output

[![make.fun](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?ref=z9221bm1)
[![rank](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/pumagin/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/rank.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?ref=z9221bm1)
[![reward](https://make.fun/badge/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/pumagin/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88/reward.svg)](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?ref=z9221bm1)

Entry for the [make.fun competition](https://make.fun/c/u-kiencx-json-cleanup-sprint-one-program-perfect-7c6c2a88?ref=z9221bm1): a Node.js 22 program that reads a JSON array of records from stdin, keeps the first record for each `id`, sorts the survivors by ascending numeric `id` (negatives and large safe integers included), and writes the resulting JSON array to stdout with every field preserved.

`main.ts` writes that program's source to `/output/entry.txt`. The program itself uses only the Node.js standard library: one pass indexing first records by id in a `Map`, then a numeric sort.
