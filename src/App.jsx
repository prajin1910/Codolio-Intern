import {
  closestCenter,
  DndContext,
  DragOverlay,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable';
import { ArrowUp, FileText, Moon, Plus, Search, Shuffle, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import CustomDropdown from './components/CustomDropdown';
import SearchResultItem from './components/SearchResultItem';
import Topic from './components/Topic';
import useSheetStore from './store/useSheetStore';

function App() {
  console.log('✅ App component rendering...');
  
  const [activeId, setActiveId] = useState(null);
  const [showAddTopic, setShowAddTopic] = useState(false);
  const [newTopicName, setNewTopicName] = useState('');
  const [statusFilter, setStatusFilter] = useState('all'); // 'all', 'solved', 'unsolved'
  const [difficultyFilter, setDifficultyFilter] = useState('all'); // 'all', 'easy', 'medium', 'hard'
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [randomProblem, setRandomProblem] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [showFullDescription, setShowFullDescription] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('theme');
    if (saved) return saved === 'dark';
    return false; // Default to light mode
  });
  const {
    sheet,
    sheetInfo,
    loading,
    error,
    loadSheetFromAPI,
    resetToInitialData,
    addTopic,
    updateTopic,
    deleteTopic,
    reorderTopics,
    addSubtopic,
    updateSubtopic,
    deleteSubtopic,
    reorderSubtopics,
    addQuestion,
    updateQuestion,
    deleteQuestion,
    toggleQuestionCompleted,
    reorderQuestions,
    loadSheet,
  } = useSheetStore();

  // Load data from API on mount
  useEffect(() => {
    loadSheetFromAPI();
  }, [loadSheetFromAPI]);

  // Handle theme changes
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  }, [isDarkMode]);

  // Handle scroll to show/hide scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  console.log('📊 Sheet data:', sheet);
  console.log('📋 Topics count:', sheet?.topics?.length);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    })
  );

  useEffect(() => {
    // Optional: Load data from API on mount
    // fetchSheetData();
  }, []);

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;
    
    if (!over || active.id === over.id) {
      setActiveId(null);
      return;
    }

    // Determine what type of item is being dragged and handle accordingly
    const activeItem = findItemById(active.id);
    const overItem = findItemById(over.id);

    if (!activeItem || !overItem) {
      setActiveId(null);
      return;
    }

    // Handle topic reordering
    if (activeItem.type === 'topic' && overItem.type === 'topic') {
      const oldIndex = sheet.topics.findIndex(t => t.id === active.id);
      const newIndex = sheet.topics.findIndex(t => t.id === over.id);
      reorderTopics(oldIndex, newIndex);
    }

    // Handle subtopic reordering
    if (activeItem.type === 'subtopic' && overItem.type === 'subtopic' && 
        activeItem.topicId === overItem.topicId) {
      const topic = sheet.topics.find(t => t.id === activeItem.topicId);
      const oldIndex = topic?.subtopics.findIndex(s => s.id === active.id);
      const newIndex = topic?.subtopics.findIndex(s => s.id === over.id);
      if (oldIndex !== undefined && newIndex !== undefined) {
        reorderSubtopics(activeItem.topicId, oldIndex, newIndex);
      }
    }

    // Handle question reordering (questions are in subtopics)
    if (activeItem.type === 'question' && overItem.type === 'question' && 
        activeItem.topicId === overItem.topicId && 
        activeItem.subtopicId === overItem.subtopicId) {
      const topic = sheet.topics.find(t => t.id === activeItem.topicId);
      const subtopic = topic?.subtopics?.find(s => s.id === activeItem.subtopicId);
      const oldIndex = subtopic?.questions.findIndex(q => q.id === active.id);
      const newIndex = subtopic?.questions.findIndex(q => q.id === over.id);
      if (oldIndex !== undefined && newIndex !== undefined) {
        reorderQuestions(activeItem.topicId, activeItem.subtopicId, oldIndex, newIndex);
      }
    }

    setActiveId(null);
  };

  const findItemById = (id) => {
    // Check if it's a topic
    const topic = sheet.topics.find(t => t.id === id);
    if (topic) return { type: 'topic', item: topic };

    // Check if it's a subtopic
    for (const topic of sheet.topics) {
      const subtopic = topic.subtopics?.find(s => s.id === id);
      if (subtopic) {
        return { 
          type: 'subtopic', 
          item: subtopic, 
          topicId: topic.id 
        };
      }
    }

    // Check if it's a question (in subtopics)
    for (const topic of sheet.topics) {
      for (const subtopic of topic.subtopics || []) {
        const question = subtopic.questions?.find(q => q.id === id);
        if (question) {
          return { 
            type: 'question', 
            item: question, 
            topicId: topic.id,
            subtopicId: subtopic.id
          };
        }
      }
    }

    return null;
  };

  const handleAddTopic = () => {
    if (newTopicName.trim()) {
      addTopic(newTopicName);
      setNewTopicName('');
      setShowAddTopic(false);
    }
  };

  const exportData = () => {
    const dataStr = JSON.stringify(sheet, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'question-sheet.json';
    link.click();
  };

  const importData = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = JSON.parse(e.target.result);
          loadSheet(data);
        } catch (error) {
          alert('Error importing data: Invalid JSON file');
        }
      };
      reader.readAsText(file);
    }
  };

  // Get all questions from all topics/subtopics
  const allQuestions = sheet.topics.reduce((acc, topic) => {
    topic.subtopics?.forEach(subtopic => {
      subtopic.questions?.forEach(question => {
        acc.push({ ...question, topicId: topic.id, subtopicId: subtopic.id });
      });
    });
    return acc;
  }, []);

  // Calculate statistics
  const totalQuestions = allQuestions.length;
  const completedQuestions = allQuestions.filter(q => q.completed).length;
  
  const easyTotal = allQuestions.filter(q => q.difficulty?.toLowerCase() === 'easy').length;
  const easyCompleted = allQuestions.filter(q => q.difficulty?.toLowerCase() === 'easy' && q.completed).length;
  
  const mediumTotal = allQuestions.filter(q => q.difficulty?.toLowerCase() === 'medium').length;
  const mediumCompleted = allQuestions.filter(q => q.difficulty?.toLowerCase() === 'medium' && q.completed).length;
  
  const hardTotal = allQuestions.filter(q => q.difficulty?.toLowerCase() === 'hard').length;
  const hardCompleted = allQuestions.filter(q => q.difficulty?.toLowerCase() === 'hard' && q.completed).length;

  // Random problem function
  const handleRandomProblem = () => {
    const unsolvedQuestions = allQuestions.filter(q => !q.completed);
    if (unsolvedQuestions.length === 0) {
      alert('🎉 Congratulations! You have solved all questions!');
      return;
    }
    const randomQuestion = unsolvedQuestions[Math.floor(Math.random() * unsolvedQuestions.length)];
    setRandomProblem(randomQuestion);
  };

  const handleGoToRandomProblem = () => {
    if (randomProblem?.link) {
      window.open(randomProblem.link, '_blank');
    }
    setRandomProblem(null);
  };

  // Filter questions based on search query
  const searchResults = searchQuery.trim() ? allQuestions.filter(question => {
    const matchesSearch = question.title?.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === 'all' || 
      (statusFilter === 'solved' && question.completed) ||
      (statusFilter === 'unsolved' && !question.completed);
    const matchesDifficulty = difficultyFilter === 'all' || 
      question.difficulty?.toLowerCase() === difficultyFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesDifficulty;
  }) : [];

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-[#0a0a0a] transition-colors duration-200 py-3 px-3 sm:py-4 sm:px-4 md:py-6 md:px-6">
      <div className="max-w-7xl mx-auto">
        {/* Loading State */}
        {loading && (
          <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-lg p-12 text-center">
            <div className="inline-block animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-orange-500 mb-4"></div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Loading Striver SDE Sheet...</h2>
            <p className="text-gray-600 dark:text-gray-400">Fetching questions from the server</p>
          </div>
        )}

        {/* Error State */}
        {error && (
          <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-lg p-12 text-center">
            <div className="text-red-500 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Failed to Load Sheet</h2>
            <p className="text-gray-600 dark:text-gray-400 mb-6">{error}</p>
            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => loadSheetFromAPI()} 
                className="btn-primary"
              >
                Try Again
              </button>
              <button 
                onClick={resetToInitialData} 
                className="btn-secondary"
              >
                Use Sample Data
              </button>
            </div>
          </div>
        )}

        {/* Main Content - Only show when not loading and no error */}
        {!loading && !error && (
          <>
            {/* Header */}
            <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-3 sm:p-4 md:p-6 mb-3 sm:mb-4 md:mb-6">
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
                  <img src="/images/codolio.png" alt="Codolio" className="w-8 h-8 sm:w-10 sm:h-10 flex-shrink-0" />
                  <h1 className="text-lg sm:text-2xl md:text-3xl font-bold text-gray-900 dark:text-white truncate">
                    {sheetInfo?.name || sheet.title}
                  </h1>
                </div>
                <button
                  onClick={() => setIsDarkMode(!isDarkMode)}
                  className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg"
                  title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
                >
                  {isDarkMode ? <Sun className="w-5 h-5 text-gray-600 dark:text-gray-400" /> : <Moon className="w-5 h-5 text-gray-600 dark:text-gray-400" />}
                </button>
              </div>
              
              <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-2 sm:mb-3">
                <div className={`${!showFullDescription ? 'line-clamp-2 sm:line-clamp-none' : ''}`}>
                  {sheetInfo?.description || sheet.description}
                </div>
                <button
                  onClick={() => setShowFullDescription(!showFullDescription)}
                  className="sm:hidden text-orange-500 hover:text-orange-600 font-medium mt-1 text-xs"
                >
                  {showFullDescription ? 'Show Less' : 'Read More'}
                </button>
              </div>
          
          {/* Overall Progress */}
          <div className="bg-gray-100 dark:bg-[#1e1e1e] rounded-lg p-3 sm:p-4 mb-3 sm:mb-4">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-0">
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="bg-gray-200 dark:bg-gray-800 rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center flex-shrink-0">
                  <span className="text-gray-900 dark:text-white font-bold text-sm sm:text-base">
                    {totalQuestions ? Math.round((completedQuestions / totalQuestions) * 100) : 0}%
                  </span>
                </div>
                <div>
                  <div className="text-gray-900 dark:text-white font-semibold text-sm sm:text-base">Overall Progress</div>
                  <div className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">{completedQuestions}/{totalQuestions}</div>
                </div>
              </div>
              <div className="flex gap-3 sm:gap-4 md:gap-6 w-full sm:w-auto">
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#00b8a3]"></span>
                  <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Easy</span>
                  <span className="text-gray-900 dark:text-white font-semibold text-xs sm:text-base">{easyCompleted}/{easyTotal}</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#ffc01e]"></span>
                  <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Medium</span>
                  <span className="text-gray-900 dark:text-white font-semibold text-xs sm:text-base">{mediumCompleted}/{mediumTotal}</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-[#ff375f]"></span>
                  <span className="text-gray-600 dark:text-gray-400 text-xs sm:text-sm">Hard</span>
                  <span className="text-gray-900 dark:text-white font-semibold text-xs sm:text-base">{hardCompleted}/{hardTotal}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="bg-gray-100 dark:bg-[#1e1e1e] rounded-lg p-3 sm:p-4">
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 sm:gap-3">
              <CustomDropdown 
                label="Status:"
                value={statusFilter}
                onChange={setStatusFilter}
                options={[
                  { value: 'all', label: 'All problems' },
                  { value: 'solved', label: 'Solved' },
                  { value: 'unsolved', label: 'Unsolved' }
                ]}
                placeholder="Select Status"
              />

              <CustomDropdown 
                label="Difficulty:"
                value={difficultyFilter}
                onChange={setDifficultyFilter}
                options={[
                  { value: 'all', label: 'All' },
                  { value: 'easy', label: 'Easy' },
                  { value: 'medium', label: 'Medium' },
                  { value: 'hard', label: 'Hard' }
                ]}
                placeholder="Select Difficulty"
              />

              <div className="flex items-center gap-2 sm:ml-auto">
                {/* Search Input with sliding effect */}
                <div className={`relative overflow-hidden transition-all duration-300 ease-in-out ${showSearch ? 'w-full sm:w-64' : 'w-0'}`}>
                  {showSearch && (
                    <div className="relative w-full sm:w-64">
                      <input
                        type="text"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        placeholder="Search problems..."
                        className="w-full bg-white dark:bg-gray-800 text-gray-900 dark:text-white border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2 pl-10 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 transition-all"
                        autoFocus
                      />
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
                      {searchQuery && (
                        <button
                          onClick={() => setSearchQuery('')}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  )}
                </div>

                <button
                  onClick={() => setShowSearch(!showSearch)}
                  className={`inline-flex items-center justify-center p-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white rounded-lg border border-gray-300 dark:border-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500/20 ${showSearch ? 'bg-orange-50 dark:bg-orange-900/20 border-orange-500 text-orange-600 dark:text-orange-400' : ''}`}
                  title="Search Problems"
                >
                  <Search className="h-4 w-4" />
                </button>

                <button 
                  onClick={handleRandomProblem}
                  className="inline-flex items-center justify-center gap-2 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium border border-gray-300 dark:border-gray-700 transition-all focus:outline-none focus:ring-2 focus:ring-orange-500/20 whitespace-nowrap"
                >
                  <Shuffle className="h-3 w-3 sm:h-4 sm:w-4" />
                  <span className="hidden sm:inline">Random Problem</span>
                  <span className="sm:hidden">Random</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Add Topic Button */}
        {!searchQuery.trim() && (
          <div className="mb-4">
            {!showAddTopic ? (
              <button
                onClick={() => setShowAddTopic(true)}
                className="btn-primary py-2 sm:py-2.5 px-4 sm:px-5 text-sm sm:text-base"
              >
                <Plus className="w-4 h-4 sm:w-5 sm:h-5 inline mr-1 sm:mr-2" />
                Add New Topic
              </button>
            ) : (
              <div className="bg-white dark:bg-[#1a1a1a] p-3 sm:p-4 rounded-lg shadow-sm border border-gray-300 dark:border-gray-700 space-y-2 sm:space-y-3 w-full sm:max-w-2xl">
                <input
                  type="text"
                  value={newTopicName}
                  onChange={(e) => setNewTopicName(e.target.value)}
                  className="input-field text-base sm:text-lg w-full"
                  placeholder="Topic name (e.g., Arrays, Linked List, Trees)"
                  autoFocus
                />
                <div className="flex gap-3">
                  <button onClick={handleAddTopic} className="btn-primary">
                    Add Topic
                  </button>
                  <button 
                    onClick={() => {
                      setShowAddTopic(false);
                      setNewTopicName('');
                    }} 
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Search Results View */}
        {searchQuery.trim() ? (
          <div className="space-y-3 sm:space-y-4">
            <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400">
              Showing {searchResults.length} result{searchResults.length !== 1 ? 's' : ''} for "{searchQuery}"
            </div>

            {searchResults.length > 0 ? (
              <div className="space-y-2">
                {searchResults.map((question) => (
                  <SearchResultItem
                    key={question.id}
                    question={question}
                    topicId={question.topicId}
                    subtopicId={question.subtopicId}
                    onToggle={toggleQuestionCompleted}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-12 text-center">
                <Search className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No problems found</h3>
                <p className="text-gray-500 dark:text-gray-400">Try a different search query.</p>
              </div>
            )}
          </div>
        ) : (
          <>
        {/* Topics List with Drag and Drop */}
        <DndContext
          sensors={sensors}
          collisionDetection={closestCenter}
          onDragStart={handleDragStart}
          onDragEnd={handleDragEnd}
        >
          <SortableContext
            items={sheet.topics.map(t => t.id)}
            strategy={verticalListSortingStrategy}
          >
            <div className="space-y-2 sm:space-y-3">
              {sheet.topics.map((topic) => (
                <Topic
                  key={topic.id}
                  topic={topic}
                  statusFilter={statusFilter}
                  difficultyFilter={difficultyFilter}
                  onUpdate={updateTopic}
                  onDelete={deleteTopic}
                  onAddSubtopic={addSubtopic}
                  onUpdateSubtopic={updateSubtopic}
                  onDeleteSubtopic={deleteSubtopic}
                  onReorderSubtopics={reorderSubtopics}
                  onAddQuestion={addQuestion}
                  onUpdateQuestion={updateQuestion}
                  onDeleteQuestion={deleteQuestion}
                  onToggleQuestion={toggleQuestionCompleted}
                  onReorderQuestions={reorderQuestions}
                />
              ))}
            </div>
          </SortableContext>
          <DragOverlay>
            {activeId ? (
              <div className="bg-white dark:bg-[#1a1a1a] p-4 rounded-lg shadow-2xl opacity-90">
                Dragging...
              </div>
            ) : null}
          </DragOverlay>
        </DndContext>

        {sheet.topics.length === 0 && !showAddTopic && (
          <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-sm border border-gray-200 dark:border-gray-800 p-12 text-center">
            <FileText className="w-16 h-16 text-gray-400 dark:text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-700 dark:text-gray-300 mb-2">No Topics Yet</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-6">Get started by adding your first topic!</p>
            <button
              onClick={() => setShowAddTopic(true)}
              className="btn-primary"
            >
              <Plus className="w-5 h-5 inline mr-2" />
              Add Your First Topic
            </button>
          </div>
        )}
        </>
        )}
      </>
      )}

      {/* Random Problem Modal */}
      {randomProblem && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-3 sm:p-4">
          <div className="bg-white dark:bg-[#1a1a1a] rounded-lg shadow-2xl max-w-md w-full p-4 sm:p-6 border border-gray-200 dark:border-gray-700">
            <div className="flex items-start justify-between mb-3 sm:mb-4">
              <h3 className="text-lg sm:text-xl font-bold text-gray-900 dark:text-white">Random Problem Selected</h3>
              <button
                onClick={() => setRandomProblem(null)}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Problem</div>
                <div className="text-base sm:text-lg font-semibold text-gray-900 dark:text-white break-words">{randomProblem.title}</div>
              </div>

              <div>
                <div className="text-xs sm:text-sm text-gray-600 dark:text-gray-400 mb-1">Difficulty</div>
                <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                  randomProblem.difficulty?.toLowerCase() === 'easy' 
                    ? 'bg-[#00b8a3] text-white'
                    : randomProblem.difficulty?.toLowerCase() === 'medium'
                    ? 'bg-[#ffc01e] text-[#1e1e1e]'
                    : 'bg-[#ff375f] text-white'
                }`}>
                  {randomProblem.difficulty}
                </span>
              </div>

              <div className="flex gap-2 sm:gap-3 pt-3 sm:pt-4">
                <button
                  onClick={handleGoToRandomProblem}
                  className="flex-1 bg-orange-500 hover:bg-orange-600 text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium transition-colors text-sm sm:text-base"
                >
                  Go to Problem
                </button>
                <button
                  onClick={() => setRandomProblem(null)}
                  className="flex-1 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-900 dark:text-white px-3 sm:px-4 py-2 sm:py-2.5 rounded-lg font-medium transition-colors text-sm sm:text-base"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 p-2 sm:p-3 bg-orange-500 hover:bg-orange-600 text-white rounded-full shadow-lg transition-all duration-300 z-40 hover:scale-110"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>
      )}
      </div>
    </div>
  );
}

export default App;
