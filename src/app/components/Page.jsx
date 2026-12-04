import React from "react";

import MpvButton from "./MpvButton";
import MessageBox from "./MessageBox";

export default function Page({ onClick, text, notice }) {
    return (
        <>
            <MpvButton onClick={onClick} />
            {notice ? (
                <MessageBox text={notice.text} error={notice.error} wrap />
            ) : (
                <MessageBox text={text} />
            )}
        </>
    );
}
