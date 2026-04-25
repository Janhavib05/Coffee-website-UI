import { RecipeCard } from './RecipeCard';

export function RecipesSection() {
  const recipes = [
    {
      image: 'https://images.unsplash.com/photo-1667388363683-a07bbf0c84b1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnR8ZW58MXx8fHwxNzc1NDkxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Classic Cappuccino',
      description: 'Perfect balance of espresso, steamed milk, and velvety foam',
      prepTime: '5 mins',
      difficulty: 'Medium'
    },
    {
      image: 'https://images.unsplash.com/photo-1667388363703-c4be38bf0874?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnR8ZW58MXx8fHwxNzc1NDkxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Vanilla Latte',
      description: 'Smooth espresso with vanilla syrup and silky steamed milk',
      prepTime: '6 mins',
      difficulty: 'Easy'
    },
    {
      image: 'https://images.unsplash.com/photo-1650097364104-eef0e54af0da?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw0fHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnR8ZW58MXx8fHwxNzc1NDkxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Latte Art Special',
      description: 'Master the art of beautiful rosetta and heart patterns',
      prepTime: '8 mins',
      difficulty: 'Advanced'
    },
    {
      image: 'https://images.unsplash.com/photo-1626041042756-57215f98ca54?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHw1fHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnR8ZW58MXx8fHwxNzc1NDkxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Cold Brew',
      description: 'Refreshing slow-steeped coffee with smooth, low-acid flavor',
      prepTime: '12 hours',
      difficulty: 'Easy'
    },
    {
      image: 'https://images.unsplash.com/photo-1581068106017-b29553281b51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwzfHxjYXBwdWNjaW5vJTIwbGF0dGUlMjBhcnR8ZW58MXx8fHwxNzc1NDkxMjcyfDA&ixlib=rb-4.1.0&q=80&w=1080',
      name: 'Mocha Delight',
      description: 'Rich espresso with chocolate, steamed milk, and whipped cream',
      prepTime: '7 mins',
      difficulty: 'Medium'
    }
  ];

  return (
    <section id="recipes" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl text-[#2c1810] mb-4">Popular Recipes</h2>
          <p className="text-lg text-[#5d4e37] max-w-2xl mx-auto">
            Master the art of coffee making with our curated recipe collection
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recipes.slice(0, 3).map((recipe, index) => (
            <RecipeCard key={index} {...recipe} />
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8 max-w-4xl mx-auto">
          {recipes.slice(3).map((recipe, index) => (
            <RecipeCard key={index + 3} {...recipe} />
          ))}
        </div>
      </div>
    </section>
  );
}
