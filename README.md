# Blog Web Application

A modern, full-featured blog web application built with Node.js, Express, and EJS. Create, read, search, and manage blog posts with a beautiful dark-themed UI.

## ✨ Features

- **📝 Create Blog Posts** - Simple and intuitive post creation interface
- **📖 View All Posts** - Browse all your blog posts in one place
- **🔍 Search Functionality** - Search through posts by title or content
- **📄 About Page** - Learn more about the blog and its mission
- **📧 Contact Form** - Get in touch with visitors through a contact form
- **🎨 Modern UI** - Beautiful dark theme with gradient accents
- **📱 Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices
- **⚡ Fast & Lightweight** - Built with Express for optimal performance

## 🛠️ Tech Stack

- **Backend**: Node.js, Express.js
- **Template Engine**: EJS (Embedded JavaScript)
- **Styling**: CSS3 with CSS Variables
- **Package Manager**: npm

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm (Node Package Manager)

## 🚀 Installation

1. **Clone or download the project**
   ```bash
   cd "Blog web application Project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the server**
   ```bash
   node index.js
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 📁 Project Structure

```
Blog web application Project/
│
├── index.js                 # Main server file with routes
├── package.json             # Project dependencies and scripts
├── package-lock.json        # Locked dependency versions
│
├── public/                  # Static files
│   └── styles/
│       └── main.css        # Main stylesheet
│
└── views/                   # EJS templates
    ├── index.ejs           # Homepage
    ├── addPost.ejs         # Create new post page
    ├── posts.ejs           # View all posts page
    ├── search.ejs          # Search results page
    ├── about.ejs           # About page
    ├── contact.ejs        # Contact page
    └── partials/           # Reusable components
        ├── header.ejs     # Site header/navigation
        └── footer.ejs     # Site footer
```

## 🎯 Routes & Endpoints

### GET Routes
- `/` - Homepage
- `/compose` - Create a new blog post
- `/posts` - View all blog posts
- `/search?q=query` - Search posts by keyword
- `/about` - About page
- `/contact` - Contact page

### POST Routes
- `/compose` - Submit a new blog post
- `/contact` - Submit contact form

## 💻 Usage

### Creating a Blog Post

1. Click the **"New Post"** button in the header or navigate to `/compose`
2. Fill in the post title and content
3. Click **"Publish"** to save your post
4. Your post will be added to the posts list

### Viewing Posts

1. Navigate to `/posts` or click **"Posts"** in the navigation menu
2. All your published posts will be displayed
3. Each post shows the title, author, date, and full content

### Searching Posts

1. Use the search box in the header
2. Enter keywords related to the post title or content
3. Click **"Search"** or press Enter
4. View matching results on the search results page

### Contact Form

1. Navigate to `/contact`
2. Fill in your name, email, subject, and message
3. Click **"Send Message"** to submit

## 🎨 Features Breakdown

### Homepage (`/`)
- Welcome message
- Quick access to create a new blog post
- Clean and inviting design

### Compose Page (`/compose`)
- Simple form with title and content fields
- Real-time post creation
- Automatic redirect after publishing

### Posts Page (`/posts`)
- Displays all blog posts
- Shows message if no posts exist
- Easy navigation back to create more posts

### Search Functionality (`/search`)
- Case-insensitive search
- Searches both titles and content
- Displays results count
- Shows "no results" message when appropriate

### About Page (`/about`)
- Information about the blog
- Mission statement
- Features overview
- Creator information

### Contact Page (`/contact`)
- Contact information display
- Working contact form
- Social media links (customizable)

## 🔧 Configuration

### Changing the Port

Edit `index.js` and change the port number:
```javascript
const port = 3000; // Change to your desired port
```

### Customizing Styles

All styles are in `public/styles/main.css`. The design uses CSS variables for easy customization:
- `--bg`: Background color
- `--brand`: Primary brand color
- `--text`: Text color
- `--muted`: Muted text color
- `--border`: Border color

## 📝 Notes

- **Data Storage**: Currently, posts are stored in memory (arrays). Posts will be lost when the server restarts.
- **Future Enhancement**: Consider integrating a database (MongoDB, PostgreSQL) for persistent storage.

## 🚧 Future Improvements

- [ ] Database integration for persistent storage
- [ ] User authentication and authorization
- [ ] Edit and delete post functionality
- [ ] Post categories/tags
- [ ] Rich text editor for post content
- [ ] Image upload support
- [ ] Comments system
- [ ] Email notifications for contact form
- [ ] Pagination for posts list
- [ ] Post preview/excerpt feature

## 🤝 Contributing

Contributions are welcome! Feel free to:
1. Fork the project
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the ISC License.

## 👤 Author

Created as a learning project for web development.

## 🙏 Acknowledgments

- Built with Express.js
- Styled with modern CSS
- Uses EJS for templating

---

**Happy Blogging! 📝✨**
