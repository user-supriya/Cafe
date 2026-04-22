function Signature() {
     const trait = [
        {
            name:"Supreme Beans",
            img:"src/asset/badge 1.png",
           desc:"Beans that provide great taste",
        },
        {
            name:"High Quality",
            //img 
            desc:"We provide the highest Quality",
        },
        {
             name:"Extra Ordinary",
            // img 
            desc:"Coffee like you have never tasted",
        },
         {
             name:"Affordable Price",
            //img 
            desc:"Our Coffee prices are so easy to afford",
        },

    ];

  return (
   
<section className="h-screen px-15 py-20">
      <div className="text-4xl mb-4 font-bold font-serif ml-10 text-orange-950">
      Why are we different?
      </div>
      <div>
      We don't just make your coffee, we make your day!
      </div>
    <div className="flex justify-center gap-6 flex-wrap mt-10">
        {trait.map((trait, index) => (
          <>
            <div key={index} className="w-56 bg-[#e5e0d7] rounded-xl shadow-md p-4">
              <h3 className="  text-orange-950 text-xl font-bold mb-2">{trait.name}</h3>
              <p className="text-gray-600">{trait.desc}</p>
            </div>
          </>
        ))}
      </div>
    </section>
  );
}

export default Signature;
