"use client";

import { useMemo, useRef, useState } from "react";
import "jodit/es2021/jodit.fat.min.css";
import JoditEditor from "jodit-react";
import Jodit from "jodit";

const Editor = () => {
    const editor = useRef<any | null>(null);
    const [content, setContent] = useState("");

    const config = useMemo(
        () => ({
            readonly: false,
            placeholder: "Start typing...",
            uploader: {
                insertImageAsBase64URI: false,
                url: "https://dev-seller-api.worldtradex.com/files",
                method: "POST",

                // Jodit already sends files[0], no remap needed
                prepareData: (formData: FormData) => formData,

                process: (resp: any) => {
                    console.log("Uploader raw response:", resp);

                    return {
                        files: resp?.files || [],
                        isImages: resp?.files?.map(() => true) || [],
                        path: "",
                        baseurl: resp?.files?.length
                            ? resp.files[0].replace(/\/[^\/]+$/, "")
                            : "",
                        newfilename: "",
                        messages: resp?.success ? ["Upload successful"] : ["Upload failed"],
                    };
                },

                isSuccess: (resp: any) => Boolean(resp?.success),
                getMessage: (resp: any) =>
                    resp?.messages?.join(", ") || (resp?.success ? "File uploaded" : "Upload failed"),

                defaultHandlerSuccess(this: any, data: any) {
                    if (data.files?.length && editor.current) {
                        editor.current.s.insertImage(data.files[0]);
                    }
                },

                defaultHandlerError(err: Error) {
                    console.error("Upload failed:", err);
                    alert("Upload failed: " + err.message);
                },
            },


            buttons:
                "bold,italic,underline,strikethrough,eraser,ul,ol,table,font,fontsize,paragraph,lineHeight,superscript,subscript,link,image,video,source",
        }),
        []
    );

    return (
        <div className="p-6 max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold mb-6">Jodit Rich Text Editor</h1>

            <div className="mb-6 border rounded shadow">
                <JoditEditor
                    ref={editor}
                    value={content}
                    config={config}
                    tabIndex={1}
                    onBlur={(newContent) => setContent(newContent)}
                    onChange={(newContent) => setContent(newContent)}
                />
            </div>

            {/* Raw HTML output */}
            <div className="p-4 border rounded bg-gray-50">
                <h2 className="text-xl font-semibold mb-2">Editor Output (HTML):</h2>
                <pre className="whitespace-pre-wrap">{content}</pre>
            </div>

            {/* Rendered preview */}
            <div className="p-4 border rounded bg-white mt-4">
                <h2 className="text-xl font-semibold mb-2">Rendered Preview:</h2>
                <div dangerouslySetInnerHTML={{ __html: content }} />
            </div>
        </div>
    );
};

export default Editor;
