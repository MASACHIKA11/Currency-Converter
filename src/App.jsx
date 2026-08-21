import { useState, useEffect } from 'react';
import { InputBox } from './components';
import useCurrencyInfo from './hooks/useCurrencyInfo';

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState('usd');
  const [to, setTo] = useState('inr');
  const [convertedAmount, setConvertedAmount] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);
  const [copied, setCopied] = useState(false);

  const currencyInfo = useCurrencyInfo(from);
  const options = Object.keys(currencyInfo);

  const convert = () => {
    if (currencyInfo && currencyInfo[to]) {
      const result = amount * currencyInfo[to];
      setConvertedAmount(Number(result.toFixed(4)));
    }
  };

  // Auto convert when amount or rates change
  useEffect(() => {
    if (currencyInfo && currencyInfo[to] !== undefined) {
      const result = (amount || 0) * currencyInfo[to];
      setConvertedAmount(Number(result.toFixed(4)));
    }
  }, [amount, from, to, currencyInfo]);

  const swap = () => {
    setIsSwapping(true);
    setFrom(to);
    setTo(from);
    setAmount(convertedAmount);
    setConvertedAmount(amount);
    setTimeout(() => setIsSwapping(false), 300);
  };

  const copyToClipboard = () => {
    if (convertedAmount !== undefined) {
      navigator.clipboard.writeText(`${amount} ${from.toUpperCase()} = ${convertedAmount} ${to.toUpperCase()}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const popularPairs = [
    { from: 'usd', to: 'inr', label: 'USD → INR' },
    { from: 'eur', to: 'usd', label: 'EUR → USD' },
    { from: 'gbp', to: 'usd', label: 'GBP → USD' },
    { from: 'usd', to: 'jpy', label: 'USD → JPY' },
    { from: 'usd', to: 'aed', label: 'USD → AED' },
    { from: 'usd', to: 'cad', label: 'USD → CAD' },
  ];

  const currentRate = currencyInfo && currencyInfo[to] ? currencyInfo[to] : null;

  return (
    <div
      className="w-full min-h-screen flex flex-col justify-between items-center bg-cover bg-center bg-no-repeat p-4 md:p-8 font-sans selection:bg-indigo-500 selection:text-white"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.88), rgba(30, 27, 75, 0.92)), url('https://images.pexels.com/photos/534216/pexels-photo-534216.jpeg?auto=compress&cs=tinysrgb&w=1600')`,
      }}
    >
      {/* Top Navbar */}
      <header className="w-full max-w-4xl flex items-center justify-between py-4 px-6 rounded-2xl bg-white/10 backdrop-blur-md border border-white/10 shadow-lg text-white mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-gradient-to-tr from-indigo-500 to-purple-500 rounded-xl shadow-md">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">Currency Xchange</h1>
            <p className="text-xs text-slate-300">Real-time Global Exchange Rates</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="flex h-2.5 w-2.5 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Live Rates</span>
        </div>
      </header>

      {/* Main Container */}
      <main className="w-full max-w-lg my-auto">
        <div className="bg-slate-900/85 backdrop-blur-xl border border-slate-700/60 rounded-3xl p-6 shadow-2xl transition-all duration-300 hover:border-indigo-500/40">
          
          <div className="mb-6 flex justify-between items-center">
            <div>
              <h2 className="text-xl font-extrabold text-white">Convert Currency</h2>
              <p className="text-xs text-slate-400">Select currencies and enter amount</p>
            </div>
            {copied && (
              <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/20 px-3 py-1 rounded-full border border-emerald-500/30">
                Copied!
              </span>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            {/* From Input */}
            <div className="w-full mb-2">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(val) => setAmount(val)}
              />
            </div>

            {/* Swap Button Divider */}
            <div className="relative w-full h-6 my-1 flex justify-center items-center z-10">
              <button
                type="button"
                onClick={swap}
                title="Swap Currencies"
                className={`absolute bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-full p-2.5 shadow-xl border-4 border-slate-900 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition-all duration-300 hover:scale-110 active:scale-95 ${
                  isSwapping ? 'rotate-180' : ''
                }`}
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M7 16V4m0 0L3 8m4-4l4 4m6 0v12m0 0l4-4m-4 4l-4-4" />
                </svg>
              </button>
            </div>

            {/* To Input */}
            <div className="w-full mt-2 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>

            {/* Exchange Rate Info Card */}
            {currentRate && (
              <div className="mb-5 p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-slate-400">Exchange Rate:</span>
                  <span className="font-mono text-white font-bold">
                    1 {from.toUpperCase()} = {currentRate} {to.toUpperCase()}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={copyToClipboard}
                  className="text-indigo-400 hover:text-indigo-300 font-semibold underline hover:no-underline flex items-center gap-1 cursor-pointer"
                >
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                  </svg>
                  Copy
                </button>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 px-4 rounded-2xl shadow-lg hover:shadow-indigo-500/25 transition-all duration-200 active:scale-[0.99] text-base cursor-pointer"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>

          {/* Quick Pairs */}
          <div className="mt-6 pt-5 border-t border-slate-800">
            <p className="text-xs font-semibold text-slate-400 mb-2.5 uppercase tracking-wider">Popular Pairs</p>
            <div className="flex flex-wrap gap-2">
              {popularPairs.map((pair) => (
                <button
                  key={pair.label}
                  type="button"
                  onClick={() => {
                    setFrom(pair.from);
                    setTo(pair.to);
                  }}
                  className={`text-xs px-3 py-1.5 rounded-lg border transition-all font-medium cursor-pointer ${
                    from === pair.from && to === pair.to
                      ? 'bg-indigo-600/30 text-indigo-300 border-indigo-500/60'
                      : 'bg-slate-800/60 text-slate-300 border-slate-700/60 hover:bg-slate-700/60 hover:text-white'
                  }`}
                >
                  {pair.label}
                </button>
              ))}
            </div>
          </div>

        </div>
      </main>

      {/* Footer */}
      <footer className="w-full max-w-4xl text-center py-4 text-xs text-slate-400">
        <p>© 2026 Currency Xchange • Powered by Open Exchange API</p>
      </footer>
    </div>
  );
}

export default App;
