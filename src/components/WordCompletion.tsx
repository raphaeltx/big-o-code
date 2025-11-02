import { useState } from "react";
import WordCompletionService from "../service/word-completion.service";

function WordCompletion() {
  const [inputValue, setInputValue] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setInputValue(value);

    if (value.trim() === "") {
      setSuggestions([]);
      return;
    }

    const filteredSuggestions = WordCompletionService.filterWords(value);
    setSuggestions(filteredSuggestions);
  };

  const handleSuggestionClick = (suggestion: string) => {
    setInputValue(suggestion);
    setSuggestions([]);
  };

  return (
    <div className="text-white-900">
      <h2 className="mb-5 text-left">Word Completion:</h2>

      <div className="relative w-full">
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Start typing to find words..."
          className="w-full h-8 px-2 py-3 text-white-700 bg-gray border-1 border-gray-300 rounded-sm shadow-lg transition-all duration-200 ease-in-out placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
        />

        {suggestions.length > 0 && (
          <div className="w-full absolute text-left top-full left-0 right-0 bg-gray rounded-b-sm shadow-lg max-h-60 overflow-y-auto z-10 scrollbar-thin scrollbar-thumb-rounded scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {suggestions.map((suggestion, index) => (
              <div
                key={index}
                className="px-2 py-2 text-white-700 hover:bg-purple-500 hover:font-bold cursor-pointer transition-colors duration-150 border-gray-100 last:border-b-0 last:rounded-b-sm"
                onClick={() => handleSuggestionClick(suggestion)}
              >
                {suggestion}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default WordCompletion;
