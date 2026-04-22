import "../App.css";
function Nav() {
  return (
    <div className="absolute inset-0 bg-black/40">
      <header className="font-serif absolute top-2 left-0 w-full flex items-center px-8 py-4 text-white z-10">
        <h1 className="text-xl font-clicker font-semibold ml-10">Supriya's Cafe</h1>

        <nav className="absolute left-1/2 transform -translate-x-1/2">
          <ul className="flex gap-10">
            <li className="cursor-pointer hover:text-red-300">Home</li>
            <li className="cursor-pointer hover:text-red-300">Menu</li>
            <li className="cursor-pointer hover:text-red-300">About us</li>
            <li className="cursor-pointer hover:text-red-300">Contact us</li>
          </ul>
        </nav>
        <div className="flex ml-auto gap-6">
          <input className="underline"  type="button" value="Sign In"/>
          <input className="bg-[#f9c06a] text-black h-10 w-24 rounded-3xl font-serif  " type="button" value="Sign Up"/>
        </div>
      </header>
    </div>
  )
}
export default Nav;
