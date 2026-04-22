import "../App.css";
import Coffee from "../asset/cup.png";
import Blast from "../asset/coffee_blast (1).png";
function About() {
  return (
    <section className=" bg-center h-screen flex items-center px-10 text-left ">
       
 <div>
      <div className="mt-32 text-4xl font-bold font-serif ml-10 text-orange-950">Discover the Best Coffee</div>
      <div className=" mt-7 font-serif ml-10  text-lg ">
        Bean Scene is a coffee shop that provides you with quality coffee
        <br />
        that helps boost your productivity and helps build your mood.
        <br />
        Having a cup of coffee is good, but having a cup of real coffee is
        <br />
        greater. There is no doubt that you will enjoy this coffee more
        <br />
        than others you have ever tasted.
      </div>
       
      <div className="font-bold mt-8 font-serif ml-10 ">
       <input className="h-10 w-32 bg-yellow-200 text-black rounded-full" type="button" value= "Learn More" >
       </input> 
          <img className="-ml-20" src={Blast} alt="coffee blast">
          </img>
        </div>
         
     
</div>
<div>


<img className="ml-80 " src={Coffee} alt="coffee cup"></img></div>
   
         
          
    </section>
  );
}
export default About;
