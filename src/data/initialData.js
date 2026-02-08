// Sample data structure - Flat: Topic -> Questions (No Subtopics)
export const initialData = {
  id: 'sheet-1',
  title: 'Striver SDE Sheet',
  description: 'A comprehensive collection of Data Structures and Algorithms questions',
  topics: [
    {
      id: 'topic-1',
      name: 'Arrays',
      order: 0,
      questions: [
        {
          id: 'q-1',
          title: 'Two Sum',
          difficulty: 'Easy',
          completed: false,
          problemUrl: 'https://leetcode.com/problems/two-sum/',
          resource: 'https://www.youtube.com/watch?v=KLlXCFG5TnA',
          platform: 'leetcode',
          tags: ['Arrays', 'HashMap and Set'],
          similarQuestions: [],
          order: 0
        },
        {
          id: 'q-2',
          title: 'Best Time to Buy and Sell Stock',
          difficulty: 'Easy',
          completed: false,
          problemUrl: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
          resource: 'https://www.youtube.com/watch?v=eMSfBgbiEjk',
          platform: 'leetcode',
          tags: ['Arrays', 'Dynamic Programming'],
          similarQuestions: [],
          order: 1
        },
        {
          id: 'q-3',
          title: 'Three Sum',
          difficulty: 'Medium',
          completed: false,
          problemUrl: 'https://leetcode.com/problems/3sum/',
          resource: 'https://www.youtube.com/watch?v=jzZsG8n2R9A',
          platform: 'leetcode',
          tags: ['Arrays', 'Two Pointers'],
          similarQuestions: [],
          order: 2
        }
      ]
    },
    {
      id: 'topic-2',
      name: 'Linked List',
      order: 1,
      questions: [
        {
          id: 'q-4',
          title: 'Reverse Linked List',
          difficulty: 'Easy',
          completed: false,
          problemUrl: 'https://leetcode.com/problems/reverse-linked-list/',
          resource: 'https://www.youtube.com/watch?v=iRtLEoL-r-g',
          platform: 'leetcode',
          tags: ['Linked List'],
          similarQuestions: [],
          order: 0
        },
        {
          id: 'q-5',
          title: 'Merge Two Sorted Lists',
          difficulty: 'Easy',
          completed: false,
          problemUrl: 'https://leetcode.com/problems/merge-two-sorted-lists/',
          resource: 'https://www.youtube.com/watch?v=XIdigk956u0',
          platform: 'leetcode',
          tags: ['Linked List'],
          similarQuestions: [],
          order: 1
        }
      ]
    },
    {
      id: 'topic-3',
      name: 'Dynamic Programming',
      order: 2,
      questions: [
        {
          id: 'q-6',
          title: 'Climbing Stairs',
          difficulty: 'Easy',
          completed: false,
          problemUrl: 'https://leetcode.com/problems/climbing-stairs/',
          resource: 'https://www.youtube.com/watch?v=Y0lT9Fck7qI',
          platform: 'leetcode',
          tags: ['Dynamic Programming'],
          similarQuestions: [],
          order: 0
        }
      ]
    }
  ]
};
