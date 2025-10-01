import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Instagram, Palette, Globe, TrendingUp, Megaphone, Sparkles } from "lucide-react"

const services = [
  {
    icon: Instagram,
    title: "Social Media Management",
    description:
      "From content creation to community engagement, we handle your entire social media presence. We craft scroll-stopping posts, reels, and stories that turn followers into loyal customers.",
  },
  {
    icon: TrendingUp,
    title: "Social Media Marketing",
    description:
      "Strategic campaigns that drive real results. We leverage our experience as social media stars to create viral-worthy content, run targeted ads, and grow your audience organically.",
  },
  {
    icon: Palette,
    title: "Graphic Design",
    description:
      "Eye-catching visuals that make your brand unforgettable. We design logos, brand identities, marketing materials, social media graphics, and everything in between with a modern, clean aesthetic.",
  },
  {
    icon: Globe,
    title: "Website Design & Development",
    description:
      "Beautiful, fast, and conversion-focused websites that work on every device. We build modern sites that not only look amazing but actually help you grow your business.",
  },
  {
    icon: Megaphone,
    title: "Brand Strategy & Rebranding",
    description:
      "Ready for a complete transformation? We help local businesses reinvent themselves with strategic rebranding—new identity, new messaging, new energy that resonates with today's customers.",
  },
  {
    icon: Sparkles,
    title: "Content Creation",
    description:
      "Professional photo and video content that tells your story. From product shots to behind-the-scenes content, we create the visual assets that make your brand stand out online.",
  },
]

export function Services() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-balance">Services That Drive Growth</h2>
          <p className="text-lg text-muted-foreground text-pretty leading-relaxed">
            We combine creative expertise with proven strategies to help your local business dominate online and attract
            more customers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => (
            <Card key={index} className="border-2 hover:border-accent transition-colors duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                  <service.icon className="h-6 w-6 text-accent" />
                </div>
                <CardTitle className="text-xl text-balance">{service.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed text-pretty">
                  {service.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
