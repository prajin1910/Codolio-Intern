import { SortableContext, useSortable, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { Check, ChevronDown, ChevronRight, Edit2, GripVertical, Plus, Trash2, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import Subtopic from './Subtopic';

const Topic = ({ 
  topic, 
  statusFilter,
  difficultyFilter,
  onUpdate, 
  onDelete, 
  onAddSubtopic,
  onUpdateSubtopic,
  onDeleteSubtopic,
  onReorderSubtopics,
  onAddQuestion,
  onUpdateQuestion,
  onDeleteQuestion,
  onToggleQuestion,
  onReorderQuestions
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(topic.name);
  const [isCollapsed, setIsCollapsed] = useState(true);
  const [showAddSubtopic, setShowAddSubtopic] = useState(false);
  const [newSubtopic, setNewSubtopic] = useState('');
  const topicRef = useRef(null);

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: topic.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const handleSave = () => {
    if (name.trim()) {
      onUpdate(topic.id, name);
      setIsEditing(false);
    }
  };

  const handleAddSubtopic = () => {
    if (newSubtopic.trim()) {
      onAddSubtopic(topic.id, newSubtopic);
      setNewSubtopic('');
      setShowAddSubtopic(false);
    }
  };

  // Auto-scroll to topic when expanded
  useEffect(() => {
    if (!isCollapsed && topicRef.current) {
      setTimeout(() => {
        topicRef.current?.scrollIntoView({ 
          behavior: 'smooth', 
          block: 'start',
          inline: 'nearest'
        });
      }, 100);
    }
  }, [isCollapsed]);

  // Calculate totals from all subtopics
  const totalQuestions = topic.subtopics?.reduce((sum, subtopic) => 
    sum + (subtopic.questions?.length || 0), 0) || 0;
  const completedQuestions = topic.subtopics?.reduce((sum, subtopic) => 
    sum + (subtopic.questions?.filter(q => q.completed).length || 0), 0) || 0;

  // Check if any subtopic has questions matching the filter
  const hasVisibleQuestions = topic.subtopics?.some(subtopic => {
    return subtopic.questions?.some(question => {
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
  });

  // Hide topic if no visible questions match the filter
  if (!hasVisibleQuestions && (statusFilter !== 'all' || difficultyFilter !== 'all')) {
    return null;
  }

  return (
    <div ref={topicRef} style={style} className="bg-white dark:bg-[#1a1a1a] rounded-lg border border-gray-200 dark:border-gray-800 p-2 sm:p-3 md:p-4">
      {/* Topic Header */}
      <div ref={setNodeRef} className="flex items-center gap-2 sm:gap-3">
        <div {...attributes} {...listeners} className="cursor-grab active:cursor-grabbing hidden sm:block">
          <GripVertical className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
        </div>

        {isEditing ? (
          <>
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
            >
              {isCollapsed ? (
                <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
              )}
            </button>
            <div className="flex-1 flex items-center gap-1 sm:gap-2">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="input-field text-base sm:text-lg font-semibold"
                placeholder="Topic name"
                autoFocus
              />
              <button onClick={handleSave} className="p-1.5 sm:p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20 rounded">
                <Check className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
              <button 
                onClick={() => {
                  setName(topic.name);
                  setIsEditing(false);
                }} 
                className="p-1.5 sm:p-2 text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-800 rounded"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6" />
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Clickable area for expand/collapse */}
            <div 
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="flex-1 flex items-center gap-2 sm:gap-3 cursor-pointer hover:opacity-80 transition-opacity min-w-0"
            >
              <button
                className="p-1 hover:bg-gray-200 dark:hover:bg-gray-800 rounded flex-shrink-0"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                ) : (
                  <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6 text-gray-400" />
                )}
              </button>
              <h2 className="flex-1 text-base sm:text-lg font-bold text-gray-900 dark:text-white truncate">
                {topic.name}
                <span className="ml-2 sm:ml-3 text-sm sm:text-base font-normal text-gray-500 dark:text-gray-400">
                  {completedQuestions}/{totalQuestions}
                </span>
              </h2>
            </div>

            {/* Action buttons - not part of clickable area */}
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 sm:p-2 text-[#ff6b35] hover:bg-orange-100 dark:hover:bg-[#ff6b35]/10 rounded flex-shrink-0"
            >
              <Edit2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => onDelete(topic.id)}
              className="p-1.5 sm:p-2 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/20 rounded flex-shrink-0"
            >
              <Trash2 className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
            <button
              onClick={() => setShowAddSubtopic(true)}
              className="p-1.5 sm:p-2 text-green-600 hover:bg-green-100 dark:hover:bg-green-900/20 rounded flex-shrink-0"
              title="Add Subtopic"
            >
              <Plus className="w-4 h-4 sm:w-5 sm:h-5" />
            </button>
          </>
        )}
      </div>

      {!isCollapsed && (
        <>
          {/* Add Subtopic Form */}
          {showAddSubtopic && (
            <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 border border-gray-200 dark:border-gray-700 space-y-3">
              <input
                type="text"
                value={newSubtopic}
                onChange={(e) => setNewSubtopic(e.target.value)}
                placeholder="Subtopic name"
                className="input-field w-full"
                autoFocus
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleAddSubtopic();
                  if (e.key === 'Escape') {
                    setShowAddSubtopic(false);
                    setNewSubtopic('');
                  }
                }}
              />
              <div className="flex gap-2">
                <button
                  onClick={handleAddSubtopic}
                  className="btn-primary px-4 py-2"
                >
                  Add Subtopic
                </button>
                <button
                  onClick={() => {
                    setShowAddSubtopic(false);
                    setNewSubtopic('');
                  }}
                  className="btn-secondary px-4 py-2"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {/* Subtopics List */}
          <div className="space-y-2 mt-3">
            <SortableContext 
              items={topic.subtopics?.map(s => s.id) || []} 
              strategy={verticalListSortingStrategy}
            >
              {topic.subtopics?.map((subtopic) => (
                <Subtopic
                  key={subtopic.id}
                  subtopic={subtopic}
                  topicId={topic.id}
                  statusFilter={statusFilter}
                  difficultyFilter={difficultyFilter}
                  onUpdate={onUpdateSubtopic}
                  onDelete={onDeleteSubtopic}
                  onAddQuestion={onAddQuestion}
                  onUpdateQuestion={onUpdateQuestion}
                  onDeleteQuestion={onDeleteQuestion}
                  onToggleQuestion={onToggleQuestion}
                  onReorderQuestions={onReorderQuestions}
                />
              ))}
            </SortableContext>
            {topic.subtopics?.length === 0 && !showAddSubtopic && (
              <p className="text-gray-400 dark:text-gray-500 text-center py-8">
                No subtopics yet. Click "+" to add a subtopic.
              </p>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default Topic;
