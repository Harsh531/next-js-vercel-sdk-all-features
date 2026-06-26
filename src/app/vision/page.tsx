"use client";

import React, { useState } from 'react'

export default function VisionPage() {
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [prompt, setPrompt] = useState(
    "Describe this image in detail."
  );
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const analyseImage = async () => {
    if (!file) return;

    setLoading(true);

    const formData = new FormData();
    formData.append(
      "image",
      file
    );
    formData.append(
      "prompt",
      prompt
    )

    const result = await fetch("/api/vision", {
      method: "POST",
      body: formData
    });
    const data = await result.json();

    setResult(data.result);
    setFile(null);

    setLoading(false);
  }


  return (
    <div className="p-6 flex flex-col flex-1 gap-4 overflow-hidden">

      <div className=" flex flex-wrap gap-4 px-1 py-1 overflow-hidden ">
        <input
          value={prompt}
          onChange={(e) =>
            setPrompt(e.target.value)
          }
          placeholder="Ask about the image..."
          className="mt-4 w-full border border-zinc-800 bg-zinc-900 p-2"
        />
        <input
          type='file'
          accept='image/*'
          onChange={(e) => {
            let selectedFile = e.target.files?.[0] ?? null
            setFile(
              selectedFile
            )

            if (selectedFile) {
              setPreviewUrl(
                URL.createObjectURL(selectedFile)
              )
            }
          }}
          className='border rounded px-4 py-2'
        />
        <button
          className=' px-4 py-2 bg-emerald-500 text-black disabled:bg-gray-500'
          onClick={analyseImage}
          disabled={!file}
        >
          Analyse
        </button>
      </div>
      {previewUrl && (
        <div className='flex flex-col gap-1'>
          <img
            src={previewUrl}
            alt="Preview"
            className="  mt-4  max-h-80  rounded  border  border-zinc-800"
          />
          <p>{prompt}</p>
        </div>
      )}
      <div className="flex flex-col overflow-auto border rounded">
        {loading
          ? "Analysing..."
          : (!file && !result) ? (
            <div className='flex flex-col rounded px-4 py-4  bg-white text-black'>
              Select image to analyse this
            </div>
          ) : (file && !result) ? (
            <div className='flex flex-col rounded px-4 py-4 bg-blue-500 text-white '>
              Click analyse button to start analyse it !
            </div>
          ) : (
            <pre className='flex flex-col px-4 py-4 rounded'>{result}</pre>
          )
        }
      </div>
    </div>
  )
}
