import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Bookmark, Check, Edit2, GripVertical, Star, Trash2, X } from 'lucide-react';
import { useState } from 'react';

const QuestionItem = ({ question, topicId, subtopicId, onUpdate, onDelete, onToggle }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    title: question.title,
    difficulty: question.difficulty,
    link: question.link || '',
    resource: question.resource || ''
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: question.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    onUpdate(topicId, subtopicId, question.id, editData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData({
      title: question.title,
      difficulty: question.difficulty,
      link: question.link || '',
      resource: question.resource || ''
    });
    setIsEditing(false);
  };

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

  // Determine if it's a TUF problem
  const isTUFProblem = () => {
    if (question.platform?.toLowerCase().includes('tuf') || 
        question.platform?.toLowerCase().includes('takeuforward')) {
      return true;
    }
    if (question.link?.toLowerCase().includes('takeuforward') || 
        question.link?.toLowerCase().includes('tuf')) {
      return true;
    }
    return false;
  };

  const getPlatformImage = () => {
    return isTUFProblem() ? '/images/tuf.png' : '/images/leetcode.png';
  };

  const getPlatformAlt = () => {
    return isTUFProblem() ? 'TakeUForward' : 'LeetCode';
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="flex items-center gap-1.5 sm:gap-3 px-2 sm:px-4 py-2 sm:py-3 bg-gray-50 dark:bg-[#1e1e1e] border-l-4 border-transparent hover:border-l-[#ff6b35] rounded-lg transition-all min-w-[420px] sm:min-w-0"
    >
      {/* Drag Handle */}
      <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing flex-shrink-0 hidden sm:block">
        <GripVertical className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 hover:text-gray-400" />
      </div>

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

      {/* Content */}
      {isEditing ? (
        <div className="flex-1 space-y-2 w-full">
          <input
            type="text"
            value={editData.title}
            onChange={(e) => setEditData({ ...editData, title: e.target.value })}
            className="input-field text-xs sm:text-sm w-full"
            placeholder="Question title"
          />
          <div className="flex flex-col sm:flex-row gap-2">
            <select
              value={editData.difficulty}
              onChange={(e) => setEditData({ ...editData, difficulty: e.target.value })}
              className="input-field text-xs sm:text-sm w-full sm:w-auto"
            >
              <option value="Easy">Easy</option>
              <option value="Medium">Medium</option>
              <option value="Hard">Hard</option>
            </select>
            <input
              type="url"
              value={editData.link}
              onChange={(e) => setEditData({ ...editData, link: e.target.value })}
              className="input-field text-xs sm:text-sm flex-1"
              placeholder="LeetCode link"
            />
            <input
              type="url"
              value={editData.resource}
              onChange={(e) => setEditData({ ...editData, resource: e.target.value })}
              className="input-field text-xs sm:text-sm flex-1"
              placeholder="YouTube link"
            />
          </div>
        </div>
      ) : (
        <>
          {/* Title - Fixed Width on Mobile for Alignment */}
          <div className="w-[180px] sm:flex-1 min-w-0">
            <span 
              className={`text-sm sm:text-base font-medium break-words line-clamp-2 sm:line-clamp-none ${
                question.completed 
                  ? 'line-through text-gray-400 dark:text-gray-500' 
                  : 'text-gray-900 dark:text-gray-100'
              }`}
            >
              {question.title}
            </span>
          </div>

          {/* Platform Icon (LeetCode/TUF) - Fixed Width */}
          <div className="w-5 sm:w-8 flex items-center justify-center flex-shrink-0">
            {question.link ? (
              <a
                href={question.link}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src={getPlatformImage()} 
                  alt={getPlatformAlt()} 
                  className="w-4 h-4 sm:w-5 sm:h-5 opacity-80 hover:opacity-100 transition-opacity"
                />
              </a>
            ) : (
              <div className="w-4 h-4 sm:w-5 sm:h-5"></div>
            )}
          </div>

          {/* Difficulty Badge - Fixed Width */}
          <div className="w-[70px] sm:w-24 flex items-center justify-center flex-shrink-0">
            <span className={`px-3 sm:px-4 py-0.5 sm:py-1 rounded-full text-xs sm:text-sm font-semibold whitespace-nowrap ${getDifficultyColor(question.difficulty)}`}>
              {question.difficulty}
            </span>
          </div>

          {/* YouTube Icon - Fixed Width */}
          <div className="w-5 sm:w-8 flex items-center justify-center flex-shrink-0">
            {question.resource ? (
              <a
                href={question.resource}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <img 
                  src="/images/youtube.png" 
                  alt="YouTube" 
                  className="w-4 h-4 sm:w-5 sm:h-5 opacity-80 hover:opacity-100 transition-opacity"
                />
              </a>
            ) : (
              <div className="w-4 h-4 sm:w-5 sm:h-5"></div>
            )}
          </div>

          {/* Tags - Fixed Width Container */}
          <div className="hidden lg:flex w-64 items-center flex-shrink-0">
            {question.tags && question.tags.length > 0 ? (
              <div className="flex flex-wrap gap-1.5">
                {question.tags.slice(0, 2).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2.5 py-1 bg-gray-200 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 text-xs font-medium rounded"
                  >
                    {tag}
                  </span>
                ))}
                {question.tags.length > 2 && (
                  <span className="px-2.5 py-1 bg-gray-200 dark:bg-gray-700/50 text-gray-700 dark:text-gray-300 text-xs font-medium rounded">
                    +{question.tags.length - 2}
                  </span>
                )}
              </div>
            ) : (
              <div></div>
            )}
          </div>

          {/* Star Icon - Fixed Width */}
          <div className="hidden md:flex w-10 items-center justify-center flex-shrink-0">
            <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded">
              <Star className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500 hover:text-[#ffc01e]" />
            </button>
          </div>

          {/* Bookmark Icon - Fixed Width */}
          <div className="hidden md:flex w-10 items-center justify-center flex-shrink-0">
            <button className="p-1.5 hover:bg-gray-200 dark:hover:bg-gray-800 rounded">
              <Bookmark className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400 dark:text-gray-500 hover:text-[#ff6b35]" />
            </button>
          </div>
        </>
      )}

      {/* Actions - Fixed Width */}
      <div className="flex items-center justify-end gap-1 sm:gap-1 flex-shrink-0">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="p-1.5 sm:p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20 rounded"
              title="Save"
            >
              <Check className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={handleCancel}
              className="p-1.5 sm:p-2 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
              title="Cancel"
            >
              <X className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1 sm:p-2 text-[#ff6b35] hover:bg-orange-100 dark:hover:bg-[#ff6b35]/10 rounded"
              title="Edit"
            >
              <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => onDelete(topicId, subtopicId, question.id)}
              className="p-1 sm:p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded"
              title="Delete"
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default QuestionItem;
