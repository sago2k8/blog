---
title: 'hola, mundo'
description: 'Primer post: quién soy y de qué va a ir este blog.'
pubDate: 2026-12-29
tags: ['meta']
---

El primer programa de cualquier programador imprime `hello, world`, así que también parece la
forma correcta de empezar un blog.

Soy Santiago Jimenez Giraldo, colombiano viviendo en A Coruña, y construyo software. Trabajo en
ClickHouse. El
resto del tiempo suelo estar leyendo algún RFC, peleando con una derivación de Nix o mirando el
parte de olas.

## qué esperar

Notas, sobre todo: cosas que aprendí por las malas y quiero recordar, escritas por si le ahorran
unas horas a alguien más.

- **programación de sistemas** en Zig, Go y Rust
- **bases de datos, streaming y sistemas distribuidos**
- **verificación formal**: model checking, TLA+, Lean, y cuándo vale la pena el esfuerzo
- **agentes de IA y herramientas** para ingeniería de verdad
- **mi setup**: Nix, Neovim, Linux
- y de vez en cuando, **la vida en Galicia**

Algunos posts estarán en inglés, otros en español y otros en los dos.

```zig
const std = @import("std");

pub fn main() void {
    std.debug.print("hola, mundo\n", .{});
}
```

Nos vemos en el siguiente.
