# FRC Robot Builder
Needs the Emscripten SDK (emsdk, activated) and internet access for Three.js from jsDelivr.

    emcc core.cpp -O3 -sWASM=1 -sSTANDALONE_WASM --no-entry -o core.wasm
    python3 -m http.server 8000

Open http://localhost:8000. G = move, R = rotate (yaw), Delete, Ctrl+Z / Ctrl+Y.
Weights, sizes and top speeds are rough estimates. Check limits against the current game manual.
