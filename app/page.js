// page.js in app folder
import Link from "next/link";

export default function Home() {
  return (
    <>
    <div className="flex h-[44vh] flex-col items-center justify-center gap-4 text-white">
      <div className="text-5xl font-bold flex gap-2 justify-center items-center">Buy Me a Chai <span><img className="invertIMG" src="/tea.gif" width={88} alt="" /></span></div>

      <p className="max-w-xl text-center">
        A crowdfunding platform for creators. Get funded by your fans and
        followers. Start now!
      </p>

      <div className="mt-4 flex gap-4">
        <Link href={"/login"}>
        <button
          type="button"
          className="rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 px-5 py-2.5 text-sm font-medium leading-5 text-white hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          Start Now
        </button>
        </Link>

        <Link href={"/about"}>
        <button
          type="button"
          className="rounded-lg bg-gradient-to-br from-purple-600 to-blue-500 px-5 py-2.5 text-sm font-medium leading-5 text-white hover:bg-gradient-to-bl focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          Read More
        </button>
        </Link>
      </div>
    </div>

    <div className="bg-white h-0.5 opacity-10"></div>

     <div className="text-white container mx-auto pb-32 pt-14 px-10">
  <h2 className="text-3xl font-bold text-center mb-14">Your Fans can buy you a Chai</h2>
  <div className="flex gap-5 justify-around">
    <div className="item space-y-3 flex flex-col items-center justify-center">
      <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/man.gif" alt="" />
      <p className="font-bold text-center">Fans want to help</p>
      <p className="text-center">Your fans are available to support you</p>
    </div>
    <div className="item space-y-3 flex flex-col items-center justify-center">
      <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/coin.gif" alt="" />
      <p className="font-bold text-center">Fans want to contribute</p>
      <p className="text-center">Your fans are willing to contribute financially</p>
    </div>
    <div className="item space-y-3 flex flex-col items-center justify-center">
      <img className="bg-slate-400 rounded-full p-2 text-black" width={88} src="/group.gif" alt="" />
      <p className="font-bold text-center">Fans want to collaborate</p>
      <p className="text-center">Your fans are ready to collaborate with you</p>
    </div>
  </div>
</div>
      <div className="bg-white h-0.5 opacity-10">
      </div>

      <div className="text-white container mx-auto pb-32 pt-14 flex flex-col items-center justify-center">
        <h2 className="text-3xl font-bold text-center mb-14">Learn more about us</h2>
        <div className="w-[90%] h-[40vh] md:w-[50%] md:h-[40vh] lg:w-[50%] lg:h-[40vh] xl:w-[50%] xl:h-[40vh]">
        </div>
      </div>
    </>
  );
}