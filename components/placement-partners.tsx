export function PlacementPartners() {
  const partners = [
    "Google",
    "Microsoft",
    "Amazon",
    "Meta",
    "Netflix",
    "Apple",
    "IBM",
    "Oracle",
    "Salesforce",
    "Adobe",
    "Uber",
    "Airbnb",
  ]

  return (
    <section className="py-20 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Get Offers From <span className="text-primary">800+ Top Companies</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Our students have been placed at leading tech companies worldwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
          {partners.map((partner, index) => (
            <div
              key={index}
              className="flex items-center justify-center p-6 bg-background rounded-lg border border-border hover:border-primary transition-colors"
            >
              <span className="text-lg font-semibold text-muted-foreground">{partner}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
