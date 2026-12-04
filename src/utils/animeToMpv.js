import { getDefaultStore } from "jotai";
import { Base64 } from "js-base64";

import { videoTitleAtom, videoSnAtom } from "../atoms/animeAtom";
import { showNotice } from "./notice";

const store = getDefaultStore();

export const animeToMpv = (url) => {
    const title = `${store.get(videoTitleAtom)} - 巴哈姆特動畫瘋 - {${store.get(videoSnAtom)}}`;

    const encodedUrl = Base64.encodeURI(url);
    const encodedTitle = Base64.encodeURI(title);
    console.log("ani2mpv: 使用 ani2mpv:// 開啟 MPV");

    window.location.href = `ani2mpv://play/${encodedUrl}/?v_title=${encodedTitle}`;

    /*
     * 瀏覽器不會告訴網頁連結有沒有被開啟，沒裝 handler 時會毫無反應
     *
     */
    showNotice(
        "已送出 ani2mpv:// 連結。MPV 沒有開啟的話，請確認已安裝 ani2mpv-handler"
    );
};
