import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { useDropzone } from "react-dropzone";
import { AudioRecorder } from "react-audio-voice-recorder";
import { 
  Upload as UploadIcon, 
  Camera, 
  Mic, 
  FileImage, 
  Sparkles,
  Loader2,
  Check
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const aiOptions = [
  { id: "description", label: "Generate Product Description", icon: Sparkles },
  { id: "pricing", label: "Suggest Pricing", icon: Sparkles },
  { id: "social", label: "Create Social Media Captions", icon: Sparkles },
  { id: "enhance", label: "Enhance Photo Background", icon: Camera },
  { id: "mockup", label: "Generate Marketplace Mockup", icon: UploadIcon },
];

export default function Upload() {
  const [uploadedImage, setUploadedImage] = useState<File | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [additionalNotes, setAdditionalNotes] = useState("");
  const [selectedOptions, setSelectedOptions] = useState<string[]>(["description", "enhance", "mockup"]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const { toast } = useToast();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    if (acceptedFiles[0]) {
      setUploadedImage(acceptedFiles[0]);
      toast({
        title: "Image uploaded successfully",
        description: "Your product photo is ready for processing",
      });
    }
  }, [toast]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp']
    },
    multiple: false
  });

  const addAudioElement = (blob: Blob) => {
    setAudioBlob(blob);
    toast({
      title: "Voice note recorded",
      description: "Your audio description has been captured",
    });
  };

  const handleOptionToggle = (optionId: string) => {
    setSelectedOptions(prev => 
      prev.includes(optionId) 
        ? prev.filter(id => id !== optionId)
        : [...prev, optionId]
    );
  };

  const handleGenerate = async () => {
    if (!uploadedImage) {
      toast({
        title: "Please upload an image",
        description: "A product photo is required to generate content",
        variant: "destructive"
      });
      return;
    }

    setIsProcessing(true);
    setProgress(0);

    // Simulate processing with progress
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 95) {
          clearInterval(interval);
          return 95;
        }
        return prev + Math.random() * 15;
      });
    }, 300);

    // Simulate 3 second processing time
    setTimeout(() => {
      setProgress(100);
      setTimeout(() => {
        setIsProcessing(false);
        window.location.href = "/results";
      }, 500);
    }, 3000);
  };

  return (
    <div className="min-h-screen py-8 bg-gradient-to-br from-background via-craft-cream/10 to-craft-sage/5">
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-artisan bg-clip-text text-transparent">
            Upload Your Craft
          </h1>
          <p className="text-xl text-muted-foreground">
            Share your product photo and story - let AI do the rest
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Image Upload */}
            <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-craft-brown">
                  <Camera className="h-5 w-5" />
                  Product Photo
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div
                  {...getRootProps()}
                  className={`border-2 border-dashed rounded-2xl p-8 text-center cursor-pointer transition-all duration-300 ${
                    isDragActive 
                      ? "border-primary bg-primary/5" 
                      : "border-border hover:border-primary/50 hover:bg-accent/20"
                  }`}
                >
                  <input {...getInputProps()} />
                  {uploadedImage ? (
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ duration: 0.3 }}
                      className="space-y-4"
                    >
                      <div className="relative mx-auto w-32 h-32 rounded-2xl overflow-hidden shadow-warm">
                        <img 
                          src={URL.createObjectURL(uploadedImage)} 
                          alt="Uploaded product"
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex items-center justify-center gap-2 text-craft-terracotta">
                        <Check className="h-5 w-5" />
                        <span className="font-medium">{uploadedImage.name}</span>
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Click or drag to replace
                      </p>
                    </motion.div>
                  ) : (
                    <div className="space-y-4">
                      <motion.div
                        whileHover={{ scale: 1.05 }}
                        className="mx-auto w-16 h-16 bg-gradient-primary rounded-2xl flex items-center justify-center shadow-warm"
                      >
                        <FileImage className="h-8 w-8 text-white" />
                      </motion.div>
                      <div>
                        <p className="text-lg font-medium text-craft-brown mb-2">
                          {isDragActive ? "Drop your image here" : "Upload Product Photo"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          Drag & drop or click to browse
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Voice Recording */}
            <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-craft-brown">
                  <Mic className="h-5 w-5" />
                  Voice Note
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-center p-6 bg-gradient-secondary rounded-2xl">
                    <AudioRecorder
                      onRecordingComplete={addAudioElement}
                      audioTrackConstraints={{
                        noiseSuppression: true,
                        echoCancellation: true,
                      }}
                      downloadOnSavePress={false}
                      downloadFileExtension="webm"
                    />
                  </div>
                  {audioBlob && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex items-center justify-center gap-2 text-craft-terracotta"
                    >
                      <Check className="h-4 w-4" />
                      <span className="text-sm font-medium">Voice note recorded</span>
                    </motion.div>
                  )}
                  <p className="text-sm text-muted-foreground text-center">
                    Tell us about your craft, materials, and story
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Additional Notes */}
            <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6">
                <Label htmlFor="notes" className="text-craft-brown font-medium">
                  Additional Notes (Optional)
                </Label>
                <Textarea
                  id="notes"
                  placeholder="Any additional details about your product, pricing, or target market..."
                  value={additionalNotes}
                  onChange={(e) => setAdditionalNotes(e.target.value)}
                  className="mt-2 min-h-[100px] resize-none"
                />
              </CardContent>
            </Card>
          </motion.div>

          {/* AI Options & Generate */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="space-y-6"
          >
            <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-craft-brown">
                  <Sparkles className="h-5 w-5" />
                  AI Features
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {aiOptions.map((option) => (
                  <motion.div
                    key={option.id}
                    whileHover={{ x: 4 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center space-x-3 p-3 rounded-xl hover:bg-accent/20 transition-colors"
                  >
                    <Checkbox
                      id={option.id}
                      checked={selectedOptions.includes(option.id)}
                      onCheckedChange={() => handleOptionToggle(option.id)}
                    />
                    <option.icon className="h-5 w-5 text-craft-terracotta" />
                    <Label 
                      htmlFor={option.id} 
                      className="flex-1 cursor-pointer font-medium"
                    >
                      {option.label}
                    </Label>
                  </motion.div>
                ))}
              </CardContent>
            </Card>

            {/* Generate Button */}
            <Card className="shadow-warm border-0 bg-gradient-to-br from-craft-terracotta/5 to-craft-clay/5 backdrop-blur-sm">
              <CardContent className="pt-6">
                {!isProcessing ? (
                  <Button
                    onClick={handleGenerate}
                    variant="artisan"
                    size="lg"
                    className="w-full gap-2"
                    disabled={!uploadedImage}
                  >
                    <Sparkles className="h-5 w-5" />
                    Generate My Shop Content
                  </Button>
                ) : (
                  <div className="space-y-4">
                    <div className="flex items-center justify-center gap-3 mb-4">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                        className="w-8 h-8 bg-craft-terracotta rounded-full"
                      />
                      <span className="font-medium text-craft-brown">
                        Creating your shop content...
                      </span>
                    </div>
                    <Progress value={progress} className="h-3" />
                    <p className="text-sm text-muted-foreground text-center">
                      {progress < 30 && "Analyzing your product photo..."}
                      {progress >= 30 && progress < 60 && "Processing voice description..."}
                      {progress >= 60 && progress < 90 && "Generating marketing content..."}
                      {progress >= 90 && "Finalizing your shop preview..."}
                    </p>
                  </div>
                )}
                
                <div className="mt-4 text-center">
                  <p className="text-xs text-muted-foreground">
                    Selected {selectedOptions.length} AI features
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Quick Demo Link */}
            <Card className="shadow-craft border-0 bg-card/30 backdrop-blur-sm">
              <CardContent className="pt-6 text-center">
                <p className="text-sm text-muted-foreground mb-3">
                  Want to see it in action first?
                </p>
                <Link to="/results">
                  <Button variant="sage" size="sm">
                    View Sample Results
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}