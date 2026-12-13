救急活動タイムライン（PWA版） 設置と使い方
==============================================

■ 中身
  index.html            アプリ本体
  sw.js                 オフラインで動かすための仕組み
  manifest.webmanifest  ホーム画面に追加したときの名前・アイコン
  exceljs.min.js        Excel出力の部品（MIT License：exceljs-LICENSE.txt）
  icons/                アイコン画像
  ※ フォルダ構成は変えずに、全部まとめて置いてください。

■ GitHub Pages に置く手順（無料）
  1. https://github.com でアカウントを作り、ログイン
  2. 右上「＋」→「New repository」
     - Repository name：例）ems-timeline
     - Public を選択 →「Create repository」
  3. 「uploading an existing file」をクリックし、
     このフォルダの中身（index.html など全部と icons フォルダ）をドラッグ
     →「Commit changes」
  4. リポジトリの「Settings」→ 左の「Pages」
     - Source：Deploy from a branch
     - Branch：main / (root) →「Save」
  5. 1〜2分後、同じ画面に表示されるURL
     https://（ユーザー名）.github.io/ems-timeline/ がアプリのアドレスです。
     このURLを使う人に送ってください。

  ※ 勤務先のWebサーバーなど、https で公開できる場所ならどこでも動きます。

■ スマホのホーム画面に追加（使う人の操作）
  iPhone：Safariで開く → 共有ボタン →「ホーム画面に追加」
  Android：Chromeで開く → メニュー（︙）→「ホーム画面に追加」または「アプリをインストール」
  一度開けば、以後は圏外でも起動・記録・Excel出力ができます。

■ Excel出力
  Android・PC：ダウンロードフォルダに保存されます。
  iPhone：共有画面が出るので「"ファイル"に保存」などを選んでください。

■ 記録データについて
  記録はそれぞれの端末の中だけに保存され、どこにも送信されません。
  ほかの人の記録は見えません。
  ブラウザのデータ消去やアプリ削除で記録も消えるので、
  事案ごとにExcel出力して保存してください。

■ アプリを更新するとき
  index.html などを差し替えたら、sw.js 1行目付近の
  const VERSION = 'v1'; の数字を 'v2' のように上げてアップロードしてください。
  使う人は、通信できる状態でアプリを2回開くと新しい版になります。
