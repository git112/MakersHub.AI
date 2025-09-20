import { motion, Variants } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { 
  Camera, 
  Mic, 
  Sparkles, 
  Store, 
  TrendingUp, 
  Users,
  ArrowRight,
  Play
} from "lucide-react";

const features = [
  {
    icon: Camera,
    title: "AI Photo Enhancement",
    description: "Transform raw product photos into marketplace-ready images with AI-powered background removal and enhancement.",
    gradient: "from-craft-terracotta to-craft-clay"
  },
  {
    icon: Mic,
    title: "Voice-to-Story",
    description: "Record your craft story in your native language. Our AI creates compelling product descriptions and marketing content.",
    gradient: "from-craft-sage to-craft-terracotta"
  },
  {
    icon: Store,
    title: "Instant Shop Preview",
    description: "See how your products will look in a professional marketplace with auto-generated shop mockups.",
    gradient: "from-craft-brown to-craft-sage"
  }
];

const stats = [
  { number: "10K+", label: "Artisans Helped" },
  { number: "25+", label: "Languages Supported" },
  { number: "50K+", label: "Products Enhanced" },
  { number: "95%", label: "Success Rate" }
];

export default function Landing() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6
      }
    }
  };

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-background via-craft-cream/20 to-craft-sage/10 py-20 sm:py-32">
        <motion.div 
          className="container mx-auto px-4 text-center"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants}>
            <h1 className="text-4xl sm:text-6xl font-bold mb-6 bg-gradient-artisan bg-clip-text text-transparent leading-tight">
              Empowering Artisans
              <br />
              <span className="text-craft-terracotta">with AI</span>
            </h1>
          </motion.div>

          <motion.p 
            className="text-xl sm:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto"
            variants={itemVariants}
          >
            From a photo and a voice note → to a digital shop, instantly.
            <br />
            <span className="text-craft-brown font-medium">Professional marketplace presence in minutes.</span>
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16"
            variants={itemVariants}
          >
            <Link to="/upload">
              <Button variant="hero" size="lg" className="gap-2 group">
                Get Started
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Button variant="sage" size="lg" className="gap-2 group">
              <Play className="h-5 w-5 group-hover:scale-110 transition-transform" />
              See Demo
            </Button>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-4xl mx-auto"
            variants={itemVariants}
          >
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              >
                <div className="text-3xl sm:text-4xl font-bold text-craft-terracotta mb-2">
                  {stat.number}
                </div>
                <div className="text-sm text-muted-foreground">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-20 left-10 w-20 h-20 bg-craft-sage/20 rounded-full"
          animate={{ 
            y: [0, -20, 0],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-20 right-10 w-16 h-16 bg-craft-clay/20 rounded-2xl"
          animate={{ 
            y: [0, 20, 0],
            rotate: [0, -180, -360]
          }}
          transition={{ 
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-card/20">
        <div className="container mx-auto px-4">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-4 text-craft-brown">
              Three Steps to Success
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Our AI transforms your craft into a professional digital presence
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
              >
                <Card className="relative overflow-hidden border-0 shadow-craft h-full bg-card/50 backdrop-blur-sm">
                  <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-5`} />
                  <CardContent className="p-8 relative">
                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 shadow-warm`}>
                      <feature.icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold mb-4 text-craft-brown">
                      {feature.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-craft-sage/10 via-background to-craft-terracotta/10">
        <motion.div 
          className="container mx-auto px-4 text-center"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="max-w-4xl mx-auto">
            <motion.div
              className="w-20 h-20 bg-gradient-primary rounded-full flex items-center justify-center mx-auto mb-8 shadow-warm"
              whileHover={{ scale: 1.1, rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              <Sparkles className="h-10 w-10 text-white" />
            </motion.div>
            
            <h2 className="text-3xl sm:text-4xl font-bold mb-6 text-craft-brown">
              Ready to Transform Your Craft?
            </h2>
            <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
              Join thousands of artisans who've already digitized their craft with AI
            </p>
            
            <Link to="/upload">
              <Button variant="artisan" size="lg" className="gap-2 group">
                Start Your Journey
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}