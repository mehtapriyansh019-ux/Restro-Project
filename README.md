# Restro 🍽️

A modern, responsive restaurant landing page built to showcase fresh ingredients, signature dishes, and a seamless table booking experience.

## ✨ Features

- **Modern Hero & Navigation**: Clean header with quick links (*About*, *Dishes*, *Contact*, *Faq*) and a prominent **Book a Table** call-to-action.
- **Interactive CTA Section**: Eye-catching orange banner featuring symmetrically positioned floating dish photography with smooth hover animations.
- **Scroll & Entrance Animations**: Custom `<Animated>` wrapper components for polished staggered text and button reveals.
- **Fully Responsive**: Designed mobile-first with Tailwind CSS breakpoints for seamless viewing across phones, tablets, and desktops.

## 🛠️ Tech Stack

- **Framework**: React (JSX)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React (`ArrowRight`)
- **Typography**: Urbanist

## 📁 Project Structure

```text
├── public/
│   └── assets/          # Dish images (dish2.png, dish3.png, dish4.png, dish5.png)
├── src/
│   ├── components/
│   │   └── Animated.jsx # Reusable animation wrapper component
│   └── sections/
│       └── CTA.jsx      # Call-to-action section with floating dishes
├── index.html
└── package.json
```

## 🚀 Getting Started

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/restro.git
   cd restro
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 📸 Preview

The site features a vibrant orange accent palette paired with high-contrast typography and subtle motion effects to draw attention to key actions like booking a table.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).
