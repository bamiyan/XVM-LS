# XVM-LS ホームページ

`docs/` の `index.html` と `assets/` は、このフォルダから生成したものです。直接編集せず、`src/` を直してビルドしてください。

```
cd site
npm install
npm run build
```

## 直す場所

| 内容 | ファイル |
| --- | --- |
| ダウンロード、そのほかの機能、GET STARTED、フッター | `src/page.body.html` |
| 機能の見出しと説明文、アプリ画面 | `src/stage.html` |
| アプリ画面の動き、デモ、サンプルデータ | `src/stage.js` |
| 見た目 | `src/page.css`、`src/stage.css` |
| ページタイトル、説明文、共有用の画像 | `src/page.html` |
| 画像 | `src/images/` |

`stage.html` の `{{ 名前 }}` には、`stage.js` の `renderVals()` が返す値が入ります。

## 確認

```
cd docs
python -m http.server
```

## 公開

GitHub の Settings → Pages で、Source を「Deploy from a branch」、Branch を `main`、フォルダを `/docs` にします。`main` に push すると更新されます。
