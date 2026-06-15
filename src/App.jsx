import { AnimatedHeadline, InputBox, RippleButton } from "./components";
import useCurrencyInfo from "./hooks/useCurrencyInfo";
import BackgroundImage from "./assets/Background.jpg";
import { useState } from "react";

function App() {
  const [amount, setAmount] = useState(0);
  const [from, setFrom] = useState("usd");
  const [to, setTo] = useState("inr");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);

  const options = Object.keys(currencyInfo);

  const swap = () => {
    setFrom(to);
    setTo(from);
    setConvertedAmount(amount);
    setAmount(convertedAmount);
  };

  const convert = () => {
    setConvertedAmount(amount * currencyInfo[to]);
  };

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('${BackgroundImage}')`,
      }}
    >
      <div className="absolute top-20 w-full flex justify-center">
        <AnimatedHeadline word1="Currency" word2="Converter." />
      </div>
      <div className="w-full">
        <div className="w-full max-w-md mx-auto p-5 rounded-xl bg-white/10 backdrop-blur-[3.4px] shadow-[0_4px_30px_rgba(0,0,0,0.1)] border border-white/10">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-1">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setAmount(currency)}
                selectCurrency={from}
                onAmountChange={(amount) => setAmount(amount)}
              />
            </div>
            <div className="relative w-full h-0.5">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-md bg-blue-600 text-white px-2 py-0.5"
                onClick={swap}
              >
                swap
              </button>
            </div>
            <div className="w-full mt-1 mb-4">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={options}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisable
              />
            </div>
            <RippleButton type="submit" className="w-full mt-2">
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </RippleButton>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
