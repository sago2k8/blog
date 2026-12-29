---
title: 'hello, world'
description: 'First post: who I am and what this blog is going to be about.'
pubDate: 2026-12-29
tags: ['meta']
---

Every programmer's first program prints `hello, world`, so it seems like the right way to start
a blog too.

I'm Santiago Jimenez Giraldo, a Colombian software builder living in A Coruña. I work at ClickHouse. The rest
of the time I'm usually reading an RFC, fighting with a Nix derivation, or checking the surf
forecast.

## what to expect

Notes, mostly: things I learned the hard way and want to remember, written down in case they save
someone else a few hours.

- **systems programming** in Zig, Go and Rust
- **databases, streaming and distributed systems**
- **formal verification**: model checking, TLA+, Lean, and when they're worth the effort
- **AI agents and tooling** for real engineering work
- **my setup**: Nix, Neovim, Linux
- and now and then, **life in Galicia**

Some posts will be in English, some in Spanish, and some in both.

```zig
const std = @import("std");

pub fn main() void {
    std.debug.print("hello, world\n", .{});
}
```

See you in the next one.
