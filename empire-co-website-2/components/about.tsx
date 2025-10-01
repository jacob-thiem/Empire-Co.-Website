import { Button } from "@/components/ui/button"
import { Users, Target, Zap } from "lucide-react"

export function About() {
  return (
    <section className="py-24 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="relative">
            <div className="aspect-square rounded-2xl overflow-hidden">
              <img
                src="/close-up-graphic-design-workspace-tablet-stylus.jpg"
                alt="Creative workspace"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-accent text-accent-foreground p-6 rounded-xl shadow-lg">
              <p className="text-4xl font-bold">100+</p>
              <p className="text-sm">Local Businesses Helped</p>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-balance">Creative Experts. Growth Partners.</h2>

            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              We're a creative powerhouse specializing in social media, graphic design, and website development. Our
              background as professional athletes taught us discipline, performance under pressure, and what it takes to
              win—but it's our creative expertise that drives results for your business.
            </p>

            <p className="text-lg text-muted-foreground leading-relaxed text-pretty">
              We help local small businesses get the fresh, modern presence they deserve. From stunning visual
              identities to social media strategies that actually convert, we bring the energy and expertise to make
              your brand stand out.
            </p>

            <div className="space-y-4 pt-4">
              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Users className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-balance">Local Focus</h3>
                  <p className="text-muted-foreground text-pretty">
                    We specialize in helping small businesses in your community stand out and thrive.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Target className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-balance">Results-Driven</h3>
                  <p className="text-muted-foreground text-pretty">
                    Performance mindset meets creative strategy for measurable, real-world growth.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <Zap className="h-5 w-5 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg mb-1 text-balance">Fresh Perspective</h3>
                  <p className="text-muted-foreground text-pretty">
                    We bring modern design, authentic content, and cutting-edge strategies to every project.
                  </p>
                </div>
              </div>
            </div>

            <Button size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground mt-6">
              Meet the Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
