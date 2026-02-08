import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, ChevronDown, ChevronRight, Edit2, GripVertical, Plus, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import QuestionItem from './QuestionItem';

const Subtopic = ({ 
  subtopic, 
  topicId, 
  statusFilter,
  difficultyFilter,
  onUpdate, 
  onDelete, 
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
  onToggleQuestion,
  onReorderQuestions
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(subtopic.name);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [showAddQuestion, setShowAddQuestion] = useState(false);
  const [newQuestion, setNewQuestion] = useState({
    title: '',
    difficulty: 'Medium',
    link: '',
    resource: ''
  });

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: subtopic.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    if (name.trim()) {
      onUpdate(topicId, subtopic.id, name);
      setIsEditing(false);
    }
  };

  const handleAddQuestion = () => {
    if (newQuestion.title.trim()) {
      onAddQuestion(topicId, subtopic.id, newQuestion);
      setNewQuestion({ title: '', difficulty: 'Medium', link: '', resource: '' });
      setShowAddQuestion(false);
    }
  };

  const completedQuestions = subtopic.questions.filter(q => q.completed).length;

  // Apply filters
  const filteredQuestions = subtopic.questions.filter(question => {
    // Status filter
    if (statusFilter === 'solved' && !question.completed) return false;
    if (statusFilter === 'unsolved' && question.completed) return false;
    
    // Difficulty filter
    if (difficultyFilter !== 'all' && 
        question.difficulty?.toLowerCase() !== difficultyFilter.toLowerCase()) {
      return false;
    }
    
    return true;
  });

  // Hide subtopic if all questions are filtered out
  if (filteredQuestions.length === 0 && (statusFilter !== 'all' || difficultyFilter !== 'all')) {
    return null;
  }

  return (
    <div ref={setNodeRef} style={style} className="bg-transparent ml-4 sm:ml-6 md:ml-8">
      {/* Subtopic Header */}
      <div className="flex items-center gap-1 sm:gap-2 mb-1 sm:mb-2 px-1 sm:px-2 py-1 sm:py-1.5 hover:bg-gray-100 dark:hover:bg-gray-800/30 rounded">
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing hidden sm:block">
          <GripVertical className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
        </div>

        {isEditing ? (
          <>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded"
            >
              {isCollapsed ? (
                <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
              )}
            </button>
            <div className="flex-1 flex items-center gap-1 sm:gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field text-sm sm:text-base font-medium"
                placeholder="Subtopic name"
                autoFocus
              />
              <button onClick={handleSave} className="p-1.5 sm:p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20 rounded">
                <Check className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
              <button 
                onClick={() => {
                  setName(subtopic.name);
                  setIsEditing(false);
                }} 
                className="p-1.5 sm:p-2 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
              >
                <X className="w-4 h-4 sm:w-5 sm:h-5" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Clickable area for expand/collapse */}
            <div 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="flex-1 flex items-center gap-1 sm:gap-2 cursor-pointer hover:opacity-80 transition-opacity min-w-0"
            >
              <button
                className="p-0.5 sm:p-1 hover:bg-gray-200 dark:hover:bg-gray-700 rounded flex-shrink-0"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                ) : (
                  <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                )}
              </button>
              <h3 className="flex-1 text-sm sm:text-base font-medium text-gray-900 dark:text-gray-200 truncate">
                {subtopic.name}
                <span className="ml-2 sm:ml-3 text-xs sm:text-sm font-normal text-gray-500 dark:text-gray-500">
                  {completedQuestions}/{subtopic.questions.length}
                </span>
              </h3>
            </div>

            {/* Action buttons - not part of clickable area */}
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 sm:p-2 text-[#ff6b35] hover:bg-orange-100 dark:hover:bg-[#ff6b35]/10 rounded flex-shrink-0"
            >
              <Edit2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => onDelete(topicId, subtopic.id)}
              className="p-1.5 sm:p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded flex-shrink-0"
            >
              <Trash2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
            <button
              onClick={() => setShowAddQuestion(true)}
              className="p-1.5 sm:p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20 rounded flex-shrink-0"
              title="Add Question"
            >
              <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          </>
        )}
      </div>

      {!isCollapsed && (
        <>
          {/* Add Question Form */}
          {showAddQuestion && (
            <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-2 sm:p-3 mb-2 sm:mb-3 border border-gray-200 dark:border-gray-700 space-y-2">
              <input
                type="text"
                value={newQuestion.title}
                onChange={(e) => setNewQuestion({ ...newQuestion, title: e.target.value })}
                placeholder="Question title"
                className="input-field text-xs sm:text-sm w-full"
                autoFocus
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <select
                  value={newQuestion.difficulty}
                  onChange={(e) => setNewQuestion({ ...newQuestion, difficulty: e.target.value })}
                  className="input-field text-xs sm:text-sm w-full sm:min-w-[120px] sm:w-auto"
                >
                  <option value="Easy">Easy</option>
                  <option value="Medium">Medium</option>
                  <option value="Hard">Hard</option>
                </select>
                <input
                  type="text"
                  value={newQuestion.link}
                  onChange={(e) => setNewQuestion({ ...newQuestion, link: e.target.value })}
                  placeholder="Problem URL (optional)"
                  className="input-field text-xs sm:text-sm flex-1"
                />
              </div>
              <input
                type="text"
                value={newQuestion.resource}
                onChange={(e) => setNewQuestion({ ...newQuestion, resource: e.target.value })}
                placeholder="Reference Video (Optional)"
                className="input-field text-xs sm:text-sm w-full"
              />
              <div className="flex flex-col sm:flex-row gap-2">
                <button onClick={handleAddQuestion} className="btn-primary px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base">
                  Add Question
                </button>
                <button
                  onClick={() => {
                    setShowAddQuestion(false);
                    setNewQuestion({ title: '', difficulty: 'Medium', link: '', resource: '' });
                  }}
                  className="btn-secondary px-3 sm:px-4 py-1.5 sm:py-2 text-sm sm:text-base"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Questions List */}
          <div className="space-y-1 sm:space-y-2">
            {/* Mobile: Enable horizontal scrolling */}
            <div className="-mx-1 sm:mx-0">
              <div className="overflow-x-auto sm:overflow-x-visible">
                <div className="min-w-max sm:min-w-0">
            <SortableContext 
              items={filteredQuestions.map(q => q.id)} 
              strategy={verticalListSortingStrategy}
            >
              {filteredQuestions.map((question) => (
                <QuestionItem
                  key={question.id}
                  question={question}
                  topicId={topicId}
                  subtopicId={subtopic.id}
                  onUpdate={onUpdateQuestion}
                  onDelete={onDeleteQuestion}
                  onToggle={onToggleQuestion}
                />
              ))}
            </SortableContext>
                </div>
              </div>
            </div>
            {filteredQuestions.length === 0 && !showAddQuestion && (
              <p className="text-gray-400 dark:text-gray-500 text-center py-4 text-sm">
                {subtopic.questions.length === 0 
                  ? "No questions yet. Click '+' to add a question."
                  : "No questions match the current filters."
                }
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Subtopic;
