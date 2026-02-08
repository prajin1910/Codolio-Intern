import { create } from 'zustand';
import { initialData } from '../data/initialData';
import { fetchSheetBySlug, transformSheetData } from '../services/api';

const useSheetStore = create((set) => ({
  sheet: initialData,
  sheetInfo: null,
  loading: false,
  error: null,
  
  // Load sheet data from API
  loadSheetFromAPI: async (slug = 'striver-sde-sheet') => {
    set({ loading: true, error: null });
    try {
      const apiData = await fetchSheetBySlug(slug);
      const transformedData = transformSheetData(apiData);
      set({ 
        sheet: { topics: transformedData.topics },
        sheetInfo: transformedData.sheetInfo,
        loading: false,
        error: null
      });
    } catch (error) {
      set({ 
        loading: false, 
        error: error.message || 'Failed to load sheet data'
      });
      console.error('Failed to load sheet:', error);
    }
  },
  
  // Reset to initial data
  resetToInitialData: () => {
    set({ 
      sheet: initialData,
      sheetInfo: null,
      loading: false,
      error: null
    });
  },
  
  // Topic Operations
  addTopic: (name) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: [
        ...state.sheet.topics,
        {
          id: `topic-${Date.now()}`,
          name,
          order: state.sheet.topics.length,
          subtopics: []
        }
      ]
    }
  })),
  
  updateTopic: (topicId, name) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) =>
        topic.id === topicId ? { ...topic, name } : topic
      )
    }
  })),
  
  deleteTopic: (topicId) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.filter((topic) => topic.id !== topicId)
    }
  })),
  
  reorderTopics: (startIndex, endIndex) => set((state) => {
    const topics = Array.from(state.sheet.topics);
    const [removed] = topics.splice(startIndex, 1);
    topics.splice(endIndex, 0, removed);
    const reorderedTopics = topics.map((topic, index) => ({
      ...topic,
      order: index
    }));
    return {
      sheet: {
        ...state.sheet,
        topics: reorderedTopics
      }
    };
  }),
  
  // Subtopic Operations
  addSubtopic: (topicId, name) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: [
              ...topic.subtopics,
              {
                id: `subtopic-${Date.now()}`,
                name,
                order: topic.subtopics.length,
                topicId,
                questions: []
              }
            ]
          };
        }
        return topic;
      })
    }
  })),
  
  updateSubtopic: (topicId, subtopicId, name) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.map((subtopic) =>
              subtopic.id === subtopicId ? { ...subtopic, name } : subtopic
            )
          };
        }
        return topic;
      })
    }
  })),
  
  deleteSubtopic: (topicId, subtopicId) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.filter((subtopic) => subtopic.id !== subtopicId)
          };
        }
        return topic;
      })
    }
  })),
  
  reorderSubtopics: (topicId, startIndex, endIndex) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          const subtopics = Array.from(topic.subtopics);
          const [removed] = subtopics.splice(startIndex, 1);
          subtopics.splice(endIndex, 0, removed);
          const reorderedSubtopics = subtopics.map((subtopic, index) => ({
            ...subtopic,
            order: index
          }));
          return {
            ...topic,
            subtopics: reorderedSubtopics
          };
        }
        return topic;
      })
    }
  })),
  
  // Question Operations (Under Subtopics)
  addQuestion: (topicId, subtopicId, questionData) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.map((subtopic) => {
              if (subtopic.id === subtopicId) {
                return {
                  ...subtopic,
                  questions: [
                    ...subtopic.questions,
                    {
                      id: `q-${Date.now()}`,
                      ...questionData,
                      order: subtopic.questions.length,
                      subtopicId,
                      completed: false
                    }
                  ]
                };
              }
              return subtopic;
            })
          };
        }
        return topic;
      })
    }
  })),
  
  updateQuestion: (topicId, subtopicId, questionId, questionData) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.map((subtopic) => {
              if (subtopic.id === subtopicId) {
                return {
                  ...subtopic,
                  questions: subtopic.questions.map((question) =>
                    question.id === questionId 
                      ? { ...question, ...questionData } 
                      : question
                  )
                };
              }
              return subtopic;
            })
          };
        }
        return topic;
      })
    }
  })),
  
  deleteQuestion: (topicId, subtopicId, questionId) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.map((subtopic) => {
              if (subtopic.id === subtopicId) {
                return {
                  ...subtopic,
                  questions: subtopic.questions.filter((question) => question.id !== questionId)
                };
              }
              return subtopic;
            })
          };
        }
        return topic;
      })
    }
  })),
  
  toggleQuestionCompleted: (topicId, subtopicId, questionId) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.map((subtopic) => {
              if (subtopic.id === subtopicId) {
                return {
                  ...subtopic,
                  questions: subtopic.questions.map((question) =>
                    question.id === questionId 
                      ? { ...question, completed: !question.completed } 
                      : question
                  )
                };
              }
              return subtopic;
            })
          };
        }
        return topic;
      })
    }
  })),
  
  reorderQuestions: (topicId, subtopicId, startIndex, endIndex) => set((state) => ({
    sheet: {
      ...state.sheet,
      topics: state.sheet.topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            subtopics: topic.subtopics.map((subtopic) => {
              if (subtopic.id === subtopicId) {
                const questions = Array.from(subtopic.questions);
                const [removed] = questions.splice(startIndex, 1);
                questions.splice(endIndex, 0, removed);
                const reorderedQuestions = questions.map((question, index) => ({
                  ...question,
                  order: index
                }));
                return {
                  ...subtopic,
                  questions: reorderedQuestions
                };
              }
              return subtopic;
            })
          };
        }
        return topic;
      })
    }
  })),
  
  // Load data from API
  loadSheet: (data) => set({ sheet: data }),
}));

export default useSheetStore;
