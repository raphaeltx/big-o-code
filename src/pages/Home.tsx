import { useState } from "react";
import WordCompletion from "../components/WordCompletion";

interface AlgorithmTab {
  title: string;
  index: number;
  active: boolean;
}

const INITIAL_ALGORITHM_TABS: AlgorithmTab[] = [
  { title: "O(1)", index: 0, active: false },
  { title: "O(n)", index: 1, active: false },
  { title: "O(log n)", index: 2, active: false },
  { title: "O(n log n)", index: 3, active: false },
  { title: "O(n^2)", index: 4, active: false },
];

const NO_ALGORITHM_SELECTED = -1;
const LOGARITHMIC_ALGORITHM_INDEX = 2;

function Home() {
  const [algorithmTabs, setAlgorithmTabs] = useState<AlgorithmTab[]>(
    INITIAL_ALGORITHM_TABS
  );
  const [selectedAlgorithm, setSelectedAlgorithm] = useState<number>(
    NO_ALGORITHM_SELECTED
  );

  const handleTabClick = (index: number) => {
    const updatedTabs = algorithmTabs.map((tab) => ({
      ...tab,
      active: tab.index === index,
    }));
    setAlgorithmTabs(updatedTabs);
    setSelectedAlgorithm(index);
  };

  const renderAlgorithmContent = () => {
    if (selectedAlgorithm === LOGARITHMIC_ALGORITHM_INDEX) {
      return <WordCompletion />;
    }

    if (selectedAlgorithm === NO_ALGORITHM_SELECTED) {
      return <p className="text-center">Please select an algorithm.</p>;
    }

    return <p className="text-center">Not implemented.</p>;
  };

  return (
    <div className="h-screen p-3 w-full">
      <h1 className="text-3xl font-bold mb-7 text-center">
        Big O Notation Practice App
      </h1>

      <div className="flex gap-3 mb-7 justify-center w-full">
        {algorithmTabs.map((item, index) => (
          <button
            key={index}
            className={`px-3 py-1.5 text-sm font-medium rounded-sm border transition-all duration-200
              ${
                item.active
                  ? "bg-indigo-500 text-white border-indigo-600 shadow-md"
                  : "bg-gray-700 border-gray-700 text-gray-500 hover:text-gray-600 hover:cursor-pointer hover:bg-gray-500 hover:border-gray-500"
              }
            `}
            onClick={() => handleTabClick(item.index)}
          >
            {item.title}
          </button>
        ))}
      </div>

      {renderAlgorithmContent()}
    </div>
  );
}

export default Home;
