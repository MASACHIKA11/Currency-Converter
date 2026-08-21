import { useState, useEffect } from "react";

const currencyCache = {};

function useCurrencyInfo(currency) {
    const [data, setData] = useState({});

    useEffect(() => {
        if (!currency) return;
        const curr = currency.toLowerCase();

        if (currencyCache[curr]) {
            setData(currencyCache[curr]);
            return;
        }

        const primaryUrl = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${curr}.json`;
        const fallbackUrl = `https://latest.currency-api.pages.dev/v1/currencies/${curr}.json`;

        fetch(primaryUrl)
            .then((res) => {
                if (!res.ok) throw new Error("Primary API failed");
                return res.json();
            })
            .catch(() => fetch(fallbackUrl).then((res) => res.json()))
            .then((res) => {
                if (res && res[curr]) {
                    currencyCache[curr] = res[curr];
                    setData(res[curr]);
                }
            })
            .catch((err) => console.error("Error fetching currency rates:", err));
    }, [currency]);

    return data;
}

export default useCurrencyInfo;