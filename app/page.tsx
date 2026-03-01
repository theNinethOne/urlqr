"use client"

import { useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import { Typewriter } from "react-simple-typewriter";
import z from "zod";

  const urlSchema = z.url("Invalid URL. Insert a valid URL.");


export default function Home() {
  const [url, setUrl] = useState("");
  const [ genUrl, setGenUrl] = useState("");
  const [ isDownloaded, setIsDownloaded] = useState(false);




  const downloadQR = () => {
  const canvas = document.querySelector("canvas");
  const url = canvas!.toDataURL("image/png")
  const link = document.createElement("a");
  link.href = url;
  link.download = "qr-code.png";
  link.click();
  setIsDownloaded(true);
  setTimeout(() => {
    setIsDownloaded(false);
  }, 3000);
};


  return (
    <div className="flex items-center justify-center flex-col h-screen">
      <h1 className="text-6xl font-bold text-amber-400 m-2 p-1">CONVERT TO QR</h1>
      <h4 className="text-4xl font-light text-amber-400 m-2 p-1">
        <Typewriter
          words={["Get FREE QR Codes", "No expiery QR", "No watermark", "No sign Up Required"]}
          loop={true}
          cursor
          cursorStyle="|"
          typeSpeed={70}
          deleteSpeed={50}
          delaySpeed={1000}
        />
        </h4>

      <div>
        <input type="text" value={url} name="urlInput" id="urlInputId" placeholder="paste your url here..."
        className="border border-amber-400 m-2 p-1 h-15 w-200 rounded-md"
          onChange={(e) => setUrl(e.target.value)} />
      </div>

      <button className="h-10 w-50 border border-amber-400 m-2 p-2 rounded-md hover:bg-amber-400 hover:text-black" 
      onClick={ () => {
        const result = urlSchema.safeParse(url);
        if (result.success) {
          setGenUrl(result.data);
        } else {
          alert(result.error.issues[0].message);
        }
      }}  >Genrate QR</button>

      { genUrl && (
        <>
          <QRCodeCanvas value={genUrl} size={200} className="bg-yellow-800"/>
        <button 
        className="h-10 w-50 border border-amber-400 m-2 p-2 rounded-md hover:bg-amber-400 hover:text-black" 
        onClick={downloadQR} >
          {isDownloaded ? "Downloaded!" : "Download QR"}
        </button>
        </>
      )}   
    </div>
  );
}