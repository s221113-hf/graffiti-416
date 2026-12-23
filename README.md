# Graffiti.pc #416 · A sharp bound in Lean 4

[Lean proof](Check416.lean) · [Related work and search notes (中文)](Prior.md) · [UHD problem collection](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/index.html)

**Status, 23 December 2026.** The argument and Lean source have been sent to the maintainer of *Written on the Wall II*. Confirmation is pending. No claim of priority is made.

## Statement

Let $G$ be a finite connected simple graph with $n>2$ vertices and diameter at most two. Let $P$ be its leaves. Write $N(S)$ for the union of the open neighbourhoods of vertices in $S$. We interpret $i(B)$ as the number of isolated vertices in the induced subgraph $G[B]$.

An independent set $S$ is **critical** if it maximizes $d(S)=|S|-|N(S)|$ among independent sets. Among critical sets, take those of largest cardinality. Let $H$ be their union.

[Conjecture 416](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/files/conjectures.json) asks whether $|H| \ge i(N(N(P)))-2$. We obtain the sharp bound

$$
|H| \ge |P| = i(N(N(P))).
$$

In fact, **every** maximum critical independent set contains every leaf.

## Proof

If there are no leaves, both $P$ and its second neighbourhood are empty. Otherwise take a leaf $p$ with neighbour $u$. Every path from $p$ to another vertex starts through $u$. The diameter bound therefore forces $u$ to be adjacent to every other vertex.

Since $n>2$, the vertex $u$ is not a leaf. All leaves have $u$ as their only neighbour. Thus $N(P)=\{u\}$ and the second neighbourhood induces $G-u$. A vertex becomes isolated there exactly when its only neighbour was $u$. This proves the equality.

Now take a maximum critical independent set $S$. If it contained $u$, it would be the singleton $\{u\}$ with difference $2-n<0$, whereas a single leaf has difference zero. So $u$ is absent.

If any leaf were missing from $S$, we could add it while preserving independence. The set would grow by one and its neighbourhood by at most one. The difference could not decrease, so the enlarged set would still be critical, contradicting maximal cardinality. This proves the inclusion and hence the inequality. On a star, all vertices except the centre are leaves, so $H=P$ and equality holds.

The diameter hypothesis matters for the inclusion. On the path $1$–$2$–$3$–$4$, the maximum critical independent set $\{2,4\}$ misses leaf $1$. See [the path check](check-path.mjs) and the discussion of related leaf-containment results in [Prior.md](Prior.md).

## Reproduce

Use Lean 4.19.0 with the bundled standard library. The [toolchain file](lean-toolchain) selects this version for elan.

```sh
lean --version
lean Check416.lean
```

Expect exit code 0, three theorem signatures and ten axiom reports, each listing only `propext`, `Classical.choice` and `Quot.sound`. In namespace `WOW416`, inspect `graffiti416` for the original inequality, `strengthened` for the improved bound, `isolatedEq` for the isolate set, `everyMax` for leaf containment and `starSharp` for equality.

Optional cross-checks with Node.js, tested on v24.20.0, require no packages.

```sh
node verify416.js
node check-path.mjs
```

The first script tests all 11,322 eligible labelled graphs on three through six vertices (4, 26, 368 and 10,924 respectively). The second lists the three maximum critical independent sets of the four-vertex path.

## Contributions

The human project lead set the research goal, requested a publicly listed problem, prior-work searches and formal verification, and directed submission. OpenAI Codex agents located the problem, searched the literature, derived the argument, wrote and tested the code, and prepared the documentation. Lean checks the formal statements. The interpretation of the [collection’s definitions](https://www.uhd.edu/academics/sciences/mathematics-statistics/wowii/files/definitions.json) and any questions of originality remain open to review.
