const API_BASE_URL = 'https://node.codolio.com/api/question-tracker/v1';

/**
 * Fetch sheet data by slug
 * @param {string} slug - The sheet slug (e.g., 'striver-sde-sheet')
 * @returns {Promise<Object>} The sheet data
 */
export const fetchSheetBySlug = async (slug) => {
  try {
    const response = await fetch(`${API_BASE_URL}/sheet/public/get-sheet-by-slug/${slug}`);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch sheet: ${response.statusText}`);
    }
    
    const data = await response.json();
    
    if (!data.status.success) {
      throw new Error(data.status.message || 'Failed to fetch sheet');
    }
    
    return data.data;
  } catch (error) {
    console.error('Error fetching sheet:', error);
    throw error;
  }
};

/**
 * Transform API data to app format (With Subtopics: Topic -> Subtopic -> Questions)
 * @param {Object} apiData - Raw data from API
 * @returns {Object} Transformed data for the app
 */
export const transformSheetData = (apiData) => {
  const { sheet, questions } = apiData;
  
  // Group questions by topic and subtopic
  const topicMap = {};
  
  questions.forEach((q) => {
    const topicName = q.topic;
    
    if (!topicMap[topicName]) {
      topicMap[topicName] = {
        id: topicName.toLowerCase().replace(/\s+/g, '-'),
        name: topicName,
        subtopics: {}
      };
    }
    
    const subtopicName = q.subTopic || 'General';
    
    if (!topicMap[topicName].subtopics[subtopicName]) {
      topicMap[topicName].subtopics[subtopicName] = {
        id: `${topicMap[topicName].id}-${subtopicName.toLowerCase().replace(/\s+/g, '-')}`,
        name: subtopicName,
        questions: []
      };
    }
    
    // Transform question data with full metadata
    topicMap[topicName].subtopics[subtopicName].questions.push({
      id: q._id,
      title: q.title,
      difficulty: q.questionId?.difficulty || 'Medium',
      completed: false,
      
      // Platform and problem link
      platform: q.questionId?.platform || 'other',
      problemUrl: q.questionId?.problemUrl || '',
      link: q.questionId?.problemUrl || q.resource || '',
      
      // Resource link (YouTube video)
      resource: q.resource || '',
      
      // Tags/Topics
      tags: q.questionId?.topics || [],
      
      // Similar questions
      similarQuestions: q.questionId?.similarQuestions || [],
      
      // Additional metadata
      slug: q.questionId?.slug || '',
      questionNumber: q.questionId?.questionNumber || null
    });
  });
  
  // Convert to array format and maintain topic order from config
  const topicOrder = sheet.config.topicOrder || Object.keys(topicMap);
  const topics = topicOrder
    .filter(topicName => topicMap[topicName]) // Only include topics that have questions
    .map((topicName, index) => {
      const topic = topicMap[topicName];
      return {
        ...topic,
        subtopics: Object.values(topic.subtopics),
        order: index
      };
    });
  
  return {
    sheetInfo: {
      name: sheet.name,
      description: sheet.description,
      author: sheet.author,
      link: sheet.link,
      followers: sheet.followers,
      questionCount: questions.length
    },
    topics
  };
};
