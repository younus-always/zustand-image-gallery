import { Download, Trash2, Upload } from "lucide-react";
import { toast } from "react-toastify";
import { useImageStore, type Image } from "./store/userImageStore";
import type React from "react";

const FIVE_MB = (5 * 1024 * 1024)

function App() {
  const { images, addImage, deleteImage } = useImageStore();

  const handleUploadImage = (e: React.ChangeEvent<HTMLInputElement>) => {
    const input = e.target
    const file = input.files?.[0]

    // Check if a file was selected
    if (!file) {
      return;
    }
    // Input validation
    if (!file.type.startsWith("image/")) {
      return toast.error("Please select an image file.")
    }
    if (file.size > FIVE_MB) {
      return toast.warn("File size too large. Upload less than 5 MB.")
    }

    // FileReader is an asynchronous operation.
    // The result is only available AFTER the 'onload' event fires.
    const reader = new FileReader()

    reader.onload = () => {
      // Access the result inside the callback, where it's ready.
      const result = reader.result;
      // Type-guard to ensure the result is a string before adding to the store.
      if (typeof result === "string") {
        addImage({
          id: Date.now(),
          name: file.name,
          size: file.size,
          src: result,
          createdAt: new Date()
        })
        toast.success("New image added.")
      } else {
        toast.error("Failed to read image file.")
      }
    }
    // Start reading the file as a Data URL, which produces a string.
    reader.readAsDataURL(file);
  };

  const downloadImage = (item: Image) => {
    if (!item.src) {
      toast.error("Image data is not available for download.");
      return
    }
    const a = document.createElement("a")
    a.href = item.src
    a.download = item.name
    document.body.appendChild(a)  // Append to body to make it clickable in all browsers
    a.click()
    document.body.removeChild(a)  // Clean up the element
    toast.success("Image download started!")
  }

  return (
    <div className="bg-gray-100 min-h-screen">
      <div className="w-10/12 mx-auto py-10 space-y-8">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center">Image Storage</h1>
        <button type="button" className="w-8/12 mx-auto flex flex-col items-center gap-2 py-12 text-white rounded-xl border-2 border-dashed border-white bg-gradient-to-bl from-blue-600 via-blue-500 to-blue-600 hover:scale-105 hover:border-dotted transition duration-300 cursor-pointer relative">
          <Upload className="w-12 h-12" />
          <p className="font-medium">Click me to add an image</p>
          <input type="file" onChange={handleUploadImage} className="absolute top-0 left-0 w-full h-full opacity-0 bg-transparent cursor-pointer" />
        </button>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-6 py-6">
          {
            images.length > 0 ? (
              images.map((item) =>
                <div key={item.id} className="shadow-lg hover:shadow-xl transition duration-200 rounded-lg overflow-hidden">
                  <img src={item.src || ''} alt={item.name}
                    className="w-full h-48 object-cover rounded-t-lg hover:scale-105 transition duration-200" />
                  <div className="rounded-b-lg bg-white px-2 py-3">
                    <h4 className="text-sm font-medium">{item.name.length > 15 ? `${item.name.slice(0, 15)}...` : item.name}</h4>
                    <p className="text-sm text-gray-500 font-medium">{((Number(item.size) / 1024) / 1024).toFixed(1)} MB</p>
                    <div className="text-white flex items-center gap-2 mt-3">
                      <button type="button"
                        onClick={() => downloadImage(item)}
                        className="w-8 h-8 flex items-center justify-center transition rounded bg-green-500 hover:bg-cyan-500 cursor-pointer">
                        <Download className="w-4 h-4" />
                      </button>
                      <button type="button"
                        onClick={()=>deleteImage(item.id)}
                        className="w-8 h-8 flex items-center justify-center transition rounded bg-red-500 hover:bg-pink-600 cursor-pointer">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))
              : (
                <p className="text-center text-gray-500 col-span-full py-10">No images stored yet. Upload one to get started!</p>
              )
          }
        </div>
      </div>
    </div>
  )
}

export default App
