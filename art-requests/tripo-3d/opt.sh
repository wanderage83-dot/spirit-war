#!/bin/bash
# raw/<key>.glb → /home/user/spirit-war/models/3d/<key>.glb (웹용 압축)
OUT=/home/user/spirit-war/models/3d; mkdir -p $OUT
STRUCT="wall wall-tower main-gate keep tower fac-spear fac-shield fac-bow fac-horse depot pass-gate palisade townhouse hall-column desert-ruin stone-well"
for f in raw/*.glb; do k=$(basename $f .glb); [ -f $OUT/$k.glb ] && continue
 ts=256; sr=0.35; for s in $STRUCT; do [ $s = $k ] && ts=512 && sr=0.5; done
 npx -y @gltf-transform/cli@4.1.1 optimize $f $OUT/$k.glb --compress quantize --texture-compress webp --texture-size $ts --simplify-ratio $sr >/dev/null 2>&1 && echo "$k $(stat -c%s $OUT/$k.glb)"
done
