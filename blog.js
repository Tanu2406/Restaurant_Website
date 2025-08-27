
  const blogs = [
    {
      img: "assets/blog2.jpg",
      title: "Top 5 Street Foods to Try This Season",
      desc: "Discover mouth-watering street food delights you can now order via Yummify..."
    },
    {
      img: "assets/healthy.webp",
      title: "Healthy Meal Options for Busy Professionals",
      desc: "Eating healthy doesn’t have to be boring. Try our new range of fitness-friendly meals..."
    },
    {
      img: "assets/blog1.jpg",
      title: "Meet the Chefs Behind Your Favorite Meals",
      desc: "Go behind the scenes with our expert chefs and discover how your favorite dishes are made..."
    },
    {
    img: "assets/blog5.jpg",
    title: "Spicy Noodles & Global Fusion Trends",
    desc: "From Asian spice bowls to Indo-Chinese favorites, explore the noodle revolution happening now..."
  },
  {
    img: "assets/img7.jpeg",
    title: "10 Quick Recipes Under 15 Minutes",
    desc: "Busy day? Don’t worry — whip up these super-fast, delicious meals without compromising taste..."
  },
  {
    img: "assets/blog6.jpg",
    title: "Sweet Treats: Desserts You Can’t Resist",
    desc: "Cakes, brownies, and more — satisfy your sweet tooth with our curated dessert list..."
  }
  ];

  const blogGrid = document.getElementById("blogGrid");

  blogs.forEach(item => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <img src="${item.img}" alt="${item.title}">
      <h3>${item.title}</h3>
      <p>${item.desc}</p>
      <button>Read More</button>
    `;
    blogGrid.appendChild(card);
  });

