# ani2mpv

ani2mpv 是一個篡改猴插件，用於巴哈姆特動畫瘋，可以讓影片跳轉至本地的 MPV 播放器

## 功能

- 跳轉至本地 MPV 播放

- 使用 ani2mpv-handler 啟動 MPV，不需要修改 mpv.conf

- 檢查你是不是動畫瘋付費會員，如果不是，插件會自動模擬播放廣告的 API


## 安裝

1. 請確認你的電腦有安裝 MPV

2. 請確認你的瀏覽器有安裝 [Tampermonkey](https://www.tampermonkey.net/)

3. 執行 `npm ci && npm run build`，將 `dist/ani2mpv.user.js` 匯入 Tampermonkey

4. 安裝 [ani2mpv-handler](#ani2mpv-handler)，然後在動畫瘋按下「用 MPV 播放」

## ani2mpv-handler

模仿 [external-player](https://github.com/LuckyPuppy514/external-player) 的做法，由 handler 在 MPV 指令加上 Origin header

優點是不需要修改 mpv.conf ，減少麻煩，也沒有與其他插件衝突的問題

為了安全，handler 只接受 `https://bahamut.akamaized.net/` 的影片網址，其他網站送來的 `ani2mpv://` 連結會被拒絕

### Linux

執行：

```
./handler/linux/install.sh
```

會把 `ani2mpv-handler` 安裝到 `~/.local/bin`，並註冊 `ani2mpv://` 連結

如果 mpv 不在 PATH 裡，可以建立 `~/.config/ani2mpv/handler.conf` 指定路徑：

```
mpv=/path/to/mpv
```

移除：

```
./handler/linux/install.sh --uninstall
```

### Windows

1. 把 `handler/windows` 資料夾放到固定的位置

2. 如果 mpv 不在 PATH 裡，編輯 `config.ini` 設定 mpv 的路徑，例如：

   - mpv：`mpv=C:\Program Files\mpv\mpv.exe`

   - mpv.net：`mpv=C:\Program Files\mpv.net\mpvnet.exe`

   - MPV Lazy：`mpv=D:\MPV_lazy\mpv.exe`

3. 執行 `install.bat` 註冊 `ani2mpv://` 連結

移除：執行 `uninstall.bat`

## 首次安裝 Tampermonkey

如果你是使用 Chrome 瀏覽器，在首次安裝 Tampermonkey 可能會遇到以下問題：

Please enable developer mode to allow userscript injection. Click here for more info how to do this.

https://www.tampermonkey.net/faq.php#Q209

Chrome 瀏覽器需要你到 chrome://extensions 開啟開發者模式，這樣 Tampermonkey 才能順利運行


## License

MIT License

建立至 [vite-plugin-monkey](https://github.com/lisonge/vite-plugin-monkey) 框架的 React 專案
