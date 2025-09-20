import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Download, 
  Copy, 
  Share2, 
  Play, 
  Volume2,
  ArrowLeft,
  Sparkles,
  TrendingUp,
  DollarSign,
  Hash,
  Image as ImageIcon,
  Store
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Link } from "react-router-dom";

const sampleResults = {
  image: "/placeholder.svg",
  transcript: "This is a beautiful handwoven cotton scarf made using traditional techniques passed down through generations in my village. The intricate patterns represent local flowers and geometric designs that have cultural significance.",
  description: {
    en: "Exquisite Handwoven Cotton Scarf - Traditional Village Artistry\n\nDiscover the beauty of authentic craftsmanship with this stunning handwoven cotton scarf. Each piece is meticulously created using time-honored techniques passed down through generations, featuring intricate patterns inspired by local flora and meaningful geometric designs.\n\nKey Features:\n• 100% pure cotton, naturally soft and breathable\n• Traditional hand-weaving techniques\n• Unique cultural patterns with symbolic meaning\n• Versatile styling for any occasion\n• Supporting local artisan communities\n\nPerfect for adding a touch of authentic elegance to your wardrobe while supporting traditional craftsmanship.",
    hi: "प्रामाणिक हस्तशिल्प की सुंदरता के साथ इस शानदार हाथ से बुने कपास के स्कार्फ की खोज करें।"
  },
  pricing: {
    suggested: "$45-65",
    reasoning: "Based on handcraft time (8-12 hours), premium cotton materials, cultural significance, and similar artisan products in the international market."
  },
  social: {
    instagram: "✨ Handwoven heritage meets modern style ✨\n\n🧵 Traditional cotton scarf with cultural patterns\n🌸 Each thread tells a story of generations\n🎨 Authentic village artistry\n\n#HandwovenFashion #ArtisanMade #CulturalHeritage #SustainableFashion #TraditionalCraft #HandmadeWithLove",
    facebook: "Discover the story behind every thread! This beautiful handwoven cotton scarf represents generations of traditional craftsmanship from our village. Each intricate pattern has cultural significance and is created with love and dedication. Support artisan communities while adding authentic elegance to your style. 🧵✨",
    hashtags: "#HandwovenFashion #ArtisanMade #CulturalHeritage #SustainableFashion #TraditionalCraft #HandmadeWithLove #EthicalFashion #VillageArtist"
  }
};

