import { Check, ExternalLink, Youtube } from 'lucide-react';

const SearchResultItem = ({ question, topicId, subtopicId, onToggle }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty?.toLowerCase()) {
      case 'easy':
        return 'bg-[#00b8a3] text-white';
      case 'medium':
        return 'bg-[#ffc01e] text-[#1e1e1e]';
      case 'hard':
        return 'bg-[#ff375f] text-white';
      default:
        return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr_auto_auto] items-start sm:items-center gap-2 sm:gap-4 px-3 sm:px-4 py-3 bg-white dark:bg-[#1a1a1a] border border-gray-200 dark:border-gray-800 hover:border-[#ff6b35] dark:hover:border-[#ff6b35] rounded-lg transition-all">
      {/* Mobile Layout - Stacked */}
      <div className="flex items-center gap-3 sm:contents">
        {/* Checkbox */}
        <button
          onClick={() => onToggle(topicId, subtopicId, question.id)}
          className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0 ${
            question.completed 
              ? 'bg-[#00b8a3] border-[#00b8a3]' 
              : 'border-gray-600 hover:border-[#ff6b35]'
          }`}
        >
          {question.completed && <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />}
        </button>

        {/* Title */}
        <div className="min-w-0 flex-1 sm:flex-initial">
          <span 
            className={`text-sm sm:text-base font-medium break-words ${
              question.completed 
                ? 'line-through text-gray-400 dark:text-gray-500' 
                : 'text-gray-900 dark:text-gray-100'
            }`}
          >
            {question.title}
          </span>
        </div>
      </div>

      {/* Difficulty Badge */}
      <div className="w-auto sm:w-20 flex justify-start sm:justify-center order-3 sm:order-none">
        <span className={`px-2 sm:px-3 py-0.5 sm:py-1 rounded-full text-xs font-medium whitespace-nowrap ${getDifficultyColor(question.difficulty)}`}>
          {question.difficulty}
        </span>
      </div>

      {/* Action Buttons */}
      <div className="flex items-center gap-1 sm:gap-2 w-auto sm:w-20 justify-start sm:justify-end order-2 sm:order-none ml-8 sm:ml-0">
        {question.link && (
          <a
            href={question.link}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 sm:p-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded transition-colors"
            title="Open Problem"
          >
            <ExternalLink className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        )}
        {question.resource && (
          <a
            href={question.resource}
            target="_blank"
            rel="noopener noreferrer"
            className="p-1.5 sm:p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded transition-colors"
            title="Watch Solution"
          >
            <Youtube className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
          </a>
        )}
      </div>
    </div>
  );
};

export default SearchResultItem;
