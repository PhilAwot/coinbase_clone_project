import { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/common/Button';

// Image Imports
import heroImg from '../assets/img/Hero__4_.png';
import advancedImg from '../assets/img/Advanced.png';
import zeroFeesImg from '../assets/img/zero_fees_us.png';
import baseAppImg from '../assets/img/CB_LOLP__1_.png';
import circleIconsImg from '../assets/img/image.png';
import usdcImg from '../assets/img/0_4mVyVaU6yLa--GR_.png';
import replaceBankImg from '../assets/img/Replace_Bank.png';
import learnImg from '../assets/img/Learn_Illustration_Ultimate_Guide_Bitcoin.png';

// Crypto Icons
import btcIcon from '../assets/img/b57ac673f06a4b0338a596817eb0a50ce16e2059f327dc117744449a47915cb2.png';
import ethIcon from '../assets/img/4113b082d21cc5fab17fc8f2d19fb996165bcce635e6900f7fc2d57c4ef33ae9.png';
import usdtIcon from '../assets/img/1f8489bb280fb0a0fd643c1161312ba49655040e9aaaced5f9ad3eeaf868eadc.png';
import bnbIcon from '../assets/img/c347b6d1a7624e24c4e90089a69dfc8fb75523daf8eeb88007372a0c3a30d428.png';
import xrpIcon from '../assets/img/3af4b33bde3012fd29dd1366b0ad737660f24acc91750ee30a034a0679256d0b.png';
import usdcIcon from '../assets/img/9d67b728b6c8f457717154b3a35f9ddc702eae7e76c4684ee39302c4d7fd0bb8.png';

export default function Home() {
  const [activeTab, setActiveTab] = useState('tradable');

  const tradableData = [
    { name: 'Bitcoin', price: 'GHS 744,775.68', change: '↗ 2.87%', isUp: true, icon: btcIcon },
    { name: 'Ethereum', price: 'GHS 21,798.61', change: '↗ 4.12%', isUp: true, icon: ethIcon },
    { name: 'Tether', price: 'GHS 10.78', change: '↙ 0.00%', isUp: false, icon: usdtIcon },
    { name: 'BNB', price: 'GHS 6,847.76', change: '↗ 3.03%', isUp: true, icon: bnbIcon },
    { name: 'XRP', price: 'GHS 14.72', change: '↗ 1.13%', isUp: true, icon: xrpIcon },
    { name: 'USDC', price: 'GHS 10.78', change: '--', isUp: null, icon: usdcIcon },
  ];

  const topGainersData = [
    { name: 'Freysa', price: 'GHS 0.0932', change: '↗ 21.93%', isUp: true, color: 'bg-emerald-500' },
    { name: 'Flow', price: 'GHS 0.51', change: '↗ 17.28%', isUp: true, color: 'bg-green-400' },
    { name: 'KernelDAO', price: 'GHS 0.98', change: '↗ 15.21%', isUp: true, color: 'bg-orange-500' },
    { name: 'Assemble AI', price: 'GHS 0.0829', change: '↗ 12.34%', isUp: true, color: 'bg-slate-700' },
    { name: 'Subsquid', price: 'GHS 0.47', change: '↗ 12.02%', isUp: true, color: 'bg-indigo-600' },
    { name: 'Bittensor', price: 'GHS 2,100.76', change: '↗ 9.77%', isUp: true, color: 'bg-gray-300' },
  ];

  const newOnCoinbaseData = [
    { name: 'Hyperliquid', price: 'GHS 350.28', change: '↗ 6.28%', isUp: true, color: 'bg-teal-400' },
    { name: 'Jupiter', price: 'GHS 1.78', change: '↗ 0.98%', isUp: true, color: 'bg-blue-400' },
    { name: 'Lighter', price: 'GHS 10.78', change: '↙ 7.06%', isUp: false, color: 'bg-zinc-800' },
    { name: 'Walrus', price: 'GHS 0.81', change: '↗ 1.95%', isUp: true, color: 'bg-cyan-200' },
    { name: 'Sentient', price: 'GHS 0.25', change: '↙ 0.09%', isUp: false, color: 'bg-pink-400' },
    { name: 'Raydium', price: 'GHS 6.41', change: '↗ 4.93%', isUp: true, color: 'bg-blue-600' },
  ];

  const getDisplayData = () => {
    if (activeTab === 'topGainers') return topGainersData;
    if (activeTab === 'newOnCoinbase') return newOnCoinbaseData;
    return tradableData;
  };

  return (
    <div className="bg-white">
      
      {/* 1. Hero Section */}
      <section className="max-w-[1440px] mx-auto px-6 pt-12 pb-16 flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
        <div className="w-full lg:w-[50%] order-2 lg:order-1 flex flex-col mt-10 lg:mt-0">
          <img src={heroImg} alt="Coinbase App" className="w-full max-w-[650px] rounded-[2rem] lg:rounded-[3rem] object-cover shadow-sm" />
          <p className="text-[12px] text-[#5b616e] mt-4 lg:ml-8">Stocks and prediction markets not available in your jurisdiction.</p>
        </div>
        <div className="w-full lg:w-[50%] order-1 lg:order-2 flex flex-col items-start z-10 space-y-6">
          <div className="inline-flex items-center bg-[#f0f5ff] text-[#0052ff] px-3 py-1.5 rounded-full text-[13px]">New: Trade stocks 24/5 with zero commission</div>
          <h1 className="text-[56px] md:text-[72px] lg:text-[84px] tracking-tighter text-[#0a0b0d] leading-[1.02]">The future of <br />finance is here.</h1>
          <p className="text-[20px] text-[#0a0b0d] leading-relaxed max-w-[480px]">Trade crypto, stocks, and more on a platform you can trust.</p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2 w-full max-w-[440px]">
            <input type="email" placeholder="satoshi@nakamoto.com" className="flex-grow p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none text-base transition" />
            <Link to="/signup" className="shrink-0"><Button className="w-full sm:w-auto bg-[#0052ff] text-white px-8 py-4 text-base rounded-full hover:bg-[#004ada] transition-all whitespace-nowrap">Sign up</Button></Link>
          </div>
        </div>
      </section>

      {/* 2. Explore Crypto Table */}
      <section className="bg-[#f4f5f6] py-24 border-y border-[#eceff1]">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          <div className="lg:w-[45%] space-y-8">
            <h2 className="text-4xl md:text-[56px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Explore crypto like Bitcoin, Ethereum, and Dogecoin.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-md">
              Simply and securely buy, sell, and manage hundreds of cryptocurrencies.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">
              See more assets
            </Button>
          </div>

          <div className="lg:w-[55%] w-full">
            <div className="bg-[#0a0b0d] rounded-[2rem] p-8 md:p-10 text-white shadow-2xl">
              
              <div className="flex flex-wrap gap-2 mb-8 text-[15px]">
                <button 
                  onClick={() => setActiveTab('tradable')}
                  className={`px-6 py-2.5 rounded-full transition ${activeTab === 'tradable' ? 'bg-[#24272a] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  Tradable
                </button>
                <button 
                  onClick={() => setActiveTab('topGainers')}
                  className={`px-6 py-2.5 rounded-full transition ${activeTab === 'topGainers' ? 'bg-[#24272a] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  Top gainers
                </button>
                <button 
                  onClick={() => setActiveTab('newOnCoinbase')}
                  className={`px-6 py-2.5 rounded-full transition ${activeTab === 'newOnCoinbase' ? 'bg-[#24272a] text-white' : 'text-gray-400 hover:text-white'}`}
                >
                  New on Coinbase
                </button>
              </div>

              <div className="flex flex-col">
                {getDisplayData().map((crypto, index) => (
                  <div key={index} className="flex items-center justify-between py-5 border-b border-[#24272a] last:border-0 hover:bg-[#24272a]/50 transition cursor-pointer rounded-xl px-4 -mx-4">
                    
                    <div className="flex items-center gap-5">
                      {crypto.icon ? (
                        <img src={crypto.icon} alt={crypto.name} className="w-10 h-10 rounded-full bg-white object-contain p-0.5" />
                      ) : (
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-lg shadow-inner ${crypto.color}`}>
                          {crypto.name.charAt(0)}
                        </div>
                      )}
                      <h4 className="text-[22px] tracking-tight">{crypto.name}</h4>
                    </div>
                    
                    <div className="text-right">
                      <h4 className="text-[22px] tracking-tight">{crypto.price}</h4>
                      <p className={`text-[17px] flex items-center justify-end gap-1 mt-0.5
                        ${crypto.isUp === true ? 'text-[#098551]' : ''} 
                        ${crypto.isUp === false ? 'text-[#cf202f]' : ''}
                        ${crypto.isUp === null ? 'text-[#5b616e]' : ''}
                      `}>
                        {crypto.change}
                      </p>
                    </div>
                    
                  </div>
                ))}
              </div>
              
            </div>
          </div>
        </div>
      </section>

      {/* 3. Alternating Features */}
      <section className="py-24 space-y-32">
        
        {/* Advanced Trade */}
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-start">
            <img 
              src={advancedImg} 
              alt="Advanced Trading" 
              className="w-full max-w-[640px] h-auto object-cover rounded-[3rem] shadow-sm" 
            />
          </div>
          <div className="w-full lg:w-[50%] space-y-8 lg:pr-12">
            <h2 className="text-[44px] md:text-[56px] lg:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Powerful tools, designed for the advanced trader.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-[540px]">
              Powerful analytical tools with the safety and security of Coinbase deliver the ultimate trading experience. Tap into sophisticated charting capabilities, real-time order books, and deep liquidity across hundreds of markets.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">
              Start trading
            </Button>
          </div>
        </div>

        {/* Coinbase One */}
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="w-full lg:w-[50%] space-y-8 lg:pr-12">
            <div className="inline-flex items-center gap-2 border border-[#eceff1] rounded-full px-4 py-1.5 text-[13px] tracking-widest uppercase text-[#0a0b0d]">
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10"></circle>
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path>
              </svg>
              Coinbase One
            </div>
            <h2 className="text-[44px] md:text-[56px] lg:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Zero trading fees,<br />more rewards.
            </h2>
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-[540px]">
              Get more out of crypto with one membership: zero trading fees, boosted rewards, priority support, and more.
            </p>
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">
              Claim free trial
            </Button>
          </div>
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-end">
            <div className="w-full max-w-[640px] bg-[#f4f5f6] rounded-[3rem] p-10 md:p-16 flex justify-center items-center overflow-hidden">
              <img 
                src={zeroFeesImg} 
                alt="Coinbase One Interface" 
                className="w-full max-w-[400px] h-auto object-contain drop-shadow-xl" 
              />
            </div>
          </div>
        </div>

        {/* Base App */}
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          
          <div className="w-full lg:w-[50%] flex justify-center lg:justify-start">
            <div className="w-full max-w-[640px] bg-[#f4f5f6] rounded-[3rem] py-16 px-10 md:py-24 md:px-16 flex justify-center items-center overflow-hidden">
              <img 
                src={baseAppImg} 
                alt="Base App Interface" 
                className="w-full max-w-[320px] sm:max-w-[360px] h-auto object-contain mix-blend-multiply" 
              />
            </div>
          </div>

          <div className="w-full lg:w-[50%] space-y-8 lg:pl-12">
            <div className="inline-flex items-center gap-2 border border-[#eceff1] rounded-full px-4 py-1.5 text-[13px] tracking-widest uppercase text-[#0a0b0d]">
              <div className="w-3.5 h-3.5 border-[3.5px] border-[#0a0b0d] rounded-full"></div>
              Base App
            </div>
            
            <h2 className="text-[44px] md:text-[56px] lg:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05]">
              Countless ways to earn crypto with the Base App.
            </h2>
            
            <p className="text-[19px] text-[#5b616e] leading-relaxed max-w-[540px]">
              An everything app to trade, create, discover, and chat, all in one place.
            </p>
            
            <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">
              Learn more
            </Button>
          </div>
        </div>
      </section>

      {/* 4. New to Crypto Blog Section */}
      <section className="bg-[#f4f5f6] py-24 border-t border-[#eceff1]">
        <div className="max-w-[1440px] mx-auto px-6">
          
          <div className="flex flex-col lg:flex-row justify-between items-start gap-12 lg:gap-16 mb-20">
            <h2 className="text-[52px] md:text-[64px] tracking-tighter text-[#0a0b0d] leading-[1.05] lg:w-1/2">
              New to crypto?<br />Learn some<br />crypto basics
            </h2>
            <div className="lg:w-1/2 max-w-[480px] space-y-8 pt-2 lg:pl-8">
              <p className="text-[19px] text-[#5b616e] leading-relaxed">
                Beginner guides, practical tips, and market updates for first-timers, experienced investors, and everyone in between
              </p>
              <Button className="bg-[#0a0b0d] text-white px-8 py-4 text-[17px] rounded-full hover:bg-gray-800 transition-all">
                Read More
              </Button>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src={usdcImg} 
                  className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition duration-500" 
                  alt="USDC" 
                />
              </div>
              <h3 className="text-[22px] lg:text-[24px] text-[#0a0b0d] leading-snug">
                USDC: The digital dollar for the global crypto economy
              </h3>
              <p className="text-[#5b616e] text-[17px] leading-relaxed mt-3">
                Coinbase believes crypto will be part of the solution for creating an open financial system that is both more efficient and more...
              </p>
            </div>
            
            <div className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src={replaceBankImg} 
                  className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition duration-500" 
                  alt="Bank" 
                />
              </div>
              <h3 className="text-[22px] lg:text-[24px] text-[#0a0b0d] leading-snug">
                Can crypto really replace your bank account?
              </h3>
              <p className="text-[#5b616e] text-[17px] leading-relaxed mt-3">
                If you're a big enough fan of crypto, you've probably heard the phrase "be your own bank" or the term "bankless"...
              </p>
            </div>

            <div className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-[2rem] mb-6">
                <img 
                  src={learnImg} 
                  className="w-full h-auto aspect-[4/3] object-cover group-hover:scale-105 transition duration-500" 
                  alt="Invest" 
                />
              </div>
              <h3 className="text-[22px] lg:text-[24px] text-[#0a0b0d] leading-snug">
                When is the best time to invest in crypto?
              </h3>
              <p className="text-[#5b616e] text-[17px] leading-relaxed mt-3">
                Cryptocurrencies like Bitcoin can experience daily (or even hourly) price volatility. As with any kind of investment...
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Take Control Bottom CTA */}
      <section className="bg-white py-24 border-t border-[#eceff1]">
        <div className="max-w-[1440px] mx-auto px-6 flex flex-col md:flex-row items-center gap-16 lg:gap-32">
          <div className="md:w-[50%] space-y-6">
            <h2 className="text-[52px] md:text-[64px] tracking-tighter text-[#0a0b0d] leading-tight">
              Take control of your money
            </h2>
            <p className="text-xl text-[#0a0b0d]">
              Start your portfolio today and discover crypto
            </p>
            
            <div className="flex flex-col sm:flex-row gap-3 pt-4 w-full max-w-[440px]">
              <input 
                type="email" 
                placeholder="satoshi@nakamoto.com" 
                className="flex-grow p-4 border border-[#eceff1] rounded-xl focus:border-[#0052ff] outline-none text-base transition"
              />
              <Link to="/signup" className="shrink-0">
                <Button className="w-full bg-[#0052ff] text-white px-8 py-4 text-base rounded-full hover:bg-[#004ada] transition-all whitespace-nowrap">
                  Sign up
                </Button>
              </Link>
            </div>
          </div>
          <div className="md:w-[50%] flex justify-end">
            <img src={circleIconsImg} alt="Crypto Icons" className="w-[85%] max-w-[450px] object-contain" />
          </div>
        </div>
      </section>
    </div>
  );
}