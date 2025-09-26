import { Upload } from "lucide-react";
import { toast } from "react-toastify";

const FIVE_MB = (5 * 1024 * 1024)

function App() {
  const handleUploadImage = (e) => {
    const input = e.target
    const file = input.files[0]
    console.log(input, file)
    if (!file.type.startsWith("image/")) {
      return toast.error("Please select an image file.")
    }
    if (file.size > FIVE_MB) {
      return toast.warn("File size too large upload less than 5 mb.")
    }
    const fileReader = new FileReader()
    fileReader.readAsDataURL(file)
    fileReader.onload = () => {
      console.log(fileReader.result)
    }
  };

  return (
    <div className="bg-gray-200 min-h-screen">
      <div className="w-9/12 mx-auto py-10 space-y-8">
        <h1 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-center">Image Storage</h1>
        <button type="button" className="w-8/12 mx-auto flex flex-col items-center gap-2 py-12 text-white rounded-xl border-2 border-dashed border-white bg-gradient-to-bl from-blue-600 via-blue-500 to-blue-600 hover:scale-110 transition duration-300 cursor-pointer relative">
          <Upload className="w-12 h-12" />
          <p className="font-medium">Click me to add an image</p>
          <input type="file" onChange={handleUploadImage} className="absolute top-0 left-0 w-full h-full opacity-0 bg-transparent" />
        </button>
      </div>
    </div>
  )
}

export default App
