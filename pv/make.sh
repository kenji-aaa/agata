#!/bin/bash
# 紹介の動画を作る。 bash pv/make.sh <作業フォルダー> <出力.mp4>   PY=numpyの入ったPython
set -e; cd "$(dirname "$0")/.."; W=$1; OUT=$2; PY=${PY:-python3}; mkdir -p "$W"
S=(s1 s2 s3 s4 s5 s6 s7 s8 s9 s10 s11 s11b s12 s13 s13b s13c s14 s15)
node pv/cap.js full s1,s4,s8,s11,s14,s13b "$W" & a=$!; node pv/cap.js full s2,s5,s7,s12,s11b "$W" & b=$!; node pv/cap.js full s3,s6,s9,s10,s13,s15,s13c "$W" & c=$!
$PY pv/sound.py "$W/pv.wav" >/dev/null; wait $a; wait $b; wait $c
for s in "${S[@]}"; do echo "file '$s.mp4'"; done > "$W/list.txt"
ffmpeg -y -v error -f concat -safe 0 -i "$W/list.txt" -i "$W/pv.wav" -af loudnorm=I=-14:TP=-1.2:LRA=9,aresample=48000 -c:v libx264 -preset medium -crf 18 -pix_fmt yuv420p -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart -shortest "$OUT"
ffprobe -v error -show_entries format=duration,size -of csv=p=0 "$OUT"
