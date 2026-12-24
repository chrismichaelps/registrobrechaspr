#!/usr/bin/env bash
# Compiles src/Edge.pudu to the WebAssembly module the edge host runs: .build/edge.wasm.
#
# The compiler emits C11 and hands it to the system C compiler. A stand-in for that compiler, first on PATH,
# keeps the emitted files and compiles nothing; they are then built for wasm32 against the runtime beside
# this script.
set -euo pipefail

here="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
site="$(dirname "$here")"
out="$site/.build"
llvm="${LLVM_BIN:-/opt/homebrew/opt/llvm@17/bin}"
for tool in "$llvm/clang" "$llvm/wasm-ld"; do
  [ -x "$tool" ] || { echo "edge/build.sh: $tool is missing; set LLVM_BIN to a folder with clang and wasm-ld" >&2; exit 1; }
done

rm -rf "$out/units"
mkdir -p "$out/bin" "$out/units"
native="$(PATH="${PATH//$out\/bin:/}" command -v cc)"
for name in cc clang gcc; do
  cat > "$out/bin/$name" <<SHIM
#!/usr/bin/env bash
target=""; next=""; emitted=""
for given in "\$@"; do
  [ "\$next" = o ] && target="\$given"
  next=""
  case "\$given" in -o) next=o ;; "$out"/*.c) emitted=1; cp "\$given" "$out/units/"; cp "\$(dirname "\$given")"/*.h "$out/units/" 2>/dev/null ;; "$out"/*.o) emitted=1 ;; esac
done
[ -n "\$emitted" ] || exec "$native" "\$@"
printf '#!/bin/sh\n' > "\$target"
chmod +x "\$target"
SHIM
  chmod +x "$out/bin/$name"
done

cd "$site"
# Kept products would skip the C compiler, and with it the copy.
PUDU_CACHE=off PATH="$out/bin:$PATH" pudu build src/Edge.pudu --native -o "$out/edge"
ls "$out"/units/*.c >/dev/null 2>&1 || { echo "edge/build.sh: the compiler handed over no C source" >&2; exit 1; }

flags=(--target=wasm32-unknown-unknown -std=c11 "${EDGE_LEVEL:--O2}" -mbulk-memory -msimd128 -ffunction-sections -fdata-sections -isystem "$here/libc" -fno-builtin-malloc)
printf '%s\0' "$out"/units/*.c | xargs -0 -P 6 -I {} "$llvm/clang" "${flags[@]}" -w -c {} -o {}.o
"$llvm/clang" "${flags[@]}" -Wall -Wextra -Werror -c "$here/runtime.c" -o "$out/runtime.o"
"$llvm/wasm-ld" --no-entry --gc-sections --strip-all -O2 -z stack-size=1048576 "$out"/units/*.o "$out/runtime.o" -o "$out/edge.wasm"
echo "built .build/edge.wasm ($(wc -c < "$out/edge.wasm" | tr -d ' ') bytes, $(gzip -9c "$out/edge.wasm" | wc -c | tr -d ' ') compressed)"
