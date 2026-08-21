import React, { useId } from "react";

function InputBox({
    label,
    amount,
    onAmountChange,
    onCurrencyChange,
    currencyOptions = [],
    selectCurrency = "usd",
    amountDisable = false,
    currencyDisable = false,
    className = "",
}) {
    const amountInputId = useId();

    return (
        <div className={`bg-white/95 backdrop-blur-md p-4 rounded-2xl text-sm flex shadow-md border border-slate-100 transition-all hover:shadow-lg ${className}`}>
            <div className="w-1/2 pr-2">
                <label htmlFor={amountInputId} className="text-slate-500 font-semibold mb-1.5 inline-block text-xs uppercase tracking-wider">
                    {label}
                </label>
                <input
                    id={amountInputId}
                    className="outline-none w-full bg-transparent py-1 text-2xl font-bold text-slate-800 placeholder-slate-300 focus:text-indigo-600 transition-colors"
                    type="number"
                    placeholder="0"
                    disabled={amountDisable}
                    value={amount === 0 && amountDisable ? 0 : (amount ?? "")}
                    onChange={(e) => onAmountChange && onAmountChange(e.target.value === "" ? "" : Number(e.target.value))}
                />
            </div>
            <div className="w-1/2 pl-2 flex flex-col justify-between items-end text-right">
                <p className="text-slate-500 font-semibold mb-1.5 text-xs uppercase tracking-wider">Currency Type</p>
                <select
                    className="rounded-xl px-3 py-2 bg-slate-100 text-slate-800 font-bold cursor-pointer outline-none border border-slate-200 hover:bg-slate-200/80 focus:ring-2 focus:ring-indigo-500/40 transition-all text-sm"
                    value={selectCurrency}
                    onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
                    disabled={currencyDisable}
                >
                    {currencyOptions.map((currency) => (
                        <option key={currency} value={currency} className="bg-white text-slate-800 font-medium">
                            {currency.toUpperCase()}
                        </option>
                    ))}
                </select>
            </div>
        </div>
    );
}

export default InputBox;