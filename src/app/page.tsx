"use client"
import React, { useState, useRef, useCallback, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "sonner"
import {
   Rocket,
   Play,
   FileText,
   FileInput,
   Settings,
   Languages,
   FileOutput,
   X,
   AlertCircle,
   Download,
   RotateCw,
   Wand2,
   Calendar,
   Star,
   HelpCircle,
   Github,
   Twitter,
   Facebook,
   Linkedin,
   ChevronRight,
   CheckCircle2
} from "lucide-react";
import GsapPreloader from "@/components/tools/GsapPreloader";

const Page = () => {
   const [isDragging, setIsDragging] = useState(false);
   const [file, setFile] = useState<File | null>(null);
   const [isProcessing, setIsProcessing] = useState(false);
   const [progress, setProgress] = useState(0);
   const [extractedText, setExtractedText] = useState<string | null>(null);
   const [error, setError] = useState<string | null>(null);
   const fileInputRef = useRef<HTMLInputElement>(null);
   const [selectedTab, setSelectedTab] = useState<string>("upload")

   const handleDragEnter = useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(true);
   }, []);

   const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);
   }, []);

   const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
   }, []);

   const resetState = () => {
      setFile(null);
      setIsProcessing(false);
      setProgress(0);
      setExtractedText(null);
      setError(null);
   };

   const processFile = (file: File) => {
      // if (file.type !== 'application/pdf') {
      //    setError('Please upload a PDF file')
      //    return
      // }
      // if (file.size > 10 * 1024 * 1024) {
      //    setError('File size exceeds 10MB limit')
      //    return
      // }

      setFile(file)
      setError(null)

      // Upload to API
      uploadFileToApi(file)
   }

   const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragging(false);

      if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
         processFile(e.dataTransfer.files[0]);
      }
   }, []);

   const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files.length > 0) {
         processFile(e.target.files[0]);
      }
   };

   const handleBrowseClick = () => {
      if (fileInputRef.current) {
         fileInputRef.current.click();
      }
   };

   const features = [
      {
         icon: <FileText className="text-xl" />,
         title: "Advanced OCR",
         description:
            "Extract text from scanned PDFs with high accuracy using our state-of-the-art OCR technology.",
      },
      {
         icon: <Languages className="text-xl" />,
         title: "Multi-language Support",
         description:
            "Support for over 100 languages including English, Spanish, French, German, Chinese, and more.",
      },
      {
         icon: <FileOutput className="text-xl" />,
         title: "Easy Export",
         description:
            "Export extracted text in various formats including TXT, DOCX, and searchable PDF.",
      },
   ];

   const steps = [
      {
         icon: <FileInput className="text-2xl" />,
         title: "Upload PDF",
         description: "Drag & drop or select your PDF file",
      },
      {
         icon: <Settings className="text-2xl" />,
         title: "Processing",
         description: "Our AI analyzes and extracts text",
      },
      {
         icon: <FileText className="text-2xl" />,
         title: "Extract Text",
         description: "View and download the extracted content",
      },
   ];


   async function uploadFileToApi(file: File) {
      try {
         setIsProcessing(true)
         setProgress(0)
         setError(null)

         const formData = new FormData()
         formData.append('file', file)

         const response = await fetch('/api/documents', {
            method: 'POST',
            body: formData,
         })

         if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.error || `Upload failed with status ${response.status}`);
         }

         const data = await response.json()
         toast.success("Text extracted successfully 🎉")
         setSelectedTab("results")
         // Optionally update UI or show message
         setExtractedText(`Document uploaded with ID: ${data.content || 'N/A'}`)

      } catch (err: any) {
         setError(err.message)
         toast.error("Failed to extract text 😢")
      } finally {
         setIsProcessing(false)
         setProgress(100)
      }
   }
   return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
         {/* Header */}

         {/* Hero Section */}
         <section className="relative overflow-hidden hero">
            <div className="absolute inset-0 z-0">
               <img
                  src="https://public.readdy.ai/ai/img_res/56ee5857ad39813872ae71f15a812bc3.jpg"
                  alt="Background"
                  className="w-full h-full object-cover object-top"
               />
               <div className="absolute inset-0 bg-indigo-900/30 backdrop-blur-sm"></div>
            </div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
               <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                  <div>
                     <h1 className="text-4xl md:text-5xl font-bold text-white leading-tight">
                        Extract Text from PDFs{" "}
                        <span className="text-indigo-300">in Seconds</span>
                     </h1>
                     <p className="mt-6 text-xl text-gray-100">
                        Our powerful OCR technology makes it easy to extract text from
                        any PDF document. Simply drag and drop your file to get started.
                     </p>
                     <div className="mt-8 flex flex-col sm:flex-row gap-4">


                     </div>
                  </div>
                  <div>
                     <Card className="bg-white/95 backdrop-blur-sm shadow-xl p-6 md:p-8">
                        <Tabs className="w-full" value={selectedTab} onValueChange={setSelectedTab}>
                           <TabsList className="grid w-full grid-cols-2 mb-6">
                              <TabsTrigger
                                 value="upload"
                                 className="text-sm md:text-base !rounded-button whitespace-nowrap cursor-pointer"
                              >
                                 Upload PDF
                              </TabsTrigger>
                              <TabsTrigger
                                 value="results"
                                 className="text-sm md:text-base !rounded-button whitespace-nowrap cursor-pointer"
                              >
                                 View Results
                              </TabsTrigger>
                           </TabsList>
                           <TabsContent value="upload">
                              <div
                                 className={`border-2 ${isDragging ? "border-indigo-500 bg-indigo-50" : "border-dashed border-gray-300 hover:border-indigo-400 hover:bg-gray-50"} rounded-lg p-8 text-center transition-all duration-200 ease-in-out cursor-pointer`}
                                 onDragEnter={handleDragEnter}
                                 onDragOver={handleDragOver}
                                 onDragLeave={handleDragLeave}
                                 onDrop={handleDrop}
                                 onClick={handleBrowseClick}
                              >
                                 <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleFileSelect}
                                    accept=".pdf"
                                    className="hidden"
                                 />
                                 <div className="mx-auto flex justify-center">
                                    <FileText className="h-12 w-12 text-indigo-500 mb-4" />
                                 </div>
                                 <h3 className="text-lg font-medium text-gray-900">
                                    {isDragging
                                       ? "Drop your PDF here"
                                       : "Drag & drop your PDF here"}
                                 </h3>
                                 <p className="mt-1 text-sm text-gray-500">
                                    or{" "}
                                    <span className="text-indigo-600 font-medium">
                                       browse files
                                    </span>
                                 </p>
                                 <p className="mt-3 text-xs text-gray-400">
                                    Supports PDF files up to 10MB
                                 </p>
                              </div>

                              {file && !isProcessing && !extractedText && (
                                 <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center">
                                       <FileText className="text-indigo-500 mr-3 h-5 w-5" />
                                       <div className="flex-1 min-w-0">
                                          <p className="text-sm font-medium text-gray-900 truncate">
                                             {file.name}
                                          </p>
                                          <p className="text-xs text-gray-500">
                                             {(file.size / 1024).toFixed(2)} KB
                                          </p>
                                       </div>
                                       <Button
                                          variant="outline"
                                          size="sm"
                                          onClick={resetState}
                                          className="!rounded-button whitespace-nowrap cursor-pointer"
                                       >
                                          <X className="mr-1 h-4 w-4" />
                                          Remove
                                       </Button>
                                    </div>
                                 </div>
                              )}

                              {isProcessing && (
                                 <div className="mt-6">
                                    <div className="flex justify-between items-center mb-2">
                                       <span className="text-sm font-medium text-gray-700">
                                          Processing...
                                       </span>
                                       <span className="text-sm font-medium text-indigo-600">
                                          <GsapPreloader />
                                       </span>
                                    </div>
                                    <Progress value={progress} className="h-2" />
                                    <p className="mt-2 text-xs text-gray-500 text-center">
                                       Extracting text from your PDF. This may take a moment.
                                    </p>
                                 </div>
                              )}

                              {error && (
                                 <Alert variant="destructive" className="mt-4">
                                    <AlertCircle className="mr-2 h-4 w-4" />
                                    <AlertTitle>Error</AlertTitle>
                                    <AlertDescription>{error}</AlertDescription>
                                 </Alert>
                              )}
                           </TabsContent>
                           <TabsContent value="results">
                              {extractedText ? (
                                 <div className="space-y-4">
                                    <div className="p-4 bg-gray-50 rounded-lg max-h-80 overflow-y-auto">
                                       <pre className="text-sm text-gray-700 whitespace-pre-wrap">
                                          {extractedText}
                                       </pre>
                                    </div>
                                    <div className="flex flex-col sm:flex-row gap-3">
                                       <Button className="bg-indigo-600 hover:bg-indigo-700 !rounded-button whitespace-nowrap cursor-pointer">
                                          <Download className="mr-2 h-4 w-4" />
                                          Download Text
                                       </Button>
                                       <Button
                                          variant="outline"
                                          className="!rounded-button whitespace-nowrap cursor-pointer"
                                          onClick={resetState}
                                       >
                                          <RotateCw className="mr-2 h-4 w-4" />
                                          Process Another PDF
                                       </Button>
                                    </div>
                                 </div>
                              ) : (
                                 <div className="text-center py-12">
                                    <FileText className="mx-auto h-10 w-10 text-gray-300 mb-3" />
                                    <h3 className="text-lg font-medium text-gray-700">
                                       No Results Yet
                                    </h3>
                                    <p className="text-sm text-gray-500 mt-1">
                                       Upload a PDF first to see extracted text here
                                    </p>
                                    <Button
                                       variant="outline"
                                       className="mt-4 !rounded-button whitespace-nowrap cursor-pointer"
                                       onClick={() =>
                                          document
                                             .querySelector('[data-value="upload"]')
                                             ?.dispatchEvent(new Event("click"))
                                       }
                                    >
                                       Go to Upload
                                    </Button>
                                 </div>
                              )}
                           </TabsContent>
                        </Tabs>
                     </Card>
                  </div>
               </div>
            </div>
         </section>

         {/* Stats Section */}

         {/* Features Section */}
         <section id="features" className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                     Powerful Features
                  </h2>
                  <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
                     Our advanced OCR technology makes extracting text from PDFs
                     simple, accurate, and fast.
                  </p>
               </div>

               <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  {features.map((feature, index) => (
                     <Card
                        key={index}
                        className="p-6 hover:shadow-lg transition-shadow duration-300 bg-white"
                     >
                        <div className="h-12 w-12 rounded-lg bg-indigo-100 flex items-center justify-center text-indigo-600 mb-5">
                           {feature.icon}
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-3">
                           {feature.title}
                        </h3>
                        <p className="text-gray-600">{feature.description}</p>
                     </Card>
                  ))}
               </div>

            </div>
         </section>

         {/* How It Works Section */}
         <section id="how-it-works" className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="text-center mb-16">
                  <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                     How It Works
                  </h2>
                  <p className="mt-4 text-xl text-gray-600 max-w-3xl mx-auto">
                     Extract text from your PDFs in three simple steps
                  </p>
               </div>

               <div className="relative">
                  <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-indigo-100 -translate-y-1/2 hidden md:block"></div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                     {steps.map((step, index) => (
                        <div key={index} className="relative">
                           <div className="bg-white p-6 rounded-lg text-center relative z-10">
                              <div className="w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center mx-auto mb-6">
                                 {step.icon}
                              </div>
                              <div className="absolute top-16 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-bold">
                                 {index + 1}
                              </div>
                              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                                 {step.title}
                              </h3>
                              <p className="text-gray-600">{step.description}</p>
                           </div>
                        </div>
                     ))}
                  </div>
               </div>

               <div className="mt-16 text-center">
                  <Button className="bg-indigo-600 hover:bg-indigo-700 text-lg px-8 py-6 !rounded-button whitespace-nowrap cursor-pointer">
                     <Wand2 className="mr-2 h-5 w-5" />
                     Try It Now
                  </Button>
               </div>
            </div>
         </section>



         <section className="py-16 bg-indigo-600">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
               <h2 className="text-3xl font-bold text-white mb-6">
                  Start Extracting Text from Your PDFs Today
               </h2>
               <p className="text-xl text-indigo-100 mb-8 max-w-3xl mx-auto">
                  Join thousands of professionals who save time with our powerful OCR
                  technology.
               </p>
               <div className="flex flex-col sm:flex-row justify-center gap-4">
               </div>
            </div>
         </section>

         {/* Footer */}
         <footer className="bg-gray-900 text-white pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                  <div>
                     <h3 className="text-xl font-bold mb-4">
                        <FileText className="inline mr-2 h-5 w-5" />
                        PDFExtract
                     </h3>
                     <p className="text-gray-400 mb-4">
                        Advanced OCR technology for extracting text from any PDF
                        document.
                     </p>
                  </div>
               </div>
               <div className="border-t border-gray-800 pt-8">
                  <div className="flex flex-col md:flex-row justify-between items-center">
                     <p className="text-gray-400 text-sm">
                        © 2025 PDFExtract. All rights reserved - Yosa.
                     </p>

                  </div>
               </div>
            </div>
         </footer>
      </div>
   );
};

export default Page;
