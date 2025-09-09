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
import Editor from "./Editor"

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
      <Editor />
    </div>
  )
}
