# Phase 1 実装計画書

## 1. 修正対象ファイル

| No. | ファイル | 修正内容 |
|-----|----------|----------|
| 1 | `index.html` | ヘッダーに電話番号追加、フォームに送信先設定、画像パスとフォールバック |
| 2 | `css/style.css` | 画像読込失敗時のフォールバック背景、ヘッダー電話番号のスタイル |
| 3 | `js/main.js` | フォーム送信処理を実送信対応に変更 |
| 4 | `images/` | 新規作成＋プレースホルダーSVG 3点 |

---

## 2. それぞれ何を直すか

### 2-1. index.html

| 箇所 | 現状 | 修正後 |
|------|------|--------|
| **ヘッダー**（L30-32付近） | `</nav>` の直後、`header__cta-btn` のみ | `header__cta-btn` の前に `<a href="tel:0725-90-5116" class="header__tel">0725-90-5116</a>` を追加 |
| **ヒーロー画像**（L40） | `src="images/hero-family.jpg"` | `src="images/hero-family.svg"` に変更（プレースホルダー使用）。本番用写真を配置する際は `.jpg` に差し替え可能なコメントを追加 |
| **被害写真**（L110） | `src="images/termite-damage-real-02.jpg"` | `src="images/termite-damage-real-02.svg"` に変更 |
| **施工写真**（L352） | `src="images/treatment-real-02.jpg"` | `src="images/treatment-real-02.svg"` に変更 |
| **フォーム**（L430） | `<form class="contact__form" id="contactForm">`（action なし） | `action="https://formspree.io/f/YOUR_FORM_ID"` `method="POST"` を追加。Formspree設定用コメントを追加 |
| **フォーム送信後** | （JSで仮処理） | Formspree用の `_next`（任意）を hidden で追加。サンクスページ未作成の場合は Formspree デフォルト画面へ遷移 |

### 2-2. css/style.css

| 箇所 | 現状 | 修正後 |
|------|------|--------|
| **ヘッダー** | 電話リンク用スタイルなし | `.header__tel` を追加（フォント、色、ホバー、SP非表示→表示の調整） |
| **ヒーロー背景**（.hero__bg） | 背景色なし | `background:#2d4a3e`（フォールバック用）を追加。画像読込失敗時も崩れないようにする |
| **danger__photo / flow__photo** | 背景色なし | 親要素に `background:#e8e8e8` 相当を追加（画像読込失敗時のフォールバック） |

### 2-3. js/main.js

| 箇所 | 現状 | 修正後 |
|------|------|--------|
| **フォーム送信**（L56-70） | `e.preventDefault()` で送信を止め、setTimeout で「送信しました」のみ表示 | Formspree へ実送信する場合：`preventDefault` を削除し、ネイティブ送信に任せる。または Formspree の AJAX API を使い、送信成功時にサンクス表示。今回は**ネイティブ送信**を採用（JS変更最小） |
| **動作** | 擬似送信 | フォームの `action` が Formspree の場合、submit 時はページ遷移させる。`preventDefault` を削除するのみで対応 |

### 2-4. images/ フォルダ（新規）

| ファイル | 内容 |
|----------|------|
| `hero-family.svg` | ヒーロー用プレースホルダー（温かみのあるグラデーション、木・家のイメージ） |
| `termite-damage-real-02.svg` | 被害写真用（暗めのグレー、床下イメージ） |
| `treatment-real-02.svg` | 施工写真用（作業イメージのプレースホルダー） |
| `README.md` | 本番用 JPG 配置時の差し替え手順 |

---

## 3. 影響範囲

| 影響対象 | 内容 |
|----------|------|
| **ヒーローセクション** | 画像が SVG プレースホルダーに変わる。既存のオーバーレイ・レイアウトは維持 |
| **比較セクション（danger）** | 被害写真が SVG プレースホルダーに変わる。キャプション・カード構成は変更なし |
| **流れセクション（flow）** | 施工写真が SVG プレースホルダーに変わる。ステップ表示は変更なし |
| **ヘッダー** | PC・SP ともに電話番号リンクが追加される。ナビ・CTA の配置は維持しつつ幅調整 |
| **フォーム** | 送信先が Formspree になる。送信後に Formspree のサンクスページ（または _next で指定したURL）へ遷移 |
| **レスポンシブ** | 既存の `@media` を活用。電話番号は SP では `header__cta-btn` 付近に表示するよう調整 |
| **image-select.html** | 参照する画像パスが変わる可能性あり。SVG の場合は選択ページの更新が必要（今回は Phase 1 対象外） |

---

## 4. 実装手順

```
1. images/ フォルダを作成
2. プレースホルダー SVG 3点（hero-family, termite-damage-real-02, treatment-real-02）を作成
3. images/README.md を作成（本番写真の差し替え手順を記載）
4. index.html を修正
   - ヘッダーに電話番号リンク追加
   - 3箇所の画像 src を .svg に変更
   - フォームに action, method, 必要に応じて hidden を追加
5. css/style.css を修正
   - .header__tel スタイル追加
   - .hero__bg, .danger__photo, .flow__photo にフォールバック背景を追加
6. js/main.js を修正
   - フォームの preventDefault を削除（Formspree ネイティブ送信用）
   - 送信中の状態表示は、送信前にボタン無効化などの UX 改善は維持可能
7. 動作確認（ローカルで画像表示・フォーム送信の確認）
```

**Formspree 設定手順（運用側で実施）**  
1. https://formspree.io でアカウント作成  
2. 新規フォーム作成  
3. 発行されたフォームID（例: `xeqwgrqn`）を `YOUR_FORM_ID` に置換  
4. 送信テストを実施  

---

## 実装完了後の確認事項

1. **Formspree 設定**  
   - https://formspree.io でアカウント作成  
   - 新規フォーム作成後、発行された ID で `index.html` 内の `YOUR_FORM_ID` を置換  
   - 送信テストで受信を確認  

2. **本番用画像への差し替え**  
   - 実写真が用意できたら `images/README.md` の手順に従い、SVG → JPG へ差し替え  

3. **動作確認**  
   - ヒーロー・被害・施工の各画像が表示されること  
   - ヘッダー電話番号クリックで発信できること（実機で確認推奨）  
   - フォーム送信後、Formspree のサンクスページへ遷移すること  

---

以上を前提に実装を完了しました。
