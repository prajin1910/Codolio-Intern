# Interactive Question Management Sheet

A modern, interactive web application for managing hierarchical question sheets with topics, sub-topics, and questions. Built with React, Zustand, and Tailwind CSS.

## 🚀 Features

- ✅ **Full CRUD Operations**: Create, Read, Update, and Delete topics, sub-topics, and questions
- 🎯 **Drag & Drop**: Reorder topics, sub-topics, and questions with intuitive drag-and-drop
- 📊 **Progress Tracking**: Visual progress indicators for question completion
- 💾 **Import/Export**: Save and load your question sheets as JSON files
- 📱 **Responsive Design**: Clean, modern UI that works on all devices
- 🎨 **Tailwind CSS**: Beautiful, customizable styling
- 🔄 **State Management**: Efficient state handling with Zustand
- 🌐 **RESTful API**: Complete backend API for data persistence

## 📋 Prerequisites

- Node.js (v16 or higher)
- npm or yarn

## 🛠️ Installation

1. **Clone or download the repository**

2. **Install dependencies**
   ```bash
   npm install
   ```

## 🎯 Running the Application

### Option 1: Frontend Only (Recommended for quick start)

Run the React development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

### Option 2: With Backend API

If you want to use the API endpoints:

1. **Terminal 1 - Start the API server:**
   ```bash
   npm run server
   ```
   API will be available at `http://localhost:5000`

2. **Terminal 2 - Start the React app:**
   ```bash
   npm run dev
   ```
   Frontend will be available at `http://localhost:3000`

## 📁 Project Structure

```
codolio-project/
├── src/
│   ├── components/
│   │   ├── Topic.jsx           # Topic component with collapse/expand
│   │   ├── Subtopic.jsx        # Subtopic component
│   │   └── QuestionItem.jsx    # Individual question item
│   ├── store/
│   │   └── useSheetStore.js    # Zustand state management
│   ├── data/
│   │   └── initialData.js      # Sample data structure
│   ├── App.jsx                 # Main application component
│   ├── main.jsx                # Application entry point
│   └── index.css               # Global styles with Tailwind
├── server.js                   # Express API server
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## 🎮 Usage Guide

### Adding Topics
1. Click "Add New Topic" button
2. Enter topic name (e.g., "Arrays", "Linked List", "Trees")
3. Click "Add Topic" to save

### Managing Subtopics
1. Within any topic, click "Add Subtopic"
2. Enter subtopic name (e.g., "Easy", "Medium", "Hard")
3. Click "Add Subtopic" to save

### Adding Questions
1. In any subtopic, click "Add Question"
2. Fill in:
   - Question title
   - Difficulty level (Easy/Medium/Hard)
   - Question link (optional)
3. Click "Add Question" to save

### Reordering Elements
- **Drag and Drop**: Click and hold the grip icon (⋮⋮) next to any item
- Drag the item to your desired position
- Release to drop it in place

### Tracking Progress
- Check the checkbox next to any question to mark it as completed
- View overall progress in the header statistics
- Visual progress bar shows completion percentage

### Import/Export Data
- **Export**: Click "Export" button to download your data as JSON
- **Import**: Click "Import" and select a JSON file to load data

### Editing and Deleting
- Click the edit (✏️) icon to modify any item
- Click the delete (🗑️) icon to remove any item
- Changes are saved automatically to the state

## 🌐 API Endpoints

The server provides the following RESTful endpoints:

### Sheet
- `GET /api/sheet` - Get all sheet data
- `GET /api/sheet/:slug` - Get sheet by slug
- `PUT /api/sheet` - Update entire sheet

### Topics
- `POST /api/topics` - Create new topic
- `PUT /api/topics/:topicId` - Update topic
- `DELETE /api/topics/:topicId` - Delete topic

### Subtopics
- `POST /api/topics/:topicId/subtopics` - Create subtopic
- `PUT /api/topics/:topicId/subtopics/:subtopicId` - Update subtopic
- `DELETE /api/topics/:topicId/subtopics/:subtopicId` - Delete subtopic

### Questions
- `POST /api/topics/:topicId/subtopics/:subtopicId/questions` - Create question
- `PUT /api/topics/:topicId/subtopics/:subtopicId/questions/:questionId` - Update question
- `DELETE /api/topics/:topicId/subtopics/:subtopicId/questions/:questionId` - Delete question

### Example API Usage

```bash
# Get all sheet data
curl http://localhost:5000/api/sheet

# Create a new topic
curl -X POST http://localhost:5000/api/topics \
  -H "Content-Type: application/json" \
  -d '{"name": "Dynamic Programming"}'

# Create a subtopic
curl -X POST http://localhost:5000/api/topics/topic-1/subtopics \
  -H "Content-Type: application/json" \
  -d '{"name": "Advanced"}'
```

## 🎨 Technologies Used

- **React 19** - UI framework
- **Zustand** - State management
- **@dnd-kit** - Drag and drop functionality
- **Tailwind CSS** - Styling framework
- **Lucide React** - Icon library
- **Vite** - Build tool and dev server
- **Express.js** - Backend API server
- **CORS** - Cross-origin resource sharing

## 📦 Build for Production

```bash
npm run build
```

The built files will be in the `dist/` directory.

To preview the production build:

```bash
npm run preview
```

## 🌟 Bonus Features Implemented

1. **Progress Tracking**: Visual progress bars and statistics for each topic and overall completion
2. **Import/Export Functionality**: Save and load question sheets as JSON files
3. **Collapsible Sections**: Collapse/expand topics and subtopics for better navigation
4. **Question Completion Status**: Mark questions as completed with visual indicators
5. **Difficulty Badges**: Color-coded difficulty levels for quick identification
6. **External Links**: Direct links to question sources (LeetCode, etc.)
7. **Inline Editing**: Edit items without separate forms
8. **Comprehensive Statistics**: Topic count, question count, and completion metrics
9. **Smooth Animations**: Polished UI with transitions and hover effects
10. **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## 🔧 Configuration

### Changing Ports

**Frontend (Vite)**:
Edit `vite.config.js`:
```javascript
export default defineConfig({
  server: {
    port: 3000, // Change to your desired port
  },
})
```

**Backend API**:
Edit `server.js`:
```javascript
const PORT = 5000; // Change to your desired port
```

### Customizing Colors

Edit `tailwind.config.js` to customize the color scheme:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Add your custom colors here
      },
    },
  },
}
```

## 🐛 Troubleshooting

### Port Already in Use
If port 3000 or 5000 is already in use:
- Change the port in `vite.config.js` or `server.js`
- Or stop the process using the port

### Installation Errors
If you encounter peer dependency warnings:
```bash
npm install --legacy-peer-deps
```

### Browser Compatibility
The application works best on modern browsers:
- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Sample Data

The application comes with pre-populated sample data including:
- Arrays (Easy, Medium questions)
- Linked List (Easy, Hard questions)
- Binary Tree questions

You can modify the sample data in `src/data/initialData.js`

## 🤝 Contributing

Feel free to submit issues and enhancement requests!

## 📄 License

This project is open source and available under the MIT License.

## 📞 Support

For questions or issues, please open an issue in the repository.

---

**Built with ❤️ for Codolio Assignment**
