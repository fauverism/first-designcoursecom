import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

export default function Home() {
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Unicorn Studio Project */}
      <div 
        data-us-project="6THHizvAuWRL6i6BKcl7" 
        style={{width: '100%', height: '100vh'}}
      />
      
      <script 
        type="text/javascript"
        dangerouslySetInnerHTML={{
          __html: `
            !function(){if(!window.UnicornStudio){window.UnicornStudio={isInitialized:!1};var i=document.createElement("script");i.src="https://cdn.jsdelivr.net/gh/hiunicornstudio/unicornstudio.js@v1.4.29/dist/unicornStudio.umd.js",i.onload=function(){window.UnicornStudio.isInitialized||(UnicornStudio.init(),window.UnicornStudio.isInitialized=!0)},(document.head || document.body).appendChild(i)}}();
          `
        }}
      />

      {/* Unicorn.studio Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-indigo-900/20 dark:from-purple-900/40 dark:via-blue-900/40 dark:to-indigo-900/40"></div>
      
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-tr from-blue-500/20 to-cyan-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 flex items-center justify-between p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-sm">🦄</span>
          </div>
          <span className="text-white/90 font-semibold text-lg">unicorn.studio</span>
        </div>
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-white/90 hover:text-white">About</Button>
          <Button variant="ghost" className="text-white/90 hover:text-white">Services</Button>
          <Button variant="ghost" className="text-white/90 hover:text-white">Contact</Button>
          <Button variant="outline" className="text-white border-white/20 hover:bg-white/10">Get Started</Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative z-10 flex flex-col items-center justify-center min-h-[80vh] text-center px-6">
        <Badge variant="secondary" className="mb-4 bg-white/10 text-white border-white/20">
          ✨ Welcome to the future of design
        </Badge>
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
          Create Magic with
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Unicorn Studio</span>
        </h1>
        <p className="text-xl text-white/80 max-w-2xl mb-8">
          Transform your ideas into stunning digital experiences. We craft beautiful, 
          functional, and innovative solutions that make your brand stand out.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
            Start Your Project
          </Button>
          <Button variant="outline" size="lg" className="text-white border-white/20 hover:bg-white/10">
            View Our Work
          </Button>
        </div>
      </section>

      <Separator className="my-16 bg-white/10" />

      {/* Features Section */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Why Choose Unicorn Studio?</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              We combine creativity with cutting-edge technology to deliver exceptional results
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-xl">🎨</span>
                </div>
                <CardTitle className="text-white">Creative Design</CardTitle>
                <CardDescription className="text-white/70">
                  Stunning visuals that capture attention and tell your story
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-xl">⚡</span>
                </div>
                <CardTitle className="text-white">Lightning Fast</CardTitle>
                <CardDescription className="text-white/70">
                  Optimized performance that keeps your users engaged
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardHeader>
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-lg flex items-center justify-center mb-4">
                  <span className="text-white text-xl">🛡️</span>
                </div>
                <CardTitle className="text-white">Secure & Reliable</CardTitle>
                <CardDescription className="text-white/70">
                  Enterprise-grade security and 99.9% uptime guarantee
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-16 bg-white/10" />

      {/* Services Section */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Our Services</h2>
            <p className="text-xl text-white/80 max-w-2xl mx-auto">
              From concept to launch, we handle every aspect of your digital presence
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-2xl">💻</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Web Development</h3>
                    <p className="text-white/70 mb-4">
                      Custom websites and web applications built with modern technologies
                    </p>
                    <ul className="text-white/60 space-y-2">
                      <li>• React & Next.js Development</li>
                      <li>• Responsive Design</li>
                      <li>• Performance Optimization</li>
                      <li>• SEO Integration</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-2xl">📱</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Mobile Apps</h3>
                    <p className="text-white/70 mb-4">
                      Native and cross-platform mobile applications
                    </p>
                    <ul className="text-white/60 space-y-2">
                      <li>• iOS & Android Development</li>
                      <li>• React Native</li>
                      <li>• App Store Optimization</li>
                      <li>• Push Notifications</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-2xl">🎨</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">UI/UX Design</h3>
                    <p className="text-white/70 mb-4">
                      User-centered design that delights and converts
                    </p>
                    <ul className="text-white/60 space-y-2">
                      <li>• User Research & Testing</li>
                      <li>• Wireframing & Prototyping</li>
                      <li>• Design Systems</li>
                      <li>• Accessibility Compliance</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-white/5 border-white/10 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-xl flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-2xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-2">Digital Marketing</h3>
                    <p className="text-white/70 mb-4">
                      Strategic marketing to grow your online presence
                    </p>
                    <ul className="text-white/60 space-y-2">
                      <li>• SEO & Content Marketing</li>
                      <li>• Social Media Management</li>
                      <li>• PPC Campaigns</li>
                      <li>• Analytics & Reporting</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <Separator className="my-16 bg-white/10" />

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Ready to Start Your Project?</h2>
          <p className="text-xl text-white/80 mb-8">
            Let&apos;s create something amazing together. Get in touch and let&apos;s discuss your vision.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600">
              Schedule a Call
            </Button>
            <Button variant="outline" size="lg" className="text-white border-white/20 hover:bg-white/10">
              View Portfolio
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-white/10">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">🦄</span>
              </div>
              <span className="text-white/90 font-semibold">unicorn.studio</span>
            </div>
            <div className="flex items-center gap-6 text-white/60">
              <span>© 2024 Unicorn Studio. All rights reserved.</span>
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">Privacy</Button>
              <Button variant="ghost" size="sm" className="text-white/60 hover:text-white">Terms</Button>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
