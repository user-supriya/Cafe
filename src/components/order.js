import cupp from "../asset/coffeecup (1).png";
function Order() {
  return (
    <section
      className="bg-[url('./asset/order.png')] bg-cover 
            bg-center h-screen p-10"
    >
      <div className="font-serif flex justify-center items-center">
        <div>
        <div className="font-bold text-5xl ">
          Get a chance to have an Amazing morning
        </div>

        <div className="text-lg">
          We are giving you are one time opportunity to
          <br />
          experience a better life with coffee.
        </div>
</div>
      <img
        className=" ml-auto"
        src={cupp}
        alt="coffeecup">
      

      </img>
      </div>
    </section>
  );
}
export default Order;
