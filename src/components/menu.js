import Cup from "../asset/cup.png";
function Menu() {
  const coffee = [
    {
      name: "Cappuccino",
      img: Cup,
      desc: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
     {
      name: "Chai Latte",
      img: Cup,
      desc: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
    {
      name: "Macchiato",
      img: Cup,
      desc: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
    {
      name: "Espresso",
      img: Cup,
      desc: "Coffee 50% | Milk 50%",
      price: "$8.50",
    },
  ];
  return (
    <section className="py-16 bg-[#f8f6f3] text-center">
      <h2 className="text-4xl font-bold text-[#5a3e2b]">
        Enjoy a new blend of coffee style
      </h2>

      <p className="text-gray-500 mt-2">
        Explore all flavours of coffee with us. There is always a new cup worth
        experiencing
      </p>

      <div className="flex justify-center gap-6 flex-wrap mt-10">
        {coffee.map((coffee, index) => (
          <>
            <div key={index} className="w-56 bg-white rounded-xl shadow-md p-4">
              <img
                src={coffee.img}
                alt={coffee.name}
                className="w-full rounded-lg"
              />
              <h3 className="mt-3 font-semibold text-lg">
                {coffee.name}
            </h3>

              <p className="text-sm text-gray-500">
                {coffee.desc}
            </p>
            <p className="text-[#b88b4a] font-bold mt-2">
                {coffee.price}
            </p>
              <button className="mt-3 bg-[#b88b4a] text-white px-4 py-2 rounded-full">
                Order Now
              </button>
            </div>
          </>
        ))}
      </div>
    </section>
  );
}

export default Menu;
