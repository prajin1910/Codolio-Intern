# Project Summary - Interactive Question Management Sheet

## 📌 Overview
This project is a fully functional, single-page web application for managing hierarchical question sheets with drag-and-drop functionality. It was built to meet all requirements of the Codolio assignment.

## ✅ Requirements Met

### 1. Functional Requirements
- ✅ **Add/Edit/Delete Topics**: Full CRUD operations implemented
- ✅ **Add/Edit/Delete Sub-topics**: Complete management under topics
- ✅ **Add/Edit/Delete Questions**: Full question management with difficulty levels
- ✅ **Drag & Drop Reordering**: Implemented for all three levels (topics, sub-topics, questions)

### 2. Technical Requirements
- ✅ **React Framework**: Built with React 19 and Vite
- ✅ **CSS Framework**: Tailwind CSS for responsive, modern design
- ✅ **State Management**: Zustand for efficient state handling
- ✅ **API Integration**: RESTful API with Express.js (no database required)
- ✅ **Sample Data**: Pre-populated with data inspired by Striver's SDE Sheet

### 3. Single-Page Application
- ✅ Fully client-side rendered
- ✅ No page reloads
- ✅ Fast and responsive

## 🎨 Design Highlights

### User Interface
- **Clean and Intuitive**: Minimalist design with clear visual hierarchy
- **Color-Coded**: Difficulty badges (Easy=Green, Medium=Yellow, Hard=Red)
- **Collapsible Sections**: Topics and sub-topics can be collapsed/expanded
- **Inline Editing**: Edit items without opening separate forms
- **Drag Handles**: Visual indicators (⋮⋮) for draggable items

### User Experience
- **Progress Tracking**: Visual progress bars and statistics
- **Completion Checkboxes**: Mark questions as complete
- **Quick Actions**: Edit and delete buttons always visible
- **External Links**: Direct links to question sources
- **Responsive Design**: Works on all screen sizes

## 🏗️ Architecture

### Component Structure
```
App (Main Container)
├── Header (Stats & Import/Export)
├── Add Topic Form
└── Topics List (DnD Context)
    └── Topic Component (Draggable)
        ├── Topic Header (Edit/Delete)
        ├── Add Subtopic Form
        └── Subtopics List (DnD Context)
            └── Subtopic Component (Draggable)
                ├── Subtopic Header (Edit/Delete)
                ├── Add Question Form
                └── Questions List (DnD Context)
                    └── QuestionItem (Draggable)
                        ├── Checkbox (Complete)
                        ├── Difficulty Badge
                        └── Actions (Edit/Delete)
```

### State Management (Zustand)
All state operations are handled through a centralized store:
- **Topics**: add, update, delete, reorder
- **Subtopics**: add, update, delete, reorder
- **Questions**: add, update, delete, toggle completion, reorder
- **Data Import/Export**: loadSheet function

### Drag and Drop (@dnd-kit)
- **Multi-level DnD**: Separate sortable contexts for each level
- **Type Detection**: Smart detection of what's being dragged
- **Visual Feedback**: Opacity changes during drag
- **Constraint**: Only same-level items can be reordered

## 🌟 Bonus Features Implemented

1. **Progress Tracking System**
   - Per-topic completion statistics
   - Overall progress bar
   - Visual percentage display

2. **Import/Export Functionality**
   - Export data as JSON file
   - Import from JSON file
   - Data persistence without backend

3. **Collapsible Sections**
   - Collapse topics to reduce clutter
   - Collapse subtopics for focused viewing
   - Chevron icons indicate state

4. **Question Completion**
   - Checkbox to mark questions as done
   - Visual strike-through on completed items
   - Green background highlight

5. **Difficulty System**
   - Color-coded badges (Easy/Medium/Hard)
   - Quick visual identification
   - Dropdown selection in forms

6. **External Links**
   - Link icon next to questions with URLs
   - Opens in new tab
   - Optional field in question form

7. **Inline Editing**
   - Click edit icon to modify
   - Save/Cancel buttons
   - No modal dialogs needed

8. **Statistics Dashboard**
   - Topic count
   - Total questions
   - Completed questions
   - Visual progress bar

9. **Smooth Animations**
   - Tailwind transition classes
   - Hover effects on buttons
   - Drag opacity effects

10. **Responsive Design**
    - Mobile-friendly layout
    - Flexible grid system
    - Touch-friendly controls

## 🔧 Technology Stack

### Frontend
- **React 19.2**: Latest React with hooks
- **Vite 7.2**: Fast build tool and dev server
- **Tailwind CSS 3.4**: Utility-first CSS framework
- **@dnd-kit**: Modern drag-and-drop library
- **Zustand 4.5**: Lightweight state management
- **Lucide React**: Beautiful icon library

### Backend (Optional)
- **Express.js 4.18**: RESTful API server
- **CORS**: Cross-origin support
- **In-memory storage**: No database required

### Development Tools
- **ESLint**: Code quality
- **PostCSS**: CSS processing
- **Autoprefixer**: Browser compatibility

## 📁 File Structure

