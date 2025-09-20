import { useState } from "react";
import { motion } from "framer-motion";
import { 
  BarChart3, 
  TrendingUp, 
  Users, 
  Heart,
  MessageCircle,
  Send,
  Plus,
  Eye,
  Share2,
  Download
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell
} from "recharts";

const mockProducts = [
  {
    id: 1,
    name: "Handwoven Cotton Scarf",
    image: "/placeholder.svg",
    price: "$55",
    views: 1240,
    likes: 89,
    status: "Active"
  },
  {
    id: 2,
    name: "Traditional Ceramic Bowl",
    image: "/placeholder.svg", 
    price: "$35",
    views: 856,
    likes: 62,
    status: "Active"
  },
  {
    id: 3,
    name: "Embroidered Wall Hanging",
    image: "/placeholder.svg",
    price: "$125",
    views: 432,
    likes: 38,
    status: "Draft"
  }
];

const chartData = [
  { month: "Jan", views: 400, sales: 12 },
  { month: "Feb", views: 650, sales: 18 },
  { month: "Mar", views: 980, sales: 28 },
  { month: "Apr", views: 1240, sales: 35 },
  { month: "May", views: 1580, sales: 42 },
  { month: "Jun", views: 2100, sales: 55 }
];

const trafficSources = [
  { name: "Instagram", value: 40, color: "#E91E63" },
  { name: "Facebook", value: 30, color: "#3B82F6" },
  { name: "Direct", value: 20, color: "#10B981" },
  { name: "Search", value: 10, color: "#F59E0B" }
];

const chatMessages = [
  {
    id: 1,
    message: "What hashtags should I use for my pottery this week?",
    isUser: true,
    timestamp: "2 min ago"
  },
  {
    id: 2,
    message: "Based on current trends, I recommend: #HandmadePottery #CeramicArt #ArtisanMade #PotteryLove #LocalCrafts. These are trending 23% higher this week!",
    isUser: false,
    timestamp: "1 min ago"
  }
];

export default function Dashboard() {
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState(chatMessages);

  const sendMessage = () => {
    if (!chatInput.trim()) return;
    
    const newMessage = {
      id: messages.length + 1,
      message: chatInput,
      isUser: true,
      timestamp: "Just now"
    };
    
    setMessages([...messages, newMessage]);
    setChatInput("");
    
    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: messages.length + 2,
        message: "I'd be happy to help with that! Let me analyze the current market trends for your products.",
        isUser: false,
        timestamp: "Just now"
      };
      setMessages(prev => [...prev, aiResponse]);
    }, 1000);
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
          <h1 className="text-3xl sm:text-4xl font-bold mb-4 bg-gradient-artisan bg-clip-text text-transparent">
            Artisan Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Track your craft's digital journey
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Stats Cards */}
            <div className="grid md:grid-cols-4 gap-4">
              {[
                { title: "Total Views", value: "3.2K", icon: Eye, color: "from-craft-terracotta to-craft-clay" },
                { title: "Engagement", value: "89%", icon: Heart, color: "from-craft-sage to-craft-terracotta" },
                { title: "Products", value: "12", icon: Plus, color: "from-craft-brown to-craft-sage" },
                { title: "Revenue", value: "$1.2K", icon: TrendingUp, color: "from-craft-clay to-craft-terracotta" }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                >
                  <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-muted-foreground">{stat.title}</p>
                          <p className="text-2xl font-bold text-craft-brown">{stat.value}</p>
                        </div>
                        <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center shadow-warm`}>
                          <stat.icon className="h-6 w-6 text-white" />
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>

            {/* Charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Views & Sales Chart */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-craft-brown">Views & Sales Trend</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                        <XAxis dataKey="month" stroke="hsl(var(--muted-foreground))" />
                        <YAxis stroke="hsl(var(--muted-foreground))" />
                        <Tooltip 
                          contentStyle={{
                            backgroundColor: "hsl(var(--card))",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "12px"
                          }}
                        />
                        <Bar dataKey="views" fill="hsl(var(--craft-sage))" radius={[4, 4, 0, 0]} />
                        <Bar dataKey="sales" fill="hsl(var(--craft-terracotta))" radius={[4, 4, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </motion.div>

              {/* Traffic Sources */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.7 }}
              >
                <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
                  <CardHeader>
                    <CardTitle className="text-craft-brown">Traffic Sources</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <PieChart>
                        <Pie
                          data={trafficSources}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={100}
                          paddingAngle={5}
                          dataKey="value"
                        >
                          {trafficSources.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      {trafficSources.map((source, index) => (
                        <div key={index} className="flex items-center gap-2">
                          <div 
                            className="w-3 h-3 rounded-full" 
                            style={{ backgroundColor: source.color }}
                          />
                          <span className="text-sm">{source.name}: {source.value}%</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            </div>

            {/* Products Grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
            >
              <Card className="shadow-craft border-0 bg-card/50 backdrop-blur-sm">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-craft-brown">Your Products</CardTitle>
                    <Button variant="craft" size="sm" className="gap-2">
                      <Plus className="h-4 w-4" />
                      Add Product
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid md:grid-cols-3 gap-4">
                    {mockProducts.map((product, index) => (
                      <motion.div
                        key={product.id}
                        whileHover={{ y: -4 }}
                        transition={{ duration: 0.2 }}
                        className="border border-border/50 rounded-2xl p-4 bg-gradient-secondary"
                      >
                        <img 
                          src={product.image} 
                          alt={product.name}
                          className="w-full h-32 object-cover rounded-xl mb-3"
                        />
                        <h4 className="font-medium text-craft-brown mb-2">{product.name}</h4>
                        <div className="flex items-center justify-between mb-3">
                          <span className="font-bold text-craft-terracotta">{product.price}</span>
                          <Badge variant={product.status === "Active" ? "default" : "secondary"}>
                            {product.status}
                          </Badge>
                        </div>
                        <div className="flex items-center gap-4 text-sm text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Eye className="h-4 w-4" />
                            {product.views}
                          </div>
                          <div className="flex items-center gap-1">
                            <Heart className="h-4 w-4" />
                            {product.likes}
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>

          {/* AI Assistant Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-1"
          >
            <Card className="shadow-warm border-0 bg-card/50 backdrop-blur-sm h-fit sticky top-8">
              <CardHeader>
                <CardTitle className="text-craft-brown flex items-center gap-2">
                  <MessageCircle className="h-5 w-5" />
                  AI Assistant
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Chat Messages */}
                <ScrollArea className="h-64">
                  <div className="space-y-4">
                    {messages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex ${msg.isUser ? "justify-end" : "justify-start"}`}
                      >
                        <div
                          className={`max-w-[80%] p-3 rounded-2xl ${
                            msg.isUser
                              ? "bg-craft-terracotta text-white"
                              : "bg-accent/20 text-foreground"
                          }`}
                        >
                          <p className="text-sm">{msg.message}</p>
                          <p className="text-xs opacity-70 mt-1">{msg.timestamp}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <Separator />

                {/* Chat Input */}
                <div className="flex gap-2">
                  <Input
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask for marketing advice..."
                    onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                    className="flex-1"
                  />
                  <Button 
                    onClick={sendMessage} 
                    size="icon" 
                    variant="craft"
                    disabled={!chatInput.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>

                {/* Quick Actions */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Quick Actions</p>
                  <div className="space-y-2">
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <Share2 className="h-4 w-4" />
                      Export to WhatsApp
                    </Button>
                    <Button variant="outline" size="sm" className="w-full justify-start gap-2">
                      <Download className="h-4 w-4" />
                      Download PDF Report
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
}