
export default function Portal() {
  return (
      <main className="flex-1 flex flex-col items-center pt-14 px-6 pb-10">
        <div className="w-full max-w-3xl">
          <h1 className="text-[22px] font-bold text-gray-900 mb-5">Welcome to the Flare portal!</h1>
          <div className="bg-gray-900 rounded-2xl px-8 py-7 text-gray-300 text-sm leading-relaxed space-y-4">
            <p>
              Here, you can manage both Songbird (SGB) and Flare (FLR) network tokens, wrap and
              delegate them to FTSO data providers and thereby contribute to the networks'
              decentralization and stability. You can also participate in governance voting from
              this portal.
            </p>
            <p>
              Please start by clicking on the 'Connect to Wallet' button, select your wallet and
              follow the instructions. This page is compatible for both desktop and mobile browsers.
              For technical support, please make a request in the General room on our{" "}
              <a
                href="#"
                className="text-red-400 underline underline-offset-2 hover:text-red-300 transition-colors"
              >
                Discord
              </a>{" "}
              or on our{" "}
              <a
                href="#"
                className="text-red-400 underline underline-offset-2 hover:text-red-300 transition-colors"
              >
                Telegram
              </a>
              .
            </p>
          </div>
        </div>
      </main>
  );
}