```
src/
├── components/
│   ├── QuestionItem.jsx      # Individual question with DnD
│   ├── Subtopic.jsx          # Subtopic container with questions
│   └── Topic.jsx             # Topic container with subtopics
├── store/
│   └── useSheetStore.js      # Zustand state management
├── data/
│   └── initialData.js        # Sample dataset
├── App.jsx                   # Main application
├── main.jsx                  # React entry point
└── index.css                 # Global styles + Tailwind
```

## 🎯 Key Features Implementation

### 1. CRUD Operations
All CRUD operations are handled through Zustand store actions:
- **Create**: `addTopic()`, `addSubtopic()`, `addQuestion()`
- **Read**: State automatically updated via Zustand
- **Update**: `updateTopic()`, `updateSubtopic()`, `updateQuestion()`
- **Delete**: `deleteTopic()`, `deleteSubtopic()`, `deleteQuestion()`

### 2. Drag & Drop
Implemented using @dnd-kit with three separate sortable contexts:
- **Topics Level**: Reorder topics in the main list
- **Subtopics Level**: Reorder subtopics within a topic
- **Questions Level**: Reorder questions within a subtopic

### 3. State Persistence
Two approaches:
- **In-memory**: Default using Zustand (session-based)
- **File-based**: Import/Export JSON functionality
- **API-based**: Optional Express server for persistence

### 4. Responsive UI
Tailwind CSS utilities for:
- Flexible layouts (`flex`, `grid`)
- Responsive spacing (`gap-3`, `mb-6`)
- Mobile-first breakpoints
- Touch-friendly controls

## 🚀 Running the Application

### Quick Start (Frontend Only)
```bash
npm install
npm run dev
```
Open http://localhost:5173

### With Backend API
Terminal 1:
```bash
npm run server
```

Terminal 2:
```bash
npm run dev
```

## 📊 Sample Data Structure

The application uses a hierarchical JSON structure:
```javascript
{
  id: 'sheet-1',
  title: 'Striver SDE Sheet',
  topics: [
    {
      id: 'topic-1',
      name: 'Arrays',
      order: 0,
      subtopics: [
        {
          id: 'subtopic-1',
          name: 'Easy',
          order: 0,
          questions: [
            {
              id: 'q-1',
              title: 'Two Sum',
              difficulty: 'Easy',
              completed: false,
              link: 'https://leetcode.com/...',
              order: 0
            }
          ]
        }
      ]
    }
  ]
}
```

## 🎨 UI Colors & Styling

### Color Palette
- **Primary Blue**: #0ea5e9 (buttons, links)
- **Success Green**: #22c55e (completed items)
- **Danger Red**: #ef4444 (delete actions)
- **Background**: Gradient from blue-50 to indigo-100
- **Cards**: White with subtle shadows

### Typography
- **Headings**: Bold, gray-900
- **Body**: Regular, gray-700
- **Muted**: gray-500

## 🔒 Best Practices Implemented

1. **Component Separation**: Each component has a single responsibility
2. **State Management**: Centralized store for predictable updates
3. **Immutability**: All state updates create new objects
4. **Error Handling**: Try-catch for import operations
5. **User Feedback**: Visual indicators for all actions
6. **Accessibility**: Semantic HTML and ARIA labels
7. **Code Organization**: Clear folder structure
8. **Comments**: Key sections documented
9. **Naming Conventions**: Descriptive variable and function names
10. **DRY Principle**: Reusable components and functions

## 📝 API Documentation

### Endpoints Available
See server.js for complete REST API with 13 endpoints covering:
- Sheet operations (GET, PUT)
- Topic CRUD (POST, PUT, DELETE)
- Subtopic CRUD (POST, PUT, DELETE)
- Question CRUD (POST, PUT, DELETE)

### CURL Examples
```bash
# Get all data
curl http://localhost:5000/api/sheet

# Create topic
curl -X POST http://localhost:5000/api/topics \
  -H "Content-Type: application/json" \
  -d '{"name": "Dynamic Programming"}'
```

## 🎓 Learning Outcomes

This project demonstrates:
- Modern React patterns with hooks
- State management with Zustand
- Complex drag-and-drop implementation
- Nested component architecture
- RESTful API design
- Responsive UI development
- User experience optimization

## 📦 Deliverables

1. ✅ Fully functional web application
2. ✅ Clean, documented code
3. ✅ Comprehensive README
4. ✅ Sample data included
5. ✅ API server implementation
6. ✅ Bonus features implemented

## 🔮 Future Enhancements (Beyond Assignment)

1. **Backend Integration**: Connect to MongoDB/PostgreSQL
2. **User Authentication**: Login/register system
3. **Sharing**: Share sheets with other users
4. **Templates**: Pre-made question sheet templates
5. **Search**: Search questions by title or difficulty
6. **Filters**: Filter by difficulty, completion status
7. **Tags**: Add custom tags to questions
8. **Notes**: Add personal notes to questions
9. **Timer**: Track time spent on questions
10. **Analytics**: Charts and graphs for progress

## 📫 Contact

This project was built as part of the Codolio assignment.

**Submission Date**: On or before February 10th, 2026, 11:59 PM

---

**Thank you for reviewing this project!**
