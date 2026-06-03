// cosme-app/src/main.ts
import './style.css';

const app = document.querySelector<HTMLDivElement>('#app');
//HTMLの中から <div id="app"></div> を探して、app という変数に入れる
if (app) {//appが見つかったら（一応確認してる）
  //div id="app" の中にHTMLを入れている。
  //``を使用して複数行分のHTMLを一気に記述
  app.innerHTML = `
    <main class="app">
        <section class="home-card">
            <p class="label">Cosme Recommend App</p>
            <h1>🍭コスメ購入おすすめアプリ🍬</h1>
            <p class="description">
                持っているコスメ、欲しいコスメ、お金情報を整理して、次に買う候補を考えるアプリです。
            </p>
            <nav class="menu">
                <button>持っているコスメ</button>
                <button>欲しいコスメ</button>
                <button>お金情報</button>
                <button>おすすめを見る</button>
            </nav>
        </section>
    </main>
  `;
}