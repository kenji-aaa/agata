# 音の出どころ

すべて **CC0**(作者が権利を手放したもの。クレジットは不要)。OpenGameArt の各ページで、2026-12-27 に確認した。
ゲームに合わせて、大きさをそろえ、形式を変えてある。

| ファイル | 使う場面 | もとの曲・音 | 作者 | ページ |
|---|---|---|---|---|
| `cover.mp3` | 表紙 | Apple Cider | Zane Little Music | https://opengameart.org/content/apple-cider |
| `week.mp3` | ふだんの1週間 | Hot Springs Town | Kistol | https://opengameart.org/content/hot-springs-town |
| `town.mp3` | まち | Cozy Puzzle In-Game 1 | MintoDog | https://opengameart.org/content/cozy-puzzle-in-game-1 |
| `sum.mp3` | 月のまとめ | Cozy Puzzle Clear (Loop) | MintoDog | https://opengameart.org/content/cozy-puzzle-jingle-result |
| `tale.mp3` | 物語、エンドロール | Happy Lullaby (song17) | cynicmusic | https://opengameart.org/content/happy-lullaby-song17 |
| `se/tap.wav` `se/ok.wav` `se/coin.wav` `se/ng.wav` | 押す、決まる、お金、できない | Interface Sounds(drop 002、confirmation 001、confirmation 002、question 002) | Kenney | https://opengameart.org/content/interface-sounds |
| `se/week.mp3` | 1週間がすすむ | 85 Short music jingles(STEEL 10) | Kenney | https://opengameart.org/content/85-short-music-jingles |
| `se/fan.mp3` | お祝い | Cozy Puzzle Clear (Jingle) | MintoDog | https://opengameart.org/content/cozy-puzzle-jingle-result |

`se/` の6つは `build.py` が `agata.html` に埋めこむ。曲の5つは、ゲームが `oto/` から読む。`oto/` がないと、曲なしで動く。
