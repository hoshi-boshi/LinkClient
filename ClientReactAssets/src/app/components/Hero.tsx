import { Button } from "./ui/button";
import { ChevronRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative h-[600px] lg:h-[700px] overflow-hidden" id="home">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1663334038419-71e6f82e333f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdXNoaSUyMHBsYXR0ZXJ8ZW58MXx8fHwxNzY1NTk2MjkzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Luxury seafood platter"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/80 to-blue-900/40" />
      </div>

      {/* Content */}
      <div className="relative h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-center h-full max-w-2xl">
          <h2 className="text-5xl lg:text-7xl mb-6 text-white tracking-tight">
            Premium Sushi-Grade
            <br />
            <span className="text-amber-400">Seafood</span>
          </h2>
          <p className="text-xl text-gray-100 mb-8 max-w-lg">
            Shop the finest selection of sushi-grade seafood. Otoro, Chutoro, Akami, Uni, and Ikura - pickup at University/Dundas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-amber-500 hover:bg-amber-600 text-white">
              Shop Now
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 text-white border-white hover:bg-white/20">
              Learn More
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}