export default function Results() {
  const [activeTab, setActiveTab] = useState("description");
  const [isPlaying, setIsPlaying] = useState(false);
  const { toast } = useToast();

  const copyToClipboard = (text: string, type: string) => {
    navigator.clipboard.writeText(text);
    toast({
      title: "Copied to clipboard",
      description: `${type} has been copied successfully`,
    });
  };

  const downloadContentPack = () => {
    toast({
      title: "Download started",
      description: "Your complete content pack is being prepared",
    });
  };

  const sharePreview = () => {
    toast({
      title: "Share link generated",
      description: "Your marketplace preview is ready to share",
    });
  };

  return (
    <div className="min-h-screen py-8 bg-gradient-to-br from-background via-craft-cream/10 to-craft-sage/5">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <Link to="/upload">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Upload
              </Button>
            </Link>
            <div className="flex items-center gap-2">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center"
              >
                <Sparkles className="h-4 w-4 text-white" />
              </motion.div>
              <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-artisan bg-clip-text text-transparent">
                Your AI Shop Content
              </h1>
            </div>
          </div>
          <p className="text-xl text-muted-foreground">
            Professional marketplace content generated in seconds
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Input Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-1 space-y-6"
          >
            <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-craft-brown">Input</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Uploaded Image */}
                <div className="relative rounded-2xl overflow-hidden shadow-warm">
                  <img 
                    src={sampleResults.image} 
                    alt="Uploaded product"
                    className="w-full h-48 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Voice Transcript */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h4 className="font-medium text-craft-brown">Voice Transcript</h4>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="gap-2"
                    >
                      {isPlaying ? <Volume2 className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      {isPlaying ? "Playing" : "Play"}
                    </Button>
                  </div>
                  <div className="p-4 bg-accent/20 rounded-xl border border-border/50">
                    <p className="text-sm text-muted-foreground italic">
                      "{sampleResults.transcript}"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
              <CardContent className="pt-6 space-y-3">
                <Button 
                  onClick={() => copyToClipboard(JSON.stringify(sampleResults), "All content")}
                  variant="craft" 
                  className="w-full gap-2"
                >
                  <Copy className="h-4 w-4" />
                  Copy All Content
                </Button>
                <Button 
                  onClick={downloadContentPack}
                  variant="sage" 
                  className="w-full gap-2"
                >
                  <Download className="h-4 w-4" />
                  Download Pack (ZIP)
                </Button>
                <Button 
                  onClick={sharePreview}
                  variant="outline" 
                  className="w-full gap-2"
                >
                  <Share2 className="h-4 w-4" />
                  Share Preview
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          {/* Output Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="lg:col-span-2"
          >
            <Card className="shadow-warm border-0 bg-card/50 backdrop-blur-sm">
              <CardHeader>
                <CardTitle className="text-craft-brown">AI Generated Content</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
                  <TabsList className="grid w-full grid-cols-5 bg-accent/20">
                    <TabsTrigger value="description" className="gap-2">
                      <Sparkles className="h-4 w-4" />
                      <span className="hidden sm:inline">Description</span>
                    </TabsTrigger>
                    <TabsTrigger value="pricing" className="gap-2">
                      <DollarSign className="h-4 w-4" />
                      <span className="hidden sm:inline">Pricing</span>
                    </TabsTrigger>
                    <TabsTrigger value="social" className="gap-2">
                      <Hash className="h-4 w-4" />
                      <span className="hidden sm:inline">Social</span>
                    </TabsTrigger>
                    <TabsTrigger value="enhanced" className="gap-2">
                      <ImageIcon className="h-4 w-4" />
                      <span className="hidden sm:inline">Enhanced</span>
                    </TabsTrigger>
                    <TabsTrigger value="mockup" className="gap-2">
                      <Store className="h-4 w-4" />
                      <span className="hidden sm:inline">Mockup</span>
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="description" className="mt-6 space-y-4">
                    <div className="flex items-center gap-2 mb-4">
                      <Badge variant="secondary">English</Badge>
                      <Badge variant="outline">Hindi Available</Badge>
                    </div>
                    <div className="p-6 bg-gradient-secondary rounded-2xl border border-border/50">
                      <h3 className="font-semibold text-lg mb-4 text-craft-brown">
                        Product Description
                      </h3>
                      <div className="prose prose-sm max-w-none">
                        <p className="whitespace-pre-line text-foreground">
                          {sampleResults.description.en}
                        </p>
                      </div>
                    </div>
                    <Button 
                      onClick={() => copyToClipboard(sampleResults.description.en, "Product description")}
                      variant="outline" 
                      size="sm" 
                      className="gap-2"
                    >
                      <Copy className="h-4 w-4" />
                      Copy Description
                    </Button>
                  </TabsContent>

                  <TabsContent value="pricing" className="mt-6 space-y-4">
                    <div className="grid gap-6">
                      <Card className="p-6 bg-gradient-to-br from-craft-terracotta/5 to-craft-clay/5">
                        <div className="flex items-center gap-3 mb-4">
                          <div className="w-12 h-12 bg-gradient-primary rounded-xl flex items-center justify-center">
                            <TrendingUp className="h-6 w-6 text-white" />
                          </div>
                          <div>
                            <h3 className="font-semibold text-craft-brown">Suggested Price Range</h3>
                            <p className="text-3xl font-bold text-craft-terracotta">{sampleResults.pricing.suggested}</p>
                          </div>
                        </div>
                        <Separator className="my-4" />
                        <div>
                          <h4 className="font-medium mb-2">Pricing Rationale</h4>
                          <p className="text-sm text-muted-foreground">
                            {sampleResults.pricing.reasoning}
                          </p>
                        </div>
                      </Card>
                    </div>
                  </TabsContent>

                  <TabsContent value="social" className="mt-6 space-y-6">
                    <div className="space-y-4">
                      <div className="p-4 bg-gradient-to-br from-pink-50 to-purple-50 dark:from-pink-950/20 dark:to-purple-950/20 rounded-2xl border">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-gradient-to-r from-pink-500 to-purple-500 rounded-lg" />
                          <h4 className="font-semibold">Instagram Caption</h4>
                        </div>
                        <p className="text-sm whitespace-pre-line mb-3">{sampleResults.social.instagram}</p>
                        <Button 
                          onClick={() => copyToClipboard(sampleResults.social.instagram, "Instagram caption")}
                          variant="outline" 
                          size="sm"
                          className="gap-2"
                        >
                          <Copy className="h-4 w-4" />
                          Copy
                        </Button>
                      </div>

                      <div className="p-4 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950/20 dark:to-indigo-950/20 rounded-2xl border">
                        <div className="flex items-center gap-2 mb-3">
                          <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg" />
                          <h4 className="font-semibold">Facebook Post</h4>
                        </div>
                        <p className="text-sm mb-3">{sampleResults.social.facebook}</p>
                        <Button 
                          onClick={() => copyToClipboard(sampleResults.social.facebook, "Facebook post")}
                          variant="outline" 
                          size="sm"
                          className="gap-2"
                        >
                          <Copy className="h-4 w-4" />
                          Copy
                        </Button>
                      </div>

                      <div className="p-4 bg-accent/20 rounded-2xl border">
                        <h4 className="font-semibold mb-3">Trending Hashtags</h4>
                        <p className="text-sm text-craft-terracotta font-mono">{sampleResults.social.hashtags}</p>
                        <Button 
                          onClick={() => copyToClipboard(sampleResults.social.hashtags, "Hashtags")}
                          variant="outline" 
                          size="sm"
                          className="gap-2 mt-3"
                        >
                          <Copy className="h-4 w-4" />
                          Copy Hashtags
                        </Button>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="enhanced" className="mt-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-craft-brown">Before/After Comparison</h3>
                      <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <h4 className="font-medium text-sm text-muted-foreground">Original</h4>
                          <div className="relative rounded-2xl overflow-hidden shadow-craft">
                            <img 
                              src={sampleResults.image} 
                              alt="Original product"
                              className="w-full h-64 object-cover"
                            />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <h4 className="font-medium text-sm text-craft-terracotta">AI Enhanced</h4>
                          <div className="relative rounded-2xl overflow-hidden shadow-warm">
                            <img 
                              src={sampleResults.image} 
                              alt="Enhanced product"
                              className="w-full h-64 object-cover filter brightness-110 saturate-110"
                            />
                            <div className="absolute top-2 right-2">
                              <Badge className="bg-craft-terracotta text-white">Enhanced</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="mockup" className="mt-6">
                    <div className="space-y-4">
                      <h3 className="text-lg font-semibold text-craft-brown">Marketplace Preview</h3>
                      <div className="p-6 bg-gradient-secondary rounded-2xl border border-border/50">
                        <div className="bg-white dark:bg-gray-900 rounded-xl p-6 shadow-lg">
                          <div className="flex gap-4">
                            <img 
                              src={sampleResults.image} 
                              alt="Product in marketplace"
                              className="w-24 h-24 object-cover rounded-lg"
                            />
                            <div className="flex-1">
                              <h4 className="font-semibold text-lg mb-2">Handwoven Cotton Scarf</h4>
                              <p className="text-craft-terracotta font-bold text-xl mb-2">$45-65</p>
                              <div className="flex items-center gap-2 mb-2">
                                <div className="flex text-yellow-400">
                                  {"★".repeat(5)}
                                </div>
                                <span className="text-sm text-gray-600">(127 reviews)</span>
                              </div>
                              <Badge variant="secondary">Handmade</Badge>
                              <Badge variant="outline" className="ml-2">Cultural Heritage</Badge>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Next Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Card className="max-w-2xl mx-auto shadow-warm border-0 bg-gradient-to-br from-craft-terracotta/5 to-craft-clay/5 backdrop-blur-sm">
            <CardContent className="pt-6">
              <h3 className="text-xl font-semibold mb-4 text-craft-brown">Ready for Next Steps?</h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/dashboard">
                  <Button variant="artisan" className="gap-2">
                    <Store className="h-4 w-4" />
                    View Dashboard
                  </Button>
                </Link>
                <Link to="/upload">
                  <Button variant="sage" className="gap-2">
                    <Sparkles className="h-4 w-4" />
                    Create Another
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}