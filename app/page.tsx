import React from "react";
export default function VetricLandingPage() {
  return (
    <div className="min-h-screen bg-[#050507] text-gray-200 antialiased">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-[#0f9d58] w-10 h-10 rounded flex items-center justify-center font-bold text-black">
            VX
          </div>
          <span className="font-semibold text-lg">VETRIC</span>
        </div>
        <nav className="hidden md:flex gap-6 items-center text-sm">
          <a className="hover:text-white">Home</a>
          <a className="hover:text-white">Pricing</a>
          <a className="hover:text-white">Features</a>
          <a className="hover:text-white">Contact</a>
          <button className="ml-4 px-4 py-2 rounded-md bg-transparent border border-gray-700 text-sm">
            Login
          </button>
          <button className="ml-2 px-4 py-2 rounded-md bg-[#0f9d58] text-black font-semibold">
            Sign up
          </button>
        </nav>
        <div className="md:hidden">
          <button className="p-2 rounded text-gray-300">☰</button>
        </div>
      </header>

      <section className="max-w-6xl mx-auto px-6 py-16 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-white drop-shadow-[0_10px_40px_rgba(15,157,88,0.12)]">
          Build the Future
          <br />
          with Web
        </h1>
        <p className="mt-6 text-gray-300 max-w-2xl mx-auto">
          Discover how we can help you connect with the next generation of the
          internet.
        </p>
        <div className="mt-8 flex items-center justify-center gap-4">
          <button className="px-6 py-3 rounded-md bg-[#0f9d58] text-black font-semibold">
            Sign up
          </button>
          <button className="px-6 py-3 rounded-md border border-gray-700 text-gray-300">
            Contact sales
          </button>
        </div>
        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            [
              "Cross-Chain Access",
              "Seamlessly interact with diverse blockchain networks.",
            ],
            [
              "Decentralized Identity",
              "Securely manage your digital identity across applications.",
            ],
            [
              "Smart Contract Automation",
              "Automate complex operations with on-chain triggers.",
            ],
            [
              "Community Governance",
              "Participate in decentralized decision-making processes.",
            ],
            [
              "Asset Tokenization",
              "Digitally tokenize real-world assets for efficient management.",
            ],
            [
              "Interoperable Data Exchange",
              "Exchange data seamlessly between applications.",
            ],
          ].map(([title, desc], idx) => (
            <div
              key={idx}
              className="bg-gradient-to-br from-[rgba(15,157,88,0.04)] to-transparent border border-[rgba(255,255,255,0.03)] p-4 rounded-lg flex gap-3 items-start"
            >
              <div className="w-10 h-10 bg-[#0f9d58] rounded flex items-center justify-center text-black font-bold">
                ✓
              </div>
              <div>
                <h4 className="font-semibold text-white">{title}</h4>
                <p className="text-sm text-gray-300 mt-1">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-2xl font-semibold text-center">Pricing</h3>
        <p className="text-center text-gray-400 mt-2">
          Explore our pricing plans tailored to fit your needs.
        </p>

        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 border border-[rgba(255,255,255,0.04)] rounded-lg">
            <div className="text-sm text-gray-400">Basic</div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold">$9.99</span>
              <span className="text-sm text-gray-400">/month</span>
            </div>
            <p className="mt-3 text-gray-300 text-sm">
              Essential features for beginners.
            </p>
            <button className="mt-6 w-full py-2 rounded bg-transparent border border-gray-700 text-gray-300">
              Get Started with Basic
            </button>
            <ul className="mt-4 text-sm text-gray-400 space-y-2">
              <li>Basic Platform Access</li>
              <li>Email Support</li>
              <li>Limited Data Storage</li>
            </ul>
          </div>

          <div className="p-6 rounded-lg transform scale-[1.02] bg-gradient-to-t from-[rgba(15,157,88,0.06)] border border-[rgba(15,157,88,0.22)]">
            <div className="text-sm text-[#0f9d58] font-medium">
              Pro{" "}
              <span className="text-xs ml-2 bg-[#0f9d58] text-black px-2 py-0.5 rounded">
                Most popular
              </span>
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold">$19.99</span>
              <span className="text-sm text-gray-400">/month</span>
            </div>
            <p className="mt-3 text-gray-300 text-sm">
              Advanced tools for growth.
            </p>
            <button className="mt-6 w-full py-2 rounded bg-[#0f9d58] text-black font-semibold">
              Get Started with Pro
            </button>
            <ul className="mt-4 text-sm text-gray-400 space-y-2">
              <li>Full Platform Access</li>
              <li>Email and Chat Support</li>
              <li>Unlimited Data Storage</li>
            </ul>
          </div>

          <div className="p-6 border border-[rgba(255,255,255,0.04)] rounded-lg">
            <div className="text-sm text-gray-400">Premium</div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-bold">$29.99</span>
              <span className="text-sm text-gray-400">/month</span>
            </div>
            <p className="mt-3 text-gray-300 text-sm">
              Top-tier support and customization.
            </p>
            <button className="mt-6 w-full py-2 rounded bg-transparent border border-gray-700 text-gray-300">
              Get Started with Premium
            </button>
            <ul className="mt-4 text-sm text-gray-400 space-y-2">
              <li>Advanced Platform Access</li>
              <li>24/7 Support via Chat and Phone</li>
              <li>Customized Features</li>
            </ul>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-[rgba(15,157,88,0.06)] to-transparent p-6 rounded-lg flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-white">
              Unlock the Power of Web3 Today!
            </h4>
            <p className="text-gray-300 text-sm mt-1">
              Join us on the journey to the decentralized future.
            </p>
          </div>
          <button className="px-5 py-2 bg-[#0f9d58] text-black rounded-md">
            Get Started
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <h3 className="text-xl font-semibold">Explore Our Feature</h3>
        <p className="text-gray-400 mt-1">
          Discover the powerful features that make our platform stand out
        </p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-6 bg-[rgba(255,255,255,0.02)] rounded-lg">
            <h5 className="font-semibold">Powerful APIs for developers</h5>
            <p className="text-sm text-gray-400 mt-2">
              Seamless integration for your company.
            </p>
            <pre className="mt-4 bg-[rgba(0,0,0,0.4)] p-3 rounded text-xs text-green-300 overflow-x-auto">{`// example
const resp = await fetch('/api');`}</pre>
          </div>
          <div className="p-6 bg-[rgba(255,255,255,0.02)] rounded-lg">
            <h5 className="font-semibold">The best blockchains out there</h5>
            <p className="text-sm text-gray-400 mt-2">
              Pioneering paths in decentralized solutions.
            </p>
            <div className="mt-4 flex gap-3 flex-wrap">
              {["C", "E", "B", "P"].map((t, i) => (
                <div
                  key={i}
                  className="w-10 h-10 rounded bg-[rgba(255,255,255,0.03)] flex items-center justify-center text-sm"
                >
                  {t}
                </div>
              ))}
            </div>
          </div>
          <div className="p-6 bg-[rgba(255,255,255,0.02)] rounded-lg">
            <h5 className="font-semibold">Web 3.0 development</h5>
            <p className="text-sm text-gray-400 mt-2">
              Crafting tomorrow's digital landscape today.
            </p>
            <ul className="mt-4 text-sm text-gray-400 space-y-2">
              <li>APIs</li>
              <li>Easy-to-use interface</li>
              <li>Fast integrations</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          <div>
            <h4 className="text-2xl font-semibold">Get in touch</h4>
            <p className="text-gray-400 mt-2">
              Contact us for additional details or assistance.
            </p>
          </div>

          <form className="space-y-4 bg-[rgba(255,255,255,0.02)] p-6 rounded-lg">
            <input
              className="w-full p-3 rounded bg-transparent border border-[rgba(255,255,255,0.04)]"
              placeholder="Name"
            />
            <input
              className="w-full p-3 rounded bg-transparent border border-[rgba(255,255,255,0.04)]"
              placeholder="E-mail"
            />
            <textarea
              className="w-full p-3 rounded bg-transparent border border-[rgba(255,255,255,0.04)] h-28"
              placeholder="Message"
            ></textarea>
            <button className="w-full py-3 rounded bg-white text-black font-semibold">
              Submit
            </button>
          </form>
        </div>
      </section>

      <footer className="border-t border-[rgba(255,255,255,0.03)] mt-8">
        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between text-sm text-gray-400">
          <div className="flex items-center gap-3">
            <div className="bg-[#0f9d58] w-8 h-8 rounded flex items-center justify-center text-black font-bold">
              VX
            </div>
            <div>VETRIC - 2024</div>
          </div>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a className="hover:text-white">Solutions</a>
            <a className="hover:text-white">Pricing</a>
            <a className="hover:text-white">Get Started</a>
            <a className="hover:text-white">Docs</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
