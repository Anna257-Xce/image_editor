// 🌐 シンプルな英語/日本語翻訳システム
const translations = {
  en: {
    title: "Image Editor",
    subtitle: "Our free Photo Editor gives you all the tools to bring ideas to life. With intuitive drag-and-drop and advanced features, photo editing is quick and easy. Create standout content, one image at a time.",
    upload: "Upload Image",
    drop: "or drop a file",
    change: "Change Image",
    start: "Start Editing",
    footer: "© 2025 Image Editor Project — Designed with Style",
    backbutton: "← Back to Upload Page",
    edit: "Editing Tools",
    brightness: "💡 Brightness",
    contrast: "🌓 Contrast",
    grayscale: "⚫ Grayscale",
    sepia: "🟤 Sepia",
    invert: "🔄 Invert",
    blur: "💨 Blur",
    rotate: "🔁 Rotate",
    flip: "↔ Flip",
    crop: "✂ Crop",
    reset: "🧼 Reset",
    publish: "🌐 Publish",   
  },

  jp: {
    title: "画像エディター",
    subtitle: "無料のフォトエディターで、アイデアを形にするためのすべてのツールを提供します。直感的なドラッグ＆ドロップと高度な機能で、写真編集は簡単・スピーディ。目を引くコンテンツを、一枚ずつ作り上げましょう。",
    upload: "画像アップロード",
    drop: "ファイルを選択",
    change: "画像を変更",
    start: "スタートエディット",
    footer: "© 2025 画像エディタープロジェクト — スタイリッシュに設計",
    edit: "編集機能",
    backbutton: "← アップロード画面に戻る",
    brightness: "💡 明るさ",
    contrast: "🌓 コントラスト",
    grayscale: "⚫ グレースケール",
    sepia: "🟤 セピア",
    invert: "🔄 反転",
    blur: "💨 ぼかし",
    rotate: "🔁 回転",
    flip: "↔ 反転",
    crop: "✂ トリミング",
    reset: "🧼 リセット",
    publish: "🌐 公開", 
  },
};

// 言語切替関数
function setLanguage(lang) {
  document.querySelectorAll("[data-text]").forEach(el => {
    const key = el.getAttribute("data-text");
    if (translations[lang] && translations[lang][key]) {
      el.innerText = translations[lang][key];
    }
  });

  // 選択した言語を保存
  localStorage.setItem("lang", lang);
}

// 📸 アップロードページ (index.html)
// ================================
const fileInput = document.getElementById("fileInput");
const uploadBtn = document.getElementById("uploadBtn");
const uploadContent = document.getElementById("uploadContent");
const preview = document.getElementById("preview");
const previewImage = document.getElementById("previewImage");
const fileName = document.getElementById("fileName");
const changeBtn = document.getElementById("changeBtn");
const startButton = document.getElementById("startButton");

if (fileInput && startButton) {
  let uploaded = false;

  // アップロードボタンクリックでファイル選択
  uploadBtn.addEventListener("click", () => fileInput.click());

  // ファイル選択時の処理
  fileInput.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;

    // 画像ファイルか確認
    if (!file.type.startsWith("image/")) {
      alert("⚠️ 画像ファイルをアップロードしてください。");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      uploaded = true;
      localStorage.setItem("uploadedImage", reader.result);

      // プレビュー表示
      previewImage.src = reader.result;
      fileName.textContent = file.name;
      uploadContent.style.display = "none";
      preview.style.display = "block";

      // Start Editingボタン有効化
      startButton.style.pointerEvents = "auto";
      startButton.style.opacity = "1";
    };
    reader.readAsDataURL(file);

    // ====== 画像アップロード時のスクロール切替 ======
    const fileInput2 = document.getElementById("fileInput");
    if (fileInput2) {
      fileInput2.addEventListener("change", (event) => {
        const hasFile = event.target.files && event.target.files.length > 0;
        if (hasFile) {
          document.body.classList.add("image-uploaded");
          console.log("✅ スクロール有効 - 画像アップロード済み");
        } else {
          document.body.classList.remove("image-uploaded");
          console.log("❌ スクロール無効 - 画像なし");
        }
      });
    }
  });

  // 画像変更ボタン
  changeBtn.addEventListener("click", () => fileInput.click());

  // アップロード前にStart Editing防止
  startButton.addEventListener("click", (e) => {
    if (!uploaded) {
      e.preventDefault();
      alert("📸 続行する前に写真をアップロードしてください！");
    }
  });
}

// ================================
// 🖼️ エディターページ (start.html)
// レスポンシブキャンバス — 安定版
// ================================
const canvas = document.getElementById("editorCanvas");

if (canvas) {
  const ctx = canvas.getContext("2d");
  const img = new Image();

  // ウィンドウサイズ変更時にキャンバスリサイズ
  const resizeCanvas = () => {
    // キャンバスサイズをウィンドウの90% (または親要素) に設定
    const parent = canvas.parentElement;
    const width = Math.min(parent.clientWidth * 0.9, 900); // 最大幅制限
    const height = width * 0.65; // 16:10 アスペクト比

    canvas.width = width;
    canvas.height = height;

    // 画像がある場合は再描画
    if (img.src) drawImageCentered();
  };

  // 画像を中央にスケーリングして描画
  const drawImageCentered = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (!img.width || !img.height) return;

    const scale = Math.min(
      canvas.width / img.width,
      canvas.height / img.height
    );
    const x = (canvas.width - img.width * scale) / 2;
    const y = (canvas.height - img.height * scale) / 2;

    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  // localStorageから保存済み画像をロード
  window.addEventListener("load", () => {
    resizeCanvas();

    const saved = localStorage.getItem("uploadedImage");

    if (saved) {
      img.src = saved;
      img.onload = () => {
        drawImageCentered();
      };
    } else {
      ctx.fillStyle = "#fff";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#777";
      ctx.font = "20px Poppins, sans-serif";
      ctx.textAlign = "center";
      ctx.fillText("No image uploaded yet.", canvas.width / 2, canvas.height / 2);
    }
  });

  // ウィンドウリサイズ時に再描画
  window.addEventListener("resize", resizeCanvas);

  // 戻るボタン追加
  window.addEventListener("DOMContentLoaded", () => {
    // 戻るボタン作成
    const backBtn = document.createElement("button");
    backBtn.className = "back-button";
    backBtn.setAttribute("data-text", "backbutton"); // 言語切替に重要

    // スタイル
    backBtn.style.cssText = `
      position: fixed;
      top: 15px;
      left: 15px;
      padding: 10px 20px;
      border: none;
      border-radius: 20px;
      background: linear-gradient(135deg,#6e8efb,#a777e3);
      font-weight: 600;
      cursor: pointer;
      box-shadow: 0 4px 10px rgba(0,0,0,0.2);
      z-index: 1000;
      display: inline-block;
      white-space: nowrap;
    `;

    // クリックイベント追加
    backBtn.addEventListener("click", () => {
      window.location.href = "index.html";
    });

    // ボディに追加
    document.body.appendChild(backBtn);

    // 初期言語設定
    setLanguage(localStorage.getItem("lang") || "en");
  });
}
