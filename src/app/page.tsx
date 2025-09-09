"use client"

import type React from "react"

import { useEditor, EditorContent } from "@tiptap/react"
import StarterKit from "@tiptap/starter-kit"
import Image from "@tiptap/extension-image"
import { Table } from "@tiptap/extension-table"
import { TableRow } from "@tiptap/extension-table-row"
import { TableHeader } from "@tiptap/extension-table-header"
import { TableCell } from "@tiptap/extension-table-cell"
import Placeholder from "@tiptap/extension-placeholder"
import TextAlign from "@tiptap/extension-text-align"
import Underline from "@tiptap/extension-underline"
import { Color } from "@tiptap/extension-color"
import { TextStyle } from "@tiptap/extension-text-style"
import { useState, useRef } from "react"

export default function Home() {
  const [showPreview, setShowPreview] = useState(false)
  const [showHTML, setShowHTML] = useState(false)
  const [tableRows, setTableRows] = useState(3)
  const [tableCols, setTableCols] = useState(3)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit,
      Underline,
      TextStyle,
      Color,
      TextAlign.configure({
        types: ["heading", "paragraph"],
      }),
      Image.configure({
        HTMLAttributes: {
          class: "rounded-lg max-w-full h-auto",
        },
      }),
      Table.configure({
        resizable: true,
      }),
      TableRow,
      TableHeader,
      TableCell,
      Placeholder.configure({
        placeholder: "Start writing your amazing content...",
      }),
    ],
    content:
      "<h1>Welcome to the Enhanced Text Editor!</h1><p>This is a powerful, single-file text editor with HTML output. Try all the formatting options below!</p>",
    editorProps: {
      attributes: {
        class: "focus:outline-none min-h-[400px] p-4",
      },
    },
  })

  if (!editor) {
    return <div className="flex items-center justify-center min-h-screen">Loading editor...</div>
  }

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0]
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader()
      reader.onload = (e) => {
        const src = e.target?.result as string
        editor.chain().focus().setImage({ src }).run()
      }
      reader.readAsDataURL(file)
    }
    event.target.value = ""
  }

  const triggerImageUpload = () => {
    fileInputRef.current?.click()
  }

  const insertTable = () => {
    editor.chain().focus().insertTable({ rows: tableRows, cols: tableCols, withHeaderRow: true }).run()
  }

  const setTextColor = (color: string) => {
    editor.chain().focus().setColor(color).run()
  }

  const copyHTML = () => {
    navigator.clipboard.writeText(editor.getHTML())
    alert("HTML copied to clipboard!")
  }

  const downloadHTML = () => {
    const html = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        body { font-family: system-ui, -apple-system, sans-serif; max-width: 800px; margin: 0 auto; padding: 20px; line-height: 1.6; }
        table { border-collapse: collapse; width: 100%; margin: 16px 0; }
        td, th { border: 1px solid #ddd; padding: 8px 12px; text-align: left; }
        th { background-color: #f5f5f5; font-weight: bold; }
        img { max-width: 100%; height: auto; border-radius: 8px; }
        blockquote { border-left: 4px solid #ddd; margin: 16px 0; padding-left: 16px; color: #666; }
        code { background-color: #f5f5f5; padding: 2px 4px; border-radius: 4px; font-family: monospace; }
        pre { background-color: #f5f5f5; padding: 16px; border-radius: 8px; overflow-x: auto; }
    </style>
</head>
<body>
    ${editor.getHTML()}
</body>
</html>`

    const blob = new Blob([html], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "document.html"
    a.click()
    URL.revokeObjectURL(url)
  }

  const Button = ({ onClick, active = false, disabled = false, children, className = "" }: any) => (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`px-3 py-1.5 text-sm border rounded transition-colors ${active ? "bg-blue-500 text-white border-blue-500" : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
        } ${disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"} ${className}`}
    >
      {children}
    </button>
  )

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6 text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">Enhanced Rich Text Editor</h1>
          <p className="text-gray-600 mb-4">Free & Open Source • Single File • HTML Export</p>

          <div className="flex justify-center gap-2 mb-4">
            <Button
              onClick={() => {
                setShowPreview(false)
                setShowHTML(false)
              }}
              active={!showPreview && !showHTML}
            >
              ✏️ Editor
            </Button>
            <Button
              onClick={() => {
                setShowPreview(true)
                setShowHTML(false)
              }}
              active={showPreview && !showHTML}
            >
              👁️ Preview
            </Button>
            <Button
              onClick={() => {
                setShowPreview(false)
                setShowHTML(true)
              }}
              active={showHTML}
            >
              🔧 HTML
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Editor Panel */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="border-b bg-gray-50 p-3">
              <div className="flex flex-wrap items-center gap-1 mb-2">
                <Button onClick={() => editor.chain().focus().undo().run()} disabled={!editor.can().undo()}>
                  ↶ Undo
                </Button>
                <Button onClick={() => editor.chain().focus().redo().run()} disabled={!editor.can().redo()}>
                  ↷ Redo
                </Button>

                <span className="mx-2 text-gray-600">|</span>

                <Button onClick={() => editor.chain().focus().toggleBold().run()} active={editor.isActive("bold")}>
                  <strong>B</strong>
                </Button>
                <Button onClick={() => editor.chain().focus().toggleItalic().run()} active={editor.isActive("italic")}>
                  <em>I</em>
                </Button>
                <Button
                  onClick={() => editor.chain().focus().toggleUnderline().run()}
                  active={editor.isActive("underline")}
                >
                  <u>U</u>
                </Button>
                <Button onClick={() => editor.chain().focus().toggleStrike().run()} active={editor.isActive("strike")}>
                  <s>S</s>
                </Button>

                <span className="mx-2 text-gray-600">|</span>

                <Button
                  onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
                  active={editor.isActive("heading", { level: 1 })}
                >
                  H1
                </Button>
                <Button
                  onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
                  active={editor.isActive("heading", { level: 2 })}
                >
                  H2
                </Button>
                <Button
                  onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
                  active={editor.isActive("heading", { level: 3 })}
                >
                  H3
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-1 mb-2">
                <Button
                  onClick={() => editor.chain().focus().setTextAlign("left").run()}
                  active={editor.isActive({ textAlign: "left" })}
                >
                  ⬅️ Left
                </Button>
                <Button
                  onClick={() => editor.chain().focus().setTextAlign("center").run()}
                  active={editor.isActive({ textAlign: "center" })}
                >
                  ↔️ Center
                </Button>
                <Button
                  onClick={() => editor.chain().focus().setTextAlign("right").run()}
                  active={editor.isActive({ textAlign: "right" })}
                >
                  ➡️ Right
                </Button>

                <span className="mx-2 text-gray-600">|</span>

                <Button
                  onClick={() => editor.chain().focus().toggleBulletList().run()}
                  active={editor.isActive("bulletList")}
                >
                  • List
                </Button>
                <Button
                  onClick={() => editor.chain().focus().toggleOrderedList().run()}
                  active={editor.isActive("orderedList")}
                >
                  1. List
                </Button>
                <Button
                  onClick={() => editor.chain().focus().toggleBlockquote().run()}
                  active={editor.isActive("blockquote")}
                >
                  💬 Quote
                </Button>
                <Button onClick={() => editor.chain().focus().toggleCode().run()} active={editor.isActive("code")}>
                  &lt;/&gt; Code
                </Button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  <span className="text-sm text-gray-600">Color:</span>
                  {["#000000", "#ef4444", "#f97316", "#eab308", "#22c55e", "#3b82f6", "#8b5cf6", "#ec4899"].map(
                    (color) => (
                      <button
                        key={color}
                        onClick={() => setTextColor(color)}
                        className="w-6 h-6 rounded border-2 border-gray-300"
                        style={{ backgroundColor: color }}
                      />
                    ),
                  )}
                </div>

                <span className="mx-2 text-gray-600">|</span>

                <div className="flex items-center gap-2">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                  <Button onClick={triggerImageUpload}>📷 Upload Image</Button>
                </div>

                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={tableRows}
                    onChange={(e) => setTableRows(Number(e.target.value))}
                    className="w-12 px-1 py-1 text-sm border rounded"
                  />
                  <span className="text-sm">×</span>
                  <input
                    type="number"
                    min="1"
                    max="10"
                    value={tableCols}
                    onChange={(e) => setTableCols(Number(e.target.value))}
                    className="w-12 px-1 py-1 text-sm border rounded"
                  />
                  <Button onClick={insertTable}>📊 Table</Button>
                </div>
              </div>
            </div>

            <div className="bg-white">
              <style jsx global>{`
                .ProseMirror {
                  outline: none;
                  padding: 1rem;
                  min-height: 500px;
                }
                .ProseMirror h1 {
                  font-size: 2em;
                  font-weight: bold;
                  margin: 0.67em 0;
                  line-height: 1.2;
                }
                .ProseMirror h2 {
                  font-size: 1.5em;
                  font-weight: bold;
                  margin: 0.75em 0;
                  line-height: 1.3;
                }
                .ProseMirror h3 {
                  font-size: 1.17em;
                  font-weight: bold;
                  margin: 0.83em 0;
                  line-height: 1.4;
                }
                .ProseMirror ul {
                  list-style-type: disc;
                  margin: 1em 0;
                  padding-left: 2em;
                }
                .ProseMirror ol {
                  list-style-type: decimal;
                  margin: 1em 0;
                  padding-left: 2em;
                }
                .ProseMirror li {
                  margin: 0.5em 0;
                }
                .ProseMirror p.is-editor-empty:first-child::before {
                  color: #9ca3af;
                  content: attr(data-placeholder);
                  float: left;
                  height: 0;
                  pointer-events: none;
                }
                .ProseMirror table {
                  border-collapse: collapse;
                  table-layout: fixed;
                  width: 100%;
                  margin: 16px 0;
                  overflow: hidden;
                  border: 2px solid #374151 !important;
                }
                .ProseMirror td, .ProseMirror th {
                  min-width: 50px;
                  border: 2px solid #374151 !important;
                  padding: 8px 12px;
                  vertical-align: top;
                  box-sizing: border-box;
                  position: relative;
                  background-color: white;
                }
                .ProseMirror th {
                  font-weight: bold;
                  text-align: left;
                  background-color: #f9fafb;
                  border: 2px solid #374151 !important;
                }
                /* Added stronger border styles for better visibility */
                .ProseMirror table * {
                  border-color: #374151 !important;
                }
                .ProseMirror .selectedCell:after {
                  z-index: 2;
                  position: absolute;
                  content: "";
                  left: 0; right: 0; top: 0; bottom: 0;
                  background: rgba(59, 130, 246, 0.3);
                  pointer-events: none;
                }
                .ProseMirror blockquote {
                  border-left: 4px solid #d1d5db;
                  margin: 16px 0;
                  padding-left: 16px;
                  color: #6b7280;
                }
                .ProseMirror code {
                  background-color: #f3f4f6;
                  padding: 2px 4px;
                  border-radius: 4px;
                  font-family: 'Courier New', monospace;
                }
                .ProseMirror pre {
                  background-color: #f3f4f6;
                  padding: 16px;
                  border-radius: 8px;
                  overflow-x: auto;
                }
                .ProseMirror img {
                  max-width: 100%;
                  height: auto;
                  border-radius: 8px;
                }
              `}</style>
              <EditorContent editor={editor} />
            </div>
          </div>

          {/* Preview/HTML Panel */}
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="border-b bg-gray-50 p-3 flex justify-between items-center">
              <h3 className="font-semibold text-gray-900">{showHTML ? "HTML Output" : "Live Preview"}</h3>
              {showHTML && (
                <div className="flex gap-2">
                  <Button onClick={copyHTML} className="text-xs">
                    📋 Copy HTML
                  </Button>
                  <Button onClick={downloadHTML} className="text-xs">
                    💾 Download
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-white p-4 min-h-[500px] overflow-auto">
              {showHTML ? (
                <pre className="text-sm bg-gray-100 p-4 rounded overflow-x-auto whitespace-pre-wrap">
                  {editor.getHTML()}
                </pre>
              ) : (
                <div
                  className="prose prose-sm sm:prose-base max-w-none"
                  style={{
                    fontFamily: "system-ui, -apple-system, sans-serif",
                    lineHeight: "1.6",
                  }}
                  dangerouslySetInnerHTML={{ __html: editor.getHTML() }}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